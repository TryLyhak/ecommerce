import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
// "import type": only the types. The libraries themselves are loaded later, and only for
// signed-in users (see connect()), so shop visitors never download them.
import type Echo from 'laravel-echo';
import type { ChannelAuthorizationCallback } from 'pusher-js';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

// off:         not signed in, or real-time is switched off in environment.ts
// connecting:  opening (or re-opening) the WebSocket
// connected:   live: events arrive at once
// unavailable: Reverb cannot be reached right now; pusher-js keeps retrying by itself
export type RealtimeState = 'off' | 'connecting' | 'connected' | 'unavailable';

// What to do for each event on a channel, e.g. { 'chat.message': (data) => ... }
export type ChannelHandlers = Record<string, (data: any) => void>;

// One WebSocket connection to Laravel Reverb (through laravel-echo + pusher-js) for the
// signed-in user. It opens on login and closes on logout.
//
// Private channels: before joining one, pusher-js asks OUR API for permission:
//   POST /api/v1/broadcasting/auth {socket_id, channel_name}
// We send that request with Angular's HttpClient, so the auth interceptor adds the
// "Authorization: Bearer <token>" header itself (always the current token, no cookies).
@Injectable({
  providedIn: 'root',
})
export class RealtimeService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  readonly enabled = environment.realtime.enabled;
  readonly state = signal<RealtimeState>('off');

  // True while events arrive live. When false, screens poll the API instead.
  readonly live = computed(() => this.state() === 'connected');

  // Fires each time the connection opens (also after a drop): screens then fetch
  // whatever they may have missed while it was down
  readonly connected$ = new Subject<void>();

  private echo: Echo<'reverb'> | null = null;

  // The channels screens asked for. Kept here, so they are joined again on a new connection.
  private channels = new Map<string, ChannelHandlers>();

  // Goes up on every connect / disconnect: a slow start that belongs to an old session is dropped
  private session = 0;

  constructor() {
    effect(() => {
      const loggedIn = this.auth.isLoggedIn();
      untracked(() => (loggedIn ? void this.connect() : this.disconnect()));
    });
  }

  // Listen on a private channel, e.g. listen('chat.conversation.12', { 'chat.message': fn }).
  // One owner per channel: calling it again replaces the handlers.
  listen(channel: string, handlers: ChannelHandlers): void {
    if (this.channels.has(channel)) {
      this.echo?.leave(channel);
    }
    this.channels.set(channel, handlers);
    if (this.echo) {
      this.join(channel, handlers);
    }
  }

  stopListening(channel: string): void {
    if (this.channels.delete(channel)) {
      this.echo?.leave(channel);
    }
  }

  private async connect(): Promise<void> {
    if (!this.enabled || this.echo) {
      return;
    }

    const session = ++this.session;
    this.state.set('connecting');

    try {
      // Loaded only now (a separate file the browser downloads once)
      const [{ default: EchoClass }, { default: Pusher }] = await Promise.all([
        import('laravel-echo'),
        import('pusher-js'),
      ]);

      // The user logged out while the files were loading
      if (session !== this.session) {
        return;
      }

      const config = environment.realtime;
      const client = new Pusher(config.key, {
        cluster: '', // not used by Reverb, but pusher-js needs the field
        wsHost: config.host,
        wsPort: config.port,
        wssPort: config.port,
        forceTLS: config.scheme === 'https',
        enabledTransports: ['ws', 'wss'],
        channelAuthorization: {
          customHandler: ({ socketId, channelName }, callback) =>
            this.authorize(socketId, channelName, callback),
        },
      });

      // pusher-js reconnects by itself after a drop; we only follow its state
      client.connection.bind('state_change', (states: { current: string }) =>
        this.onStateChange(states.current),
      );

      // withoutInterceptors: Echo must not touch axios/jQuery (we use HttpClient)
      this.echo = new EchoClass({ broadcaster: 'reverb', client, withoutInterceptors: true });

      for (const [channel, handlers] of this.channels) {
        this.join(channel, handlers);
      }
    } catch {
      // The files could not load: the screens fall back to polling
      if (session === this.session) {
        this.state.set('unavailable');
      }
    }
  }

  // Logout: close the connection. The next person never reuses it.
  private disconnect(): void {
    this.session++;
    this.echo?.disconnect();
    this.echo = null;
    this.channels.clear();
    this.state.set('off');
  }

  private join(channel: string, handlers: ChannelHandlers): void {
    const joined = this.echo!.private(channel);

    for (const [event, handler] of Object.entries(handlers)) {
      // The leading dot means "use this exact name" (our events set broadcastAs())
      joined.listen(`.${event}`, handler);
    }

    // 403 from /broadcasting/auth: this user may not listen here
    joined.error(() => console.warn(`Realtime: not allowed to listen on ${channel}`));
  }

  // Asks our API whether this user may join the channel (the answer is signed by the server)
  private authorize(socketId: string, channelName: string, callback: ChannelAuthorizationCallback): void {
    this.http
      .post<{ auth: string }>(`${environment.apiUrl}/broadcasting/auth`, {
        socket_id: socketId,
        channel_name: channelName,
      })
      .subscribe({
        next: (answer) => callback(null, answer),
        error: () => callback(new Error(`Not allowed to join ${channelName}`), null),
      });
  }

  private onStateChange(current: string): void {
    if (current === 'connected') {
      this.state.set('connected');
      this.connected$.next();
    } else if (current === 'connecting' || current === 'initialized') {
      this.state.set('connecting');
    } else {
      // unavailable, failed or disconnected
      this.state.set('unavailable');
    }
  }
}
