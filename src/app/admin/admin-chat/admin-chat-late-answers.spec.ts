import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, ParamMap, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Subject, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminConversation, AdminConversationPage, ChatMessage, ChatMessagePage } from '../../models/chat.model';
import { AdminChatService } from '../../services/admin-chat.service';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';
import { RealtimeService } from '../../services/realtime.service';
import { AdminChat } from './admin-chat';

// Batch 4: answers that arrive late (ADM-1) and the refresh after "Load more" (ADM-2)

const chat = (id: number, name: string, lastAt = '2026-12-12T08:00:00Z'): AdminConversation => ({
  id,
  status: 'open',
  customer: { id: id * 10, name, email: `${name.toLowerCase().replace(' ', '.')}@example.test` },
  assigned_to: null,
  unread_count: 0,
  last_message: null,
  last_message_at: lastAt,
  closed_at: null,
  created_at: '2026-12-12T08:00:00Z',
});

const message = (id: number, conversationId: number, body = `Message ${id}`): ChatMessage => ({
  id,
  conversation_id: conversationId,
  body,
  sender_role: 'customer',
  sender_name: null,
  read: true,
  read_at: null,
  created_at: '2026-12-12T08:00:00Z',
});

const A = chat(2, 'Customer A');
const B = chat(3, 'Customer B');

