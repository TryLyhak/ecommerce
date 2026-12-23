import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Subject, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminConversation, ChatMessage, ChatMessageEvent } from '../../models/chat.model';
import { AdminChatService } from '../../services/admin-chat.service';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';
import { RealtimeService } from '../../services/realtime.service';
import { AdminChat } from './admin-chat';

const conversation: AdminConversation = {
  id: 2,
  status: 'open',
  customer: { id: 9, name: 'QA Tester', email: 'qa@example.com' },
  assigned_to: null,
  unread_count: 0,
  last_message: null,
  last_message_at: '2026-12-12T08:00:00Z',
  closed_at: null,
  created_at: '2026-12-12T08:00:00Z',
};

const message = (id: number, role: 'customer' | 'staff', read = false): ChatMessage => ({
  id,
  conversation_id: 2,
  body: `Message ${id}`,
  sender_role: role,
  sender_name: role === 'staff' ? 'Scott' : null,
  read,
  read_at: null,
  created_at: '2026-12-12T08:00:00Z',
});

describe('AdminChat page', () => {
  let incoming: Subject<ChatMessageEvent>;

  const render = (messages: ChatMessage[]) => {
    incoming = new Subject<ChatMessageEvent>();
    TestBed.configureTestingModule({
      imports: [AdminChat, translocoTesting()],
      providers: [
        provideRouter([]),
        // The date pipe asks which language to use
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal({ id: 1 }) } },
        // The chat with id 2 is open (?conversation=2)
        { provide: ActivatedRoute, useValue: { queryParamMap: new BehaviorSubject(convertToParamMap({ conversation: '2' })) } },
        {
          provide: AdminChatService,
          useValue: {
            start: () => {},
            unreadTotal: signal(0),
            agents: () => of([]),
            list: () => of({ data: [conversation], meta: { current_page: 1, last_page: 1, per_page: 20, total: 1, unread_total: 0 } }),
            get: () => of(conversation),
            getMessages: () => of({ data: messages, meta: { has_more: false } }),
            markRead: () => of(undefined),
            messages$: incoming,
            conversations$: new Subject<AdminConversation>(),
          },
        },
        {
          provide: RealtimeService,
          useValue: { enabled: true, live: signal(true), connected$: new Subject<void>(), listen: () => {}, stopListening: () => {} },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminChat);
    fixture.detectChanges();
    return fixture;
  };

  it('writes the read mark of our replies as words, not only a tick', () => {
    const fixture = render([message(1, 'customer', true), message(2, 'staff', false), message(3, 'staff', true)]);
    const marks = [...fixture.nativeElement.querySelectorAll('.read-mark')].map((mark: Element) => mark.textContent!.trim());

    expect(marks.length).toBe(2);
    expect(marks[0]).toContain('Sent');
    expect(marks[1]).toContain('Seen by the customer');
    // Each message has a machine-readable time
    expect(fixture.nativeElement.querySelectorAll('.msg time[datetime]').length).toBe(3);
  });

  it('reads a new customer message aloud once, and not the old ones when a chat opens', () => {
    const fixture = render([message(1, 'customer', true)]);
    const live = fixture.nativeElement.querySelector('[aria-live="polite"].visually-hidden') as HTMLElement;

    // Opening the chat does not read the history
    expect(live.textContent!.trim()).toBe('');
    // The message list itself is not a live region
    expect(fixture.nativeElement.querySelector('.messages').hasAttribute('aria-live')).toBeFalse();

    incoming.next({ conversation_id: 2, message: { ...message(4, 'customer'), body: 'Where is my order?' } });
    fixture.detectChanges();

    expect(live.textContent).toContain('New message from QA Tester: Where is my order?');
  });

  it('does not read aloud our own replies', () => {
    const fixture = render([message(1, 'customer', true)]);
    incoming.next({ conversation_id: 2, message: message(5, 'staff') });
    fixture.detectChanges();

    const live = fixture.nativeElement.querySelector('[aria-live="polite"].visually-hidden') as HTMLElement;
    expect(live.textContent!.trim()).toBe('');
  });

  it('has a Back button with words (shown on phones) and the customer name as the chat heading', () => {
    const fixture = render([]);
    const back = fixture.nativeElement.querySelector('.pane-head .back') as HTMLButtonElement;

    expect(back.textContent).toContain('Back to the list');
    expect(fixture.nativeElement.querySelector('.who h2').textContent).toContain('QA Tester');
    // The filter buttons say which one is chosen
    expect(fixture.nativeElement.querySelector('.seg button[aria-pressed="true"]').textContent).toContain('Open');
  });

  it('draws each chat in the list as our own .chat-row, lined up with the list (no Bootstrap grid margins)', () => {
    const fixture = render([]);
    document.body.appendChild(fixture.nativeElement);
    const row = fixture.nativeElement.querySelector('.rows button') as HTMLButtonElement;

    expect(row.classList).toContain('chat-row');
    expect(row.classList).not.toContain('row');
    const style = getComputedStyle(row);
    expect([style.marginLeft, style.marginRight]).toEqual(['0px', '0px']);
    expect(row.getBoundingClientRect().left).toBe(row.parentElement!.getBoundingClientRect().left);
    fixture.nativeElement.remove();
  });
});
