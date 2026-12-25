import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import {
  ChatConversation,
  ChatConversationEvent,
  ChatMessage,
  ChatMessageEvent,
  ChatReadEvent,
} from '../models/chat.model';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { AuthService } from '../services/auth.service';
import { ChatLauncher } from '../services/chat-launcher.service';
import { ChatService } from '../services/chat.service';
import { RealtimeService } from '../services/realtime.service';
import { apiErrorMessage } from '../utils/api-error';
import { injectSignInQuery } from '../utils/sign-in-query';

// How often to ask the API when the WebSocket is not live (Reverb down or switched off)
const POLL_OPEN_MS = 5_000; // the panel is open: new messages soon
const POLL_CLOSED_MS = 45_000; // only the badge

// "Near the bottom": closer than this, a new message scrolls the chat down by itself
const STICK_PX = 80;

// The floating "Chat with us" button and panel in the shop (customers only).
// Guests see a "Log in to chat" prompt. Staff answer chats in the admin area, so they see nothing.
@Component({
  selector: 'app-chat-widget',
  imports: [RouterLink, TranslocoPipe, LocalDatePipe],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.css',
})
export class ChatWidget {
  private chat = inject(ChatService);
  private auth = inject(AuthService);
  private launcher = inject(ChatLauncher);
  readonly realtime = inject(RealtimeService);
  // The visitor's Login / Register links come back to this page after signing in
  readonly signInQuery = injectSignInQuery();

  // The page button that opened the panel (e.g. "Chat with us" on the contact page); null = the round button
  private returnFocusTo: HTMLElement | null = null;

  private scroller = viewChild<ElementRef<HTMLElement>>('scroller');
  private input = viewChild<ElementRef<HTMLTextAreaElement>>('input');
  private fab = viewChild<ElementRef<HTMLButtonElement>>('fab');

  readonly maxLength = 2000;

  open = signal(false);
  conversation = signal<ChatConversation | null>(null);
  messages = signal<ChatMessage[]>([]);
  unreadCount = signal(0);
  hasOlder = signal(false);
  loaded = signal(false);
  loading = signal(false);
  loadingOlder = signal(false);
  sending = signal(false);
  draft = signal('');
  error = signal('');
  showNewPill = signal(false);

  readonly isGuest = computed(() => !this.auth.isLoggedIn());
  readonly isCustomer = computed(
    () => this.auth.isLoggedIn() && this.auth.profileLoaded() && !this.auth.isStaff(),
  );
  readonly visible = computed(() => this.isGuest() || this.isCustomer());
  readonly isClosed = computed(() => this.conversation()?.status === 'closed');

