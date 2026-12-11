import { Injectable, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, Subject, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminChatFilters,
  AdminConversation,
  AdminConversationEvent,
  AdminConversationPage,
  ChatAgent,
  ChatMessage,
  ChatMessageEvent,
  ChatMessagePage,
} from '../models/chat.model';
import { AuthService } from './auth.service';
import { RealtimeService } from './realtime.service';

// While the WebSocket is down, refresh the menu badge this often
const BADGE_POLL_MS = 30_000;

// The staff side of the chat: the API calls, the menu badge, and the live staff channel.
//
// The "chat.staff" channel is joined ONCE here (the realtime service allows one owner per channel)
// and shared: the admin menu uses it for its badge, the Support chat screen for its list.
@Injectable({
  providedIn: 'root',
})
export class AdminChatService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private realtime = inject(RealtimeService);
  private apiUrl = `${environment.apiUrl}/admin/chat`;

  // Unread customer messages in open chats (the menu badge)
  readonly unreadTotal = signal(0);

  // Live news from the staff channel
  readonly messages$ = new Subject<ChatMessageEvent>();
  readonly conversations$ = new Subject<AdminConversation>();

  private started = false;
  private badgeTimer: ReturnType<typeof setInterval> | null = null;
  private badgeRefresh: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    // On logout the realtime service drops every channel: start again after the next login
    effect(() => {
      if (!this.auth.isLoggedIn()) {
        untracked(() => this.stop());
      }
    });

    // Poll the badge only while events cannot arrive live
    effect(() => {
      const live = this.realtime.live();
      untracked(() => this.scheduleBadgePolling(this.started && !live));
    });

    // After every (re)connect: the badge may be out of date
    this.realtime.connected$.subscribe(() => {
      if (this.started) {
        this.refreshUnreadTotal();
      }
    });
  }

  // Called by the admin layout for staff with chat.view
  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;

    this.realtime.listen('chat.staff', {
      'chat.message': (event: ChatMessageEvent) => {
        this.messages$.next(event);
        this.refreshUnreadTotalSoon();
      },
      'chat.conversation': (event: AdminConversationEvent) => {
        this.conversations$.next(event.conversation);
        this.refreshUnreadTotalSoon();
      },
    });

    this.refreshUnreadTotal();
    this.scheduleBadgePolling(!this.realtime.live());
  }

  refreshUnreadTotal(): void {
    this.list({ status: 'open', assigned: 'all', search: '' }, 1, 1).subscribe({
      next: (page) => this.unreadTotal.set(page.meta.unread_total),
      error: () => {},
    });
  }

  // ---- API ----

  list(filters: AdminChatFilters, page = 1, perPage = 20): Observable<AdminConversationPage> {
    let params = new HttpParams().set('page', page).set('per_page', perPage).set('assigned', filters.assigned);
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    if (filters.search.trim()) {
      params = params.set('search', filters.search.trim());
    }
    return this.http.get<AdminConversationPage>(`${this.apiUrl}/conversations`, { params });
  }

  get(id: number): Observable<AdminConversation> {
    return this.http
      .get<{ data: AdminConversation }>(`${this.apiUrl}/conversations/${id}`)
      .pipe(map((response) => response.data));
  }

  getMessages(id: number, cursor: { beforeId?: number; afterId?: number } = {}): Observable<ChatMessagePage> {
    let params = new HttpParams();
    if (cursor.beforeId) {
      params = params.set('before_id', cursor.beforeId);
    }
    if (cursor.afterId !== undefined) {
      params = params.set('after_id', cursor.afterId);
    }
    return this.http.get<ChatMessagePage>(`${this.apiUrl}/conversations/${id}/messages`, { params });
  }

  reply(id: number, body: string): Observable<{ data: ChatMessage; conversation: AdminConversation }> {
    return this.http.post<{ data: ChatMessage; conversation: AdminConversation }>(
      `${this.apiUrl}/conversations/${id}/messages`,
      { body },
    );
  }

  markRead(id: number): Observable<void> {
    return this.http.post(`${this.apiUrl}/conversations/${id}/read`, {}).pipe(
      map(() => {
        this.refreshUnreadTotalSoon();
      }),
    );
  }

  assign(id: number, staffId: number | null): Observable<AdminConversation> {
    return this.http
      .patch<{ data: AdminConversation }>(`${this.apiUrl}/conversations/${id}/assign`, { staff_id: staffId })
      .pipe(map((response) => response.data));
  }

  close(id: number): Observable<AdminConversation> {
    return this.http
      .post<{ data: AdminConversation }>(`${this.apiUrl}/conversations/${id}/close`, {})
      .pipe(map((response) => response.data));
  }

  reopen(id: number): Observable<AdminConversation> {
    return this.http
      .post<{ data: AdminConversation }>(`${this.apiUrl}/conversations/${id}/reopen`, {})
      .pipe(map((response) => response.data));
  }

  agents(): Observable<ChatAgent[]> {
    return this.http
      .get<{ data: ChatAgent[] }>(`${this.apiUrl}/agents`)
      .pipe(map((response) => response.data));
  }

  // ---- Helpers ----

  // Many events can arrive at once: ask for the badge only once, half a second later
  private refreshUnreadTotalSoon(): void {
    if (this.badgeRefresh !== null) {
      clearTimeout(this.badgeRefresh);
    }
    this.badgeRefresh = setTimeout(() => {
      this.badgeRefresh = null;
      this.refreshUnreadTotal();
    }, 500);
  }

  private scheduleBadgePolling(shouldPoll: boolean): void {
    if (this.badgeTimer !== null) {
      clearInterval(this.badgeTimer);
      this.badgeTimer = null;
    }
    if (shouldPoll) {
      this.badgeTimer = setInterval(() => {
        if (!document.hidden) {
          this.refreshUnreadTotal();
        }
      }, BADGE_POLL_MS);
    }
  }

  private stop(): void {
    this.started = false;
    this.unreadTotal.set(0);
    this.scheduleBadgePolling(false);
  }
}