describe('AdminChat: late answers never land in another chat (ADM-1)', () => {
  let address: BehaviorSubject<ParamMap>;
  // Every request waits until the test answers it
  let gets: { id: number; answer: Subject<AdminConversation> }[];
  let pages: { id: number; beforeId?: number; answer: Subject<ChatMessagePage> }[];
  let replies: { id: number; answer: Subject<{ data: ChatMessage; conversation: AdminConversation }> }[];
  let actions: { id: number; answer: Subject<AdminConversation> }[];

  const render = () => {
    address = new BehaviorSubject(convertToParamMap({ conversation: '2' }));
    gets = [];
    pages = [];
    replies = [];
    actions = [];
    TestBed.configureTestingModule({
      imports: [AdminChat, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal({ id: 1 }) } },
        { provide: ActivatedRoute, useValue: { queryParamMap: address } },
        {
          provide: AdminChatService,
          useValue: {
            start: () => {},
            unreadTotal: signal(0),
            agents: () => of([]),
            list: () => of({ data: [A, B], meta: { current_page: 1, last_page: 1, per_page: 20, total: 2, unread_total: 0 } }),
            get: (id: number) => {
              const answer = new Subject<AdminConversation>();
              gets.push({ id, answer });
              return answer;
            },
            getMessages: (id: number, cursor: { beforeId?: number } = {}) => {
              const answer = new Subject<ChatMessagePage>();
              pages.push({ id, beforeId: cursor.beforeId, answer });
              return answer;
            },
            reply: (id: number) => {
              const answer = new Subject<{ data: ChatMessage; conversation: AdminConversation }>();
              replies.push({ id, answer });
              return answer;
            },
            close: (id: number) => {
              const answer = new Subject<AdminConversation>();
              actions.push({ id, answer });
              return answer;
            },
            markRead: () => of(undefined),
            messages$: new Subject(),
            conversations$: new Subject(),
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

  const send = <T>(subject: Subject<T>, value: T) => {
    subject.next(value);
    subject.complete();
  };
  const page = (data: ChatMessage[], hasMore = false): ChatMessagePage => ({ data, meta: { has_more: hasMore } }) as ChatMessagePage;
  const openB = () => address.next(convertToParamMap({ conversation: '3' }));
  const heading = (element: HTMLElement) => element.querySelector('.who h2')!.textContent!.trim();

  it('BUG-20: text typed while a reply is sending stays in the box', () => {
    const fixture = render();
    send(gets[0].answer, A);
    send(pages[0].answer, page([message(20, 2)]));
    const component = fixture.componentInstance;
    component.draft.set('Your order ships today');
    component.send();
    component.draft.set('Your order ships today. Thank you!'); // typed while sending

    send(replies[0].answer, { data: { ...message(21, 2, 'Your order ships today'), sender_role: 'staff' as const }, conversation: A });

    expect(component.draft()).toBe('Your order ships today. Thank you!');
  });

  it('a late "get" and "messages" answer of chat A do not replace chat B', () => {
    const fixture = render(); // A is opening: its answers wait
    openB();
    send(gets.find((request) => request.id === 3)!.answer, B);
    send(pages.find((request) => request.id === 3)!.answer, page([message(30, 3, 'Hello from B')]));
    // Now the answers of A arrive
    send(gets.find((request) => request.id === 2)!.answer, A);
    send(pages.find((request) => request.id === 2)!.answer, page([message(20, 2, 'Hello from A')]));
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component.selected()?.id).toBe(3);
    expect(heading(fixture.nativeElement)).toBe('Customer B');
    expect(component.messages().map((item) => item.body)).toEqual(['Hello from B']);
  });

  it('a reply answer of chat A, after switching to B, does not show A in B (and keeps what was typed in B)', () => {
    const fixture = render();
    send(gets[0].answer, A);
    send(pages[0].answer, page([message(20, 2)]));
    const component = fixture.componentInstance;
    component.draft.set('Your order ships today');
    component.send();

    openB();
    send(gets.find((request) => request.id === 3)!.answer, B);
    send(pages.find((request) => request.id === 3)!.answer, page([message(30, 3)]));
    component.draft.set('Draft for B');
    send(replies[0].answer, { data: { ...message(21, 2, 'Your order ships today'), sender_role: 'staff' as const }, conversation: A });
    fixture.detectChanges();

    expect(component.selected()?.id).toBe(3);
    expect(heading(fixture.nativeElement)).toBe('Customer B');
    expect(component.messages().map((item) => item.id)).toEqual([30]);
    expect(component.draft()).toBe('Draft for B');
  });

  it('older messages of chat A are not added to chat B', () => {
    const fixture = render();
    send(gets[0].answer, A);
    send(pages[0].answer, page([message(20, 2)], true));
    fixture.componentInstance.loadOlder();

    openB();
    send(gets.find((request) => request.id === 3)!.answer, B);
    send(pages.find((request) => request.id === 3 && !request.beforeId)!.answer, page([message(30, 3)]));
    send(pages.find((request) => request.beforeId === 20)!.answer, page([message(19, 2)]));

    expect(fixture.componentInstance.messages().map((item) => item.id)).toEqual([30]);
  });

  it('a late close answer of chat A does not change the header of chat B', () => {
    const fixture = render();
    send(gets[0].answer, A);
    send(pages[0].answer, page([]));
    fixture.componentInstance.close();

    openB();
    send(gets.find((request) => request.id === 3)!.answer, B);
    send(actions[0].answer, { ...A, status: 'closed' as const });
    fixture.detectChanges();

    expect(fixture.componentInstance.selected()?.id).toBe(3);
    expect(heading(fixture.nativeElement)).toBe('Customer B');
  });

  it('the reply box says whose chat it is, and is not offered before that chat has loaded', () => {
    const fixture = render();
    // Chat A is still loading: no reply box yet, so nothing can be sent to the wrong person
    expect(fixture.nativeElement.querySelector('form.reply textarea')).toBeNull();

    send(gets[0].answer, A);
    fixture.detectChanges();
    const box = fixture.nativeElement.querySelector('form.reply textarea') as HTMLTextAreaElement;
    expect(box.getAttribute('aria-label')).toContain('Reply to Customer A');
    expect(box.getAttribute('placeholder')).toContain('Reply to Customer A');
  });
});

describe('AdminChat: the refresh keeps "Load more" rows (ADM-2)', () => {
  it('refreshes page 1 and keeps the rows loaded with "Load more"', () => {
    const reconnected = new Subject<void>();
    const asked: number[] = [];
    const listPage = (data: AdminConversation[], current: number): AdminConversationPage =>
      ({ data, meta: { current_page: current, last_page: 2, per_page: 1, total: 2, unread_total: 0 } }) as AdminConversationPage;
    const newer = chat(5, 'Newer', '2026-12-12T09:00:00Z');
    const older = chat(4, 'Older', '2026-12-11T09:00:00Z');

    TestBed.configureTestingModule({
      imports: [AdminChat, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AuthService, useValue: { hasPermission: () => false, user: signal({ id: 1 }) } },
        { provide: ActivatedRoute, useValue: { queryParamMap: new BehaviorSubject(convertToParamMap({})) } },
        {
          provide: AdminChatService,
          useValue: {
            start: () => {},
            unreadTotal: signal(0),
            list: (_filters: unknown, pageNumber: number) => {
              asked.push(pageNumber);
              return of(pageNumber === 1 ? listPage([newer], 1) : listPage([older], 2));
            },
            messages$: new Subject(),
            conversations$: new Subject(),
          },
        },
        {
          provide: RealtimeService,
          useValue: { enabled: true, live: signal(true), connected$: reconnected, listen: () => {}, stopListening: () => {} },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminChat);
    fixture.detectChanges();

    fixture.componentInstance.loadMore();
    expect(fixture.componentInstance.conversations().map((row) => row.id)).toEqual([5, 4]);

    reconnected.next(); // the same refresh as the 8-second poll
    expect(asked.at(-1)).toBe(1);
    expect(fixture.componentInstance.conversations().map((row) => row.id)).toEqual([5, 4]);
  });
});
