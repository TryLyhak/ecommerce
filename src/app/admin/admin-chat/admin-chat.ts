import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import {
  AdminChatFilters,
  AdminConversation,
  ChatAgent,
  ChatMessage,
  ChatMessageEvent,
  ChatReadEvent,
} from '../../models/chat.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminChatService } from '../../services/admin-chat.service';
import { AuthService } from '../../services/auth.service';
import { RealtimeService } from '../../services/realtime.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';

// While the WebSocket is down, refresh the list and the open chat this often
const POLL_MS = 8_000;

// "Near the bottom": closer than this, a new message scrolls down by itself
const STICK_PX = 80;

// The list order: newest message first
const byNewest = (a: AdminConversation, b: AdminConversation) =>
  (b.last_message_at ?? '').localeCompare(a.last_message_at ?? '') || b.id - a.id;

// /admin/chat?conversation=12 : the support list on the left, one chat on the right.
// chat.view = read only. chat.reply also shows the reply box, assign, close and reopen.
// The selected chat is in the address (?conversation=), so the bell can open it and
// the phone's back button returns to the list.
@Component({
  selector: 'app-admin-chat',
  host: { class: 'admin-new admin-list' },
  imports: [TranslocoPipe, LocalDatePipe],
  templateUrl: './admin-chat.html',
  styleUrl: './admin-chat.css',
})
export class AdminChat {
  private chatApi = inject(AdminChatService);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  readonly realtime = inject(RealtimeService);

  private injector = inject(Injector);
  private scroller = viewChild<ElementRef<HTMLElement>>('scroller');
  private paneHeading = viewChild<ElementRef<HTMLElement>>('paneHeading');

  readonly maxLength = 2000;
  readonly canReply = this.auth.hasPermission('chat.reply');
  readonly myId = computed(() => this.auth.user()?.id ?? null);

  // ---- The list ----
  filters = signal<AdminChatFilters>({ status: 'open', assigned: 'all', search: '' });
  conversations = signal<AdminConversation[]>([]);
  listLoading = signal(true);
  listError = signal('');
  page = signal(1);
  lastPage = signal(1);

  // ---- The open chat ----
  selectedId = signal<number | null>(null);
  selected = signal<AdminConversation | null>(null);
  messages = signal<ChatMessage[]>([]);
  hasOlder = signal(false);
  messagesLoading = signal(false);
  loadingOlder = signal(false);
  draft = signal('');
  sending = signal(false);
  busy = signal(false); // assign / close / reopen in progress
  panelError = signal('');
  showNewPill = signal(false);
  liveText = signal(''); // read aloud by the hidden live region
  agents = signal<ChatAgent[]>([]);

  readonly offline = computed(() => this.realtime.enabled && !this.realtime.live());

  // Each message, plus "first message of a new day?" for the date lines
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
  private searchTimer: ReturnType<typeof setTimeout> | null = null;
  private markingRead = false;
  private listRequest = 0; // a list refresh asked before a filter change is ignored