  // Escape closes the open panel (same as the X button)
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.close();
    }
  }

  // The X button and Escape: close the panel and give focus back to the round chat button,
  // so keyboard users carry on from where they opened it
  close(): void {
    this.open.set(false);
    // Back to the button that opened it, if it is still on the page; otherwise the round button
    const opener = this.returnFocusTo?.isConnected ? this.returnFocusTo : null;
    this.returnFocusTo = null;
    setTimeout(() => (opener ?? this.fab()?.nativeElement)?.focus());
  }

  // Shown while real-time is switched on but not working (the chat polls meanwhile)
  readonly reconnecting = computed(
    () => this.realtime.enabled && this.isCustomer() && !this.realtime.live(),
  );

  // Each message, plus "is this the first message of a new day?" for the date lines
  readonly rows = computed(() =>
    this.messages().map((message, index, all) => ({
      message,
      newDay:
        index === 0 ||
        new Date(all[index - 1].created_at).toDateString() !== new Date(message.created_at).toDateString(),
    })),
  );

  private listeningTo: string | null = null;
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private markingRead = false;

  constructor() {
    // Phones: while the round chat button is shown, the page gets extra room at the bottom
    // (see body.has-chat-button in styles.css), so the button never hides the last content
    effect(() => document.body.classList.toggle('has-chat-button', this.visible()));
    inject(DestroyRef).onDestroy(() => document.body.classList.remove('has-chat-button'));

    // A customer signs in -> load the badge and listen; signs out -> forget everything
    effect(() => {
      const customer = this.isCustomer();
      untracked(() => (customer ? this.start() : this.reset()));
    });

    // Poll only when the WebSocket is not live: fast while the panel is open, slow for the badge
    effect(() => {
      const customer = this.isCustomer();
      const live = this.realtime.live();
      const open = this.open();
      untracked(() => this.schedulePolling(customer && !live, open));
    });

    // Another page asked to open the chat (ChatLauncher): open the panel and remember who asked
    effect(() => {
      const request = this.launcher.request();
      if (!request) {
        return;
      }
      untracked(() => {
        if (!this.open()) {
          this.toggle();
        }
        this.returnFocusTo = request.opener;
        this.launcher.clear(); // done: a new chat widget must not open again from this request
      });
    });

    // After every (re)connect, catch up with what happened while we were offline
    this.realtime.connected$.pipe(takeUntilDestroyed()).subscribe(() => {
      if (this.isCustomer()) {
        this.sync();
      }
    });

    inject(DestroyRef).onDestroy(() => {
      this.schedulePolling(false, false);
      this.stopListening();
    });
  }

  toggle(): void {
    this.open.update((isOpen) => !isOpen);
    if (!this.open()) {
      this.returnFocusTo = null; // closed with the round button: focus is already there
    }

    if (!this.open() || !this.isCustomer()) {
      return;
    }
    if (this.loaded()) {
      this.scrollToBottom();
      this.markReadIfNeeded();
    } else {
      this.loadLatest();
    }
    setTimeout(() => this.input()?.nativeElement.focus(), 0);
  }

  // Enter sends; Shift+Enter makes a new line
  onEnter(event: Event): void {
    const key = event as KeyboardEvent;
    if (!key.shiftKey && !key.isComposing) {
      key.preventDefault();
      this.send();
    }
  }

  send(): void {
    const body = this.draft().trim();
    if (!body || body.length > this.maxLength || this.sending()) {
      return;
    }

    this.sending.set(true);
    this.error.set('');
    const sentText = this.draft(); // what was in the box when Send was pressed

    this.chat
      .send(body)
      .pipe(finalize(() => this.sending.set(false)))
      .subscribe({
        next: ({ data, conversation }) => {
          // The first message, or the first after a closed chat, starts a new conversation
          if (conversation.id !== this.conversation()?.id) {
            this.messages.set([]);
            this.hasOlder.set(false);
            this.listenTo(conversation.id);
          }
          this.conversation.set(conversation);
          this.addMessages([data]);
          // Clear the box only if nothing was typed meanwhile (new text stays)
          if (this.draft() === sentText) {
            this.draft.set('');
          }
          this.scrollToBottom();
        },
        // The text stays in the box, so nothing is lost
        error: (err) => this.error.set(apiErrorMessage(err)),
      });
  }

  // "Load older messages": add them on top, and keep what the customer is looking at in place
  loadOlder(): void {
    const first = this.messages()[0];
    const box = this.scroller()?.nativeElement;
    if (!first || this.loadingOlder()) {
      return;
    }

    const heightBefore = box?.scrollHeight ?? 0;
    this.loadingOlder.set(true);

    this.chat
      .getMessages({ beforeId: first.id })
      .pipe(finalize(() => this.loadingOlder.set(false)))
      .subscribe({
        next: (page) => {
          this.messages.update((list) => [...page.data, ...list]);
          this.hasOlder.set(page.meta.has_more);
          setTimeout(() => {
            if (box) {
              box.scrollTop += box.scrollHeight - heightBefore;
            }
          }, 0);
        },
        error: (err) => this.error.set(apiErrorMessage(err)),
      });
  }

  onScroll(): void {
    if (this.isNearBottom()) {
      this.showNewPill.set(false);
    }
  }

  scrollToBottom(): void {
    setTimeout(() => {
      const box = this.scroller()?.nativeElement;
      if (box) {
        box.scrollTop = box.scrollHeight;
      }
      this.showNewPill.set(false);
    }, 0);
  }

  // ---- Loading and syncing ----

  private start(): void {
    this.chat.getSummary().subscribe({
      next: (summary) => {
        this.conversation.set(summary.conversation);
        this.unreadCount.set(summary.unread_count);
        if (summary.conversation) {
          this.listenTo(summary.conversation.id);
        }
      },
      error: () => {},
    });
  }

  private reset(): void {
    this.stopListening();
    this.open.set(false);
    this.conversation.set(null);
    this.messages.set([]);
    this.unreadCount.set(0);
    this.hasOlder.set(false);
    this.loaded.set(false);
    this.draft.set('');
    this.error.set('');
  }

  // The newest page of the current conversation
  private loadLatest(): void {
    this.loading.set(true);
    this.chat
      .getMessages()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (page) => {
          this.messages.set(page.data);
          this.hasOlder.set(page.meta.has_more);
          this.loaded.set(true);
          this.scrollToBottom();
          this.markReadIfNeeded();
        },
        error: (err) => this.error.set(apiErrorMessage(err)),
      });
  }

  // Catch up: after a reconnect, and on every poll while the WebSocket is down.
  // Re-reading the newest page also refreshes the read ticks.
  private sync(): void {
    this.chat.getSummary().subscribe({
      next: (summary) => {
        const changed = summary.conversation?.id !== this.conversation()?.id;
        this.conversation.set(summary.conversation);

        if (changed) {
          // A new conversation was started (for example in another tab)
          this.messages.set([]);
          this.loaded.set(false);
          if (summary.conversation) {
            this.listenTo(summary.conversation.id);
          }
        }

        if (!this.open()) {
          this.unreadCount.set(summary.unread_count);
          return;
        }
        if (!this.loaded()) {
          this.loadLatest();
          return;
        }

        this.chat.getMessages().subscribe({
          next: (page) => {
            const lastKnown = this.messages().at(-1)?.id ?? 0;
            const firstNew = page.data[0]?.id ?? 0;

            if (page.meta.has_more && firstNew > lastKnown) {
              // More than one page arrived while we were away: start again from the newest page
              this.messages.set(page.data);
              this.hasOlder.set(true);
              this.scrollToBottom();
            } else {
              this.addMessages(page.data);
            }
            this.markReadIfNeeded();
          },
          error: () => {},
        });
      },
      error: () => {},
    });
  }

  private schedulePolling(shouldPoll: boolean, panelOpen: boolean): void {
    if (this.pollTimer !== null) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (shouldPoll) {
      this.pollTimer = setInterval(
        () => {
          if (!document.hidden) {
            this.sync();
          }
        },
        panelOpen ? POLL_OPEN_MS : POLL_CLOSED_MS,
      );
    }
  }

  // ---- Live events ----

  private listenTo(conversationId: number): void {
    const channel = `chat.conversation.${conversationId}`;
    if (channel === this.listeningTo) {
      return;
    }
    this.stopListening();
    this.listeningTo = channel;

    this.realtime.listen(channel, {
      'chat.message': (event: ChatMessageEvent) => this.onMessage(event),
      'chat.read': (event: ChatReadEvent) => this.onRead(event),
      'chat.conversation': (event: ChatConversationEvent) => this.onConversation(event),
    });
  }

  private stopListening(): void {
    if (this.listeningTo) {
      this.realtime.stopListening(this.listeningTo);
      this.listeningTo = null;
    }
  }

  private onMessage(event: ChatMessageEvent): void {
    const added = this.addMessages([event.message]);

    if (added.some((message) => message.sender_role === 'staff')) {
      if (this.open()) {
        this.markReadIfNeeded();
      } else {
        this.unreadCount.update((count) => count + 1);
      }
    }
  }

  // The store read my messages: turn their ticks into "read"
  private onRead(event: ChatReadEvent): void {
    if (event.reader !== 'staff') {
      return;
    }
    this.messages.update((list) =>
      list.map((message) =>
        message.sender_role === 'customer' && message.id <= event.up_to_id && !message.read
          ? { ...message, read: true }
          : message,
      ),
    );
  }

  // The store closed or reopened the chat
  private onConversation(event: ChatConversationEvent): void {
    this.conversation.update((current) =>
      current && current.id === event.conversation.id
        ? { ...current, status: event.conversation.status }
        : current,
    );
  }

  // ---- Helpers ----

  // Adds messages it does not have yet (or updates their read tick), oldest first.
  // Returns only the ones that were new. Scrolls down if the customer was at the bottom.
  private addMessages(incoming: ChatMessage[]): ChatMessage[] {
    const wasNearBottom = this.isNearBottom();
    const byId = new Map(this.messages().map((message) => [message.id, message]));
    const added = incoming.filter((message) => !byId.has(message.id));

    for (const message of incoming) {
      byId.set(message.id, message);
    }
    this.messages.set([...byId.values()].sort((a, b) => a.id - b.id));

    if (added.length > 0 && this.open()) {
      const mine = added.every((message) => message.sender_role === 'customer');
      if (wasNearBottom || mine) {
        this.scrollToBottom();
      } else {
        this.showNewPill.set(true);
      }
    }
    return added;
  }

  private markReadIfNeeded(): void {
    const hasUnread =
      this.unreadCount() > 0 ||
      this.messages().some((message) => message.sender_role === 'staff' && !message.read);

    if (!this.open() || !hasUnread || this.markingRead) {
      return;
    }

    this.markingRead = true;
    this.chat
      .markRead()
      .pipe(finalize(() => (this.markingRead = false)))
      .subscribe({
        next: () => {
          this.unreadCount.set(0);
          this.messages.update((list) =>
            list.map((message) =>
              message.sender_role === 'staff' && !message.read ? { ...message, read: true } : message,
            ),
          );
        },
        error: () => {},
      });
  }

  private isNearBottom(): boolean {
    const box = this.scroller()?.nativeElement;
    return !box || box.scrollHeight - box.scrollTop - box.clientHeight < STICK_PX;
  }
}
