import { DestroyRef, Injectable, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, Subscription, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { NotificationPage } from '../models/notification.model';
import { AuthService } from './auth.service';

// How often the bell asks the server for news (WebSocket comes later with the chat)
const POLL_EVERY_MS = 45_000;

// How many notifications the bell dropdown shows
const BELL_SIZE = 5;

// The signed-in user's notifications: the bell's state, and the calls the list page uses.
// It polls only while someone is logged in AND the browser tab is visible.
@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private apiUrl = `${environment.apiUrl}/notifications`;

  // The state the bell shows
  readonly latest = signal<NotificationPage['data']>([]);
  readonly unreadCount = signal(0);

  private timer: ReturnType<typeof setInterval> | null = null;
  private request: Subscription | null = null;

  constructor() {
    // Start polling when someone logs in, stop (and forget everything) when they log out
    effect(() => {
      const loggedIn = this.auth.isLoggedIn();
      untracked(() => {
        if (!loggedIn) {
          this.stopPolling(true);
        } else if (!document.hidden) {
          this.startPolling();
        }
      });
    });

    // A hidden tab does not ask the server. When it comes back, refresh at once.
    const onVisibilityChange = () => {
      if (!this.auth.isLoggedIn()) {
        return;
      }
      if (document.hidden) {
        this.stopPolling(false);
      } else {
        this.startPolling();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      this.stopPolling(false);
    });
  }

  // Ask now for the latest few and the unread count (the bell)
  refresh(): void {
    // One request at a time: skip if the previous one has not answered yet
    if (this.request && !this.request.closed) {
      return;
    }

    this.request = this.list(1, false, BELL_SIZE).subscribe({
      next: (page) => {
        this.latest.set(page.data);
        this.unreadCount.set(page.meta.unread_count);
      },
      // A failed poll is not worth a message: the next one tries again
      error: () => {},
    });
  }

  // GET /notifications: one page (the full list page uses this too)
  list(page = 1, unreadOnly = false, perPage = 15): Observable<NotificationPage> {
    let params = new HttpParams().set('page', page).set('per_page', perPage);
    if (unreadOnly) {
      params = params.set('unread', 1);
    }
    return this.http.get<NotificationPage>(this.apiUrl, { params });
  }

  // POST /notifications/{id}/read. The bell's copy and the badge update straight away.
  markRead(id: string): Observable<void> {
    return this.http
      .post<{ meta: { unread_count: number } }>(`${this.apiUrl}/${id}/read`, {})
      .pipe(
        tap((response) => {
          this.latest.update((items) =>
            items.map((item) => (item.id === id ? { ...item, read: true } : item)),
          );
          this.unreadCount.set(response.meta.unread_count);
        }),
        map(() => undefined),
      );
  }

  // POST /notifications/read-all
  markAllRead(): Observable<void> {
    return this.http.post(`${this.apiUrl}/read-all`, {}).pipe(
      tap(() => {
        this.latest.update((items) => items.map((item) => ({ ...item, read: true })));
        this.unreadCount.set(0);
      }),
      map(() => undefined),
    );
  }

  private startPolling(): void {
    this.refresh();
    if (this.timer === null) {
      this.timer = setInterval(() => this.refresh(), POLL_EVERY_MS);
    }
  }

  // forget = true on logout: the next person must not see the last person's notifications
  private stopPolling(forget: boolean): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (forget) {
      this.request?.unsubscribe();
      this.latest.set([]);
      this.unreadCount.set(0);
    }
  }
}