  constructor() {
    this.chatApi.start();
    this.loadList();

    if (this.canReply) {
      this.chatApi.agents().subscribe({ next: (list) => this.agents.set(list), error: () => {} });
    }

    // ?conversation=12 in the address decides which chat is open
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const id = Number(params.get('conversation')) || null;
      if (id !== this.selectedId()) {
        this.openConversation(id);
      }
    });

    // Live: the staff channel (shared with the menu badge)
    this.chatApi.messages$.pipe(takeUntilDestroyed()).subscribe((event) => this.onMessage(event));
    this.chatApi.conversations$.pipe(takeUntilDestroyed()).subscribe((row) => this.onConversation(row));

    // After a reconnect: fetch what we missed
    this.realtime.connected$.pipe(takeUntilDestroyed()).subscribe(() => this.refreshAll());

    // Poll only while events cannot arrive live
    effect(() => {
      const live = this.realtime.live();
      untracked(() => this.schedulePolling(!live));
    });

    inject(DestroyRef).onDestroy(() => {
      this.schedulePolling(false);
      this.stopListening();
    });
  }

  // ---- List actions ----

  setStatus(status: AdminChatFilters['status']): void {
    this.filters.update((filters) => ({ ...filters, status }));
    this.reloadList();
  }

  setAssigned(assigned: AdminChatFilters['assigned']): void {
    this.filters.update((filters) => ({ ...filters, assigned }));
    this.reloadList();
  }

  // Search waits until typing stops for a moment
  onSearch(value: string): void {
    this.filters.update((filters) => ({ ...filters, search: value }));
    if (this.searchTimer !== null) {
      clearTimeout(this.searchTimer);
    }
    this.searchTimer = setTimeout(() => this.reloadList(), 300);
  }

  loadMore(): void {
    if (this.page() < this.lastPage()) {
      this.page.update((page) => page + 1);
      this.loadList(true);
    }
  }

  // Opening a chat changes the address; the queryParamMap subscription does the rest
  select(id: number | null): Promise<boolean> {
    return this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { conversation: id },
    });
  }

  // A row in the list. On a phone the list hides, so the keyboard moves to the chat's heading.
  openFromList(id: number): void {
    this.select(id).then(() => {
      if (this.isPhoneLayout()) {
        afterNextRender(() => this.paneHeading()?.nativeElement.focus(), { injector: this.injector });
      }
    });
  }

  // The phone's Back button: back on the list, the keyboard lands on the chat that was open
  backToList(): void {
    const id = this.selectedId();
    this.select(null).then(() => {
      afterNextRender(() => document.getElementById(`chat-row-${id}`)?.focus(), { injector: this.injector });
    });
  }

  // ---- Panel actions ----

  onEnter(event: Event): void {
    const key = event as KeyboardEvent;
    if (!key.shiftKey && !key.isComposing) {
      key.preventDefault();
      this.send();
    }
  }

  send(): void {
    const id = this.selectedId();
    const body = this.draft().trim();
    // The chat on screen must be the one that loaded (its name is in the reply box)
    if (!id || this.selected()?.id !== id || !body || body.length > this.maxLength || this.sending()) {
      return;
    }

    this.sending.set(true);
    this.panelError.set('');
    const sentText = this.draft(); // what was in the box when Send was pressed

    this.chatApi
      .reply(id, body)
      .pipe(finalize(() => this.sending.set(false)))
      .subscribe({
        next: ({ data, conversation }) => {
          this.upsertRow(conversation);
          // Another chat was opened meanwhile: the reply is saved, but stays out of that chat
          if (!this.isOpen(id)) {
            return;
          }
          this.addMessages([data], true);
          this.selected.set(conversation);
          // Clear the box only if nothing was typed meanwhile (new text stays)
          if (this.draft() === sentText) {
            this.draft.set('');
          }
        },
        error: (err) => this.isOpen(id) && this.panelError.set(apiErrorMessage(err)),
      });
  }

  assignTo(staffId: number | null): void {
    this.runAction(
      (id) => this.chatApi.assign(id, staffId),
      staffId === null ? 'admin.chat.unassignedToast' : 'admin.chat.assignedToast',
    );
  }

  close(): void {
    this.runAction((id) => this.chatApi.close(id), 'admin.chat.closedToast');
  }

  reopen(): void {
    this.runAction((id) => this.chatApi.reopen(id), 'admin.chat.reopenedToast');
  }

  loadOlder(): void {
    const id = this.selectedId();
    const first = this.messages()[0];
    const box = this.scroller()?.nativeElement;
    if (!id || !first || this.loadingOlder()) {
      return;
    }

    const heightBefore = box?.scrollHeight ?? 0;
    this.loadingOlder.set(true);
    this.chatApi
      .getMessages(id, { beforeId: first.id })
      .pipe(finalize(() => this.loadingOlder.set(false)))
      .subscribe({
        next: (page) => {
          if (!this.isOpen(id)) {
            return; // older messages of a chat that is no longer open
          }
          this.messages.update((list) => [...page.data, ...list]);
          this.hasOlder.set(page.meta.has_more);
          // Keep the messages the staff member is reading in the same place
          setTimeout(() => {
            if (box) {
              box.scrollTop += box.scrollHeight - heightBefore;
            }
          }, 0);
        },
        error: (err) => this.isOpen(id) && this.panelError.set(apiErrorMessage(err)),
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

  isMine(conversation: AdminConversation | null): boolean {
    return !!conversation?.assigned_to && conversation.assigned_to.id === this.myId();
  }

  // ---- Loading ----

  private reloadList(): void {
    this.page.set(1);
    this.loadList();
  }

  // append = "Load more" (next page under the current rows)
  private loadList(append = false): void {
    this.listRequest++;
    this.listLoading.set(true);
    this.listError.set('');

    this.chatApi
      .list(this.filters(), this.page())
      .pipe(finalize(() => this.listLoading.set(false)))
      .subscribe({
        next: (page) => {
          this.conversations.update((rows) => (append ? [...rows, ...page.data] : page.data));
          this.lastPage.set(page.meta.last_page);
          this.chatApi.unreadTotal.set(page.meta.unread_total);
        },
        error: (err) => this.listError.set(apiErrorMessage(err)),
      });
  }

  // The refresh (poll or reconnect) asks for page 1 again and merges it by id, so the rows
  // added with "Load more" stay. Rows of page 1 that changed (or no longer match) are updated.
  private refreshFirstPage(): void {
    const requestNumber = this.listRequest;
    this.chatApi.list(this.filters(), 1).subscribe({
      next: (page) => {
        if (requestNumber !== this.listRequest) {
          return; // the filters changed meanwhile
        }
        const fresh = new Set(page.data.map((row) => row.id));
        const oldest = page.data.at(-1);
        this.conversations.update((rows) => {
          // Kept: loaded rows that come after page 1 (only when there is more than one page)
          const later = rows.filter(
            (row) => !fresh.has(row.id) && page.meta.last_page > 1 && !!oldest && byNewest(row, oldest) > 0,
          );
          return [...page.data, ...later].sort(byNewest);
        });
        this.lastPage.set(page.meta.last_page);
        this.chatApi.unreadTotal.set(page.meta.unread_total);
        this.listError.set('');
      },
      error: (err) => requestNumber === this.listRequest && this.listError.set(apiErrorMessage(err)),
    });
  }

  // Late answers: only the chat that is open right now may change the screen
  private isOpen(id: number): boolean {
    return id === this.selectedId();
  }

  private openConversation(id: number | null): void {
    this.selectedId.set(id);
    this.selected.set(null);
    this.messages.set([]);
    this.hasOlder.set(false);
    this.draft.set('');
    this.panelError.set('');
    this.showNewPill.set(false);
    this.liveText.set('');
    this.stopListening();

    if (!id) {
      return;
    }

    // The chat's own channel tells us when the CUSTOMER reads our replies (the ticks)
    this.listeningTo = `chat.conversation.${id}`;
    this.realtime.listen(this.listeningTo, {
      'chat.read': (event: ChatReadEvent) => this.onRead(event),
    });

    this.chatApi.get(id).subscribe({
      next: (conversation) => this.isOpen(id) && this.selected.set(conversation),
      error: (err) => this.isOpen(id) && this.panelError.set(apiErrorMessage(err)),
    });

    this.messagesLoading.set(true);
    this.chatApi
      .getMessages(id)
      .pipe(finalize(() => this.isOpen(id) && this.messagesLoading.set(false)))
      .subscribe({
        next: (page) => {
          if (!this.isOpen(id)) {
            return; // the messages of a chat that is no longer open
          }
          this.messages.set(page.data);
          this.hasOlder.set(page.meta.has_more);
          this.scrollToBottom();
          this.markReadIfNeeded();
        },
        error: (err) => this.isOpen(id) && this.panelError.set(apiErrorMessage(err)),
      });
  }

  // After a reconnect, and on every poll while the WebSocket is down
  private refreshAll(): void {
    this.refreshFirstPage();

    const id = this.selectedId();
    if (!id) {
      return;
    }
    this.chatApi.get(id).subscribe({ next: (conversation) => this.isOpen(id) && this.selected.set(conversation), error: () => {} });
    // The newest page: new messages AND fresh read ticks
    this.chatApi.getMessages(id).subscribe({
      next: (page) => {
        if (!this.isOpen(id)) {
          return;
        }
        const lastKnown = this.messages().at(-1)?.id ?? 0;
        if (page.meta.has_more && (page.data[0]?.id ?? 0) > lastKnown) {
          this.messages.set(page.data); // more than a page was missed: start again from the newest
          this.hasOlder.set(true);
          this.scrollToBottom();
        } else {
          this.addMessages(page.data, false);
        }
        this.markReadIfNeeded();
      },
      error: () => {},
    });
  }

  private schedulePolling(shouldPoll: boolean): void {
    if (this.pollTimer !== null) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (shouldPoll) {
      this.pollTimer = setInterval(() => {
        if (!document.hidden) {
          this.refreshAll();
        }
      }, POLL_MS);
    }
  }

  // ---- Live events ----

  private onMessage(event: ChatMessageEvent): void {
    if (event.conversation_id === this.selectedId()) {
      this.addMessages([event.message], false);
      if (event.message.sender_role === 'customer') {
        this.markReadIfNeeded();
      }
    }
    // The list row itself is updated by the ".chat.conversation" event that comes with it
  }

  // A support-list row changed (new message, read, assigned, closed...)
  private onConversation(row: AdminConversation): void {
    if (row.id === this.selectedId()) {
      this.selected.set(row);
    }
    this.upsertRow(row);
  }

  // The customer read our replies
  private onRead(event: ChatReadEvent): void {
    if (event.reader !== 'customer' || event.conversation_id !== this.selectedId()) {
      return;
    }
    this.messages.update((list) =>
      list.map((message) =>
        message.sender_role === 'staff' && message.id <= event.up_to_id && !message.read
          ? { ...message, read: true }
          : message,
      ),
    );
  }

  // ---- Helpers ----

  // Put a changed row in the list, at its place by newest message, or remove it if it
  // no longer matches the filters (e.g. it was closed while "Open" is shown)
  private upsertRow(row: AdminConversation): void {
    const open = row.id === this.selectedId();
    // The chat on screen is being read right now: do not show it as unread
    const shown = open && row.unread_count > 0 && !document.hidden ? { ...row, unread_count: 0 } : row;

    this.conversations.update((rows) => {
      const others = rows.filter((item) => item.id !== row.id);
      if (!this.matchesFilters(row) && !open) {
        return others;
      }
      return [...others, shown].sort(byNewest);
    });
  }

  private matchesFilters(row: AdminConversation): boolean {
    const { status, assigned, search } = this.filters();
    const term = search.trim().toLowerCase();

    if (status && row.status !== status) {
      return false;
    }
    if (assigned === 'me' && row.assigned_to?.id !== this.myId()) {
      return false;
    }
    if (assigned === 'unassigned' && row.assigned_to) {
      return false;
    }
    return (
      !term ||
      row.customer.name.toLowerCase().includes(term) ||
      row.customer.email.toLowerCase().includes(term)
    );
  }

  // Adds new messages (or fresh read ticks), oldest first. mine = we just sent it: always scroll.
  private addMessages(incoming: ChatMessage[], mine: boolean): void {
    const wasNearBottom = this.isNearBottom();
    const byId = new Map(this.messages().map((message) => [message.id, message]));
    const hasNew = incoming.some((message) => !byId.has(message.id));
    // The newest customer message we had not seen yet: told to screen readers
    const heard = incoming.filter((message) => !byId.has(message.id) && message.sender_role === 'customer').at(-1);
    if (heard) {
      this.liveText.set(
        translate('admin.chat.liveMessage', { name: this.selected()?.customer?.name ?? '', text: heard.body }),
      );
    }

    for (const message of incoming) {
      byId.set(message.id, message);
    }
    this.messages.set([...byId.values()].sort((a, b) => a.id - b.id));

    if (hasNew) {
      if (mine || wasNearBottom) {
        this.scrollToBottom();
      } else {
        this.showNewPill.set(true);
      }
    }
  }

  // Opening a chat (or a new customer message in the open chat) marks the customer's messages read
  private markReadIfNeeded(): void {
    const id = this.selectedId();
    const hasUnread = this.messages().some((message) => message.sender_role === 'customer' && !message.read);
    if (!id || !hasUnread || this.markingRead || document.hidden) {
      return;
    }

    this.markingRead = true;
    this.chatApi
      .markRead(id)
      .pipe(finalize(() => (this.markingRead = false)))
      .subscribe({
        next: () => {
          if (this.isOpen(id)) {
            this.messages.update((list) =>
              list.map((message) =>
                message.sender_role === 'customer' && !message.read ? { ...message, read: true } : message,
              ),
            );
          }
          this.conversations.update((rows) =>
            rows.map((row) => (row.id === id ? { ...row, unread_count: 0 } : row)),
          );
        },
        error: () => {},
      });
  }

  // Assign / close / reopen: the same steps for each
  // successKey: the translation key of the "done" toast
  private runAction(
    action: (id: number) => ReturnType<AdminChatService['close']>,
    successKey: string,
  ): void {
    const id = this.selectedId();
    if (!id || this.busy()) {
      return;
    }
    this.busy.set(true);
    this.panelError.set('');

    action(id)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (conversation) => {
          if (this.isOpen(id)) {
            this.selected.set(conversation);
          }
          this.upsertRow(conversation);
          showToast('success', translate(successKey));
        },
        error: (err) => {
          if (this.isOpen(id)) {
            this.panelError.set(apiErrorMessage(err));
          }
          showToast('error', apiErrorMessage(err));
        },
      });
  }

  private stopListening(): void {
    if (this.listeningTo) {
      this.realtime.stopListening(this.listeningTo);
      this.listeningTo = null;
    }
  }

  // The same width as the CSS that shows one pane at a time
  private isPhoneLayout(): boolean {
    return window.matchMedia('(max-width: 767.98px)').matches;
  }

  private isNearBottom(): boolean {
    const box = this.scroller()?.nativeElement;
    return !box || box.scrollHeight - box.scrollTop - box.clientHeight < STICK_PX;
  }
}
