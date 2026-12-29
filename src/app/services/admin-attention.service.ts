import { DestroyRef, Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Subscription, timeout } from 'rxjs';
import { environment } from '../../environments/environment';
import { AttentionCounts } from '../models/admin-attention.model';
import { AuthService } from './auth.service';
import { RealtimeService } from './realtime.service';

// The same names as in routes/channels.php and AdminCountsChanged.php (API)
const CHANNEL = 'staff.attention';
const EVENT = 'admin.counts';

// Staff with at least one of these receive counts (the API decides which ones)
const PERMISSIONS = ['orders.update_status', 'payments.verify', 'payments.refund', 'reviews.moderate'];

const POLL_MS = 30_000; // while events cannot arrive live, or after a failed request
const SAFETY_MS = 5 * 60_000; // while live: only in case a signal was lost
const SOON_MS = 500; // several signals close together become one request
const TIMEOUT_MS = 20_000; // no answer after this long is a failed request
const MAX_FAILURES = 3; // then the old numbers are too old to show

// The numbers beside Orders, Payments and Reviews in the admin menu.
//
// The browser never adds or subtracts. It always shows the last answer of the server, and the live
// signal only means "ask again". So a signal that arrives twice, or a reconnect, cannot count twice.
@Injectable({
  providedIn: 'root',
})
export class AdminAttentionService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private realtime = inject(RealtimeService);
  private url = `${environment.apiUrl}/admin/attention-counts`;

  // {} = nothing to show: not loaded yet, not allowed, signed out, or failing for too long
  readonly counts = signal<AttentionCounts>({});

  // Is anything waiting? (the red dot on the phone menu button)
  readonly hasWork = computed(() => Object.values(this.counts()).some((count) => count > 0));

  private adminOpen = signal(false); // is the admin area on the screen?

  // Who is asking, and with which permissions. '' = nobody who receives counts.
  // It changes on login, logout, an expired session and a change of permissions.
  private audience = computed(() => {
    const allowed = PERMISSIONS.filter((permission) => this.auth.hasPermission(permission));
    if (!this.adminOpen() || !this.auth.isLoggedIn() || allowed.length === 0) {
      return '';
    }
    return `${this.auth.user()?.id}:${allowed.join()}`;
  });

  private running = false;
  private failures = 0;
  private request: Subscription | null = null;
  private askAgain = false; // something changed while a request was on its way
  private nextTimer: ReturnType<typeof setTimeout> | null = null; // the next poll
  private soonTimer: ReturnType<typeof setTimeout> | null = null; // the refresh after a signal

  constructor() {
    // Another person or other permissions: forget the old numbers first, then start again
    effect(() => {
      const audience = this.audience();
      untracked(() => {
        this.stop();
        if (audience) {
          this.start();
        }
      });
    });

    // The connection dropped or came back: poll faster or slower
    effect(() => {
      this.realtime.live();
      untracked(() => this.scheduleNext());
    });

    // After every (re)connect: signals may have been missed
    const connected = this.realtime.connected$.subscribe(() => this.refreshSoon());

    // A hidden tab does not ask the server. When it comes back, it asks at once.
    const onVisibilityChange = () => {
      if (document.hidden) {
        this.clearTimers();
      } else {
        this.refresh();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      connected.unsubscribe();
      this.stop();
    });
  }

  // Called by the admin layout when it opens and closes: the shop pages do not need these numbers
  open(): void {
    this.adminOpen.set(true);
  }

  close(): void {
    this.adminOpen.set(false);
  }

  private start(): void {
    this.running = true;
    // The app has one Reverb connection; this only joins one more channel on it
    this.realtime.listen(CHANNEL, { [EVENT]: () => this.refreshSoon() });
    this.refresh();
  }

  private stop(): void {
    if (this.running) {
      this.realtime.stopListening(CHANNEL);
    }
    this.running = false;
    this.failures = 0;
    this.clearTimers();
    this.request?.unsubscribe(); // a late answer for the last person is never shown
    this.request = null;
    this.askAgain = false;
    this.counts.set({});
  }

  // Asks the server now (also used by the dashboard's Refresh button)
  refresh(): void {
    if (!this.running || document.hidden) {
      return;
    }
    this.clearTimers();

    // One request at a time. The answer on its way may be too old already, so ask once more after it.
    if (this.request !== null) {
      this.askAgain = true;
      return;
    }

    this.request = this.http.get<{ data: AttentionCounts }>(this.url).pipe(timeout(TIMEOUT_MS)).subscribe({
      next: ({ data }) => {
        this.failures = 0;
        this.counts.set(data); // replaces everything: a count that is no longer allowed disappears
        this.finish();
      },
      error: (error: HttpErrorResponse) => {
        this.failures++;
        // 403: this person may not see counts any more. Otherwise keep the last numbers for a
        // short problem, but do not show old numbers for long.
        if (error.status === 403 || this.failures >= MAX_FAILURES) {
          this.counts.set({});
        }
        this.finish();
      },
    });
  }

  private finish(): void {
    this.request = null;
    this.scheduleNext();
    if (this.askAgain) {
      this.askAgain = false;
      this.refreshSoon();
    }
  }

  // Waits a moment, so many signals at once cost one request
  private refreshSoon(): void {
    if (!this.running || document.hidden || this.soonTimer !== null) {
      return;
    }
    this.soonTimer = setTimeout(() => this.refresh(), SOON_MS);
  }

  // Plans the next question (not while one is on its way: its answer plans the next one)
  private scheduleNext(): void {
    if (this.nextTimer !== null) {
      clearTimeout(this.nextTimer);
      this.nextTimer = null;
    }
    if (!this.running || this.request !== null || document.hidden) {
      return;
    }
    const calm = this.realtime.live() && this.failures === 0;
    this.nextTimer = setTimeout(() => this.refresh(), calm ? SAFETY_MS : POLL_MS);
  }

  private clearTimers(): void {
    if (this.nextTimer !== null) {
      clearTimeout(this.nextTimer);
    }
    if (this.soonTimer !== null) {
      clearTimeout(this.soonTimer);
    }
    this.nextTimer = null;
    this.soonTimer = null;
  }
}
