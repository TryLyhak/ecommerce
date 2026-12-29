import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';
import { AttentionCounts } from '../models/admin-attention.model';
import { AdminAttentionService } from './admin-attention.service';
import { AuthService } from './auth.service';
import { ChannelHandlers, RealtimeService } from './realtime.service';

const URL = `${environment.apiUrl}/admin/attention-counts`;
const ALL = ['orders.update_status', 'payments.verify', 'payments.refund', 'reviews.moderate'];

describe('AdminAttentionService', () => {
  let api: HttpTestingController;
  let attention: AdminAttentionService;
  let hidden: boolean;

  // The signed-in person (null = signed out)
  const person = signal<{ id: number; permissions: string[] } | null>(null);

  // The realtime service, without a real WebSocket
  const live = signal(true);
  let connected$: Subject<void>;
  let channels: Map<string, ChannelHandlers>;
  let listen: jasmine.Spy;

  // The admin area opens for somebody with these permissions
  function start(permissions = ALL): void {
    person.set({ id: 1, permissions });
    attention.open();
    TestBed.tick();
  }

  // Exactly one request is waiting: the server answers it
  const answer = (counts: AttentionCounts) => api.expectOne(URL).flush({ data: counts });
  const fail = (status = 500) => api.expectOne(URL).flush({ message: 'x' }, { status, statusText: 'x' });
  const noRequest = () => api.expectNone(URL);
  const signalArrives = () => channels.get('staff.attention')!['admin.counts']([]);

  function setLive(isLive: boolean): void {
    live.set(isLive);
    TestBed.tick();
    if (isLive) {
      connected$.next();
    }
  }

  function setHidden(isHidden: boolean): void {
    hidden = isHidden;
    document.dispatchEvent(new Event('visibilitychange'));
  }

  // Each test closes the admin area at the end: no timer or request may be left
  function finish(): void {
    attention.close();
    TestBed.tick();
    tick(10 * 60_000);
    api.verify();
  }

  beforeEach(() => {
    hidden = false;
    spyOnProperty(document, 'hidden').and.callFake(() => hidden);
    person.set(null);
    live.set(true);
    connected$ = new Subject<void>();
    channels = new Map();
    listen = jasmine
      .createSpy('listen')
      .and.callFake((name: string, handlers: ChannelHandlers) => channels.set(name, handlers));

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            isLoggedIn: computed(() => person() !== null),
            user: person,
            hasPermission: (name: string) => person()?.permissions.includes(name) ?? false,
          },
        },
        {
          provide: RealtimeService,
          useValue: { live, connected$, listen, stopListening: (name: string) => channels.delete(name) },
        },
      ],
    });
    api = TestBed.inject(HttpTestingController);
    attention = TestBed.inject(AdminAttentionService);
    TestBed.tick();
  });

  // ---- Loading and permissions ----

  it('shows nothing until the first answer, then exactly what the API sent', fakeAsync(() => {
    start();
    expect(attention.counts()).toEqual({});
    expect(attention.hasWork()).toBeFalse();

    answer({ orders: 3, payments: 0, reviews: 5 });
    expect(attention.counts()).toEqual({ orders: 3, payments: 0, reviews: 5 });
    expect(attention.hasWork()).toBeTrue();
    finish();
  }));

  it('only zeros means that nothing waits', fakeAsync(() => {
    start();
    answer({ orders: 0, payments: 0, reviews: 0 });
    expect(attention.hasWork()).toBeFalse();
    finish();
  }));

  it('staff without any of the permissions never ask and never join the channel', fakeAsync(() => {
    start(['products.view', 'orders.view', 'payments.view', 'reports.view']);
    noRequest();
    expect(listen).not.toHaveBeenCalled();
    finish();
  }));

  ALL.forEach((permission) =>
    it(`${permission} alone is enough to ask`, fakeAsync(() => {
      start([permission]);
      answer({ orders: 1 });
      expect(listen).toHaveBeenCalledTimes(1);
      finish();
    })),
  );

  it('a count the API no longer sends disappears', fakeAsync(() => {
    start();
    answer({ orders: 3, reviews: 5 });
    signalArrives();
    tick(500);
    answer({ orders: 3 });
    expect(attention.counts()).toEqual({ orders: 3 });
    finish();
  }));

  it('new permissions: the old numbers go at once and the server is asked again', fakeAsync(() => {
    start();
    answer({ orders: 3, reviews: 5 });

    person.set({ id: 1, permissions: ['reviews.moderate'] });
    TestBed.tick();
    expect(attention.counts()).toEqual({});
    answer({ reviews: 5 });
    expect(attention.counts()).toEqual({ reviews: 5 });

    // All permissions taken away: nothing left to show or to listen to
    person.set({ id: 1, permissions: ['products.view'] });
    TestBed.tick();
    expect(attention.counts()).toEqual({});
    expect(channels.size).toBe(0);
    noRequest();
    finish();
  }));

  // ---- The live signal ----

  it('a signal asks the server again and never counts by itself', fakeAsync(() => {
    start();
    answer({ orders: 3 });

    signalArrives();
    expect(attention.counts()).toEqual({ orders: 3 });
    tick(500);
    expect(attention.counts()).toEqual({ orders: 3 });
    answer({ orders: 2 }); // somebody handled one: the number goes down
    expect(attention.counts()).toEqual({ orders: 2 });
    finish();
  }));

  it('many signals together cost one request', fakeAsync(() => {
    start();
    answer({ orders: 1 });
    for (let i = 0; i < 10; i++) {
      signalArrives();
      tick(40);
    }
    tick(500);
    answer({ orders: 11 });
    tick(1000);
    noRequest();
    expect(attention.counts()).toEqual({ orders: 11 });
    finish();
  }));

  it('a signal while a request is on its way: that answer may be old, so it asks once more', fakeAsync(() => {
    start();
    signalArrives();
    tick(500);
    answer({ orders: 1 }); // still only one request at a time
    expect(attention.counts()).toEqual({ orders: 1 });
    tick(500);
    answer({ orders: 2 });
    expect(attention.counts()).toEqual({ orders: 2 });
    tick(1000);
    noRequest();
    finish();
  }));

  // ---- Polling and reconnecting ----

  it('while live it does not poll every 30 seconds, only asks every 5 minutes to be safe', fakeAsync(() => {
    start();
    answer({ orders: 1 });
    tick(299_000);
    noRequest();
    tick(1_000);
    answer({ orders: 2 });
    expect(attention.counts()).toEqual({ orders: 2 });
    finish();
  }));

  it('asks every 30 seconds while Reverb is down, and stops that when it is back', fakeAsync(() => {
    start();
    answer({ orders: 1 });

    setLive(false);
    tick(29_000);
    noRequest();
    tick(1_000);
    answer({ orders: 2 });
    tick(30_000);
    answer({ orders: 3 });

    // Back: one refresh for what was missed, then no fast polling
    setLive(true);
    tick(500);
    answer({ orders: 4 });
    expect(attention.counts()).toEqual({ orders: 4 });
    tick(60_000);
    noRequest();
    finish();
  }));

  it('reconnecting many times never changes the number by itself', fakeAsync(() => {
    start();
    answer({ orders: 2 });
    for (let i = 0; i < 3; i++) {
      setLive(false);
      setLive(true);
      tick(500);
      answer({ orders: 2 });
    }
    expect(attention.counts()).toEqual({ orders: 2 });
    expect(listen).toHaveBeenCalledTimes(1); // the realtime service joins again by itself
    finish();
  }));

  // ---- Hidden tab ----

  it('a hidden tab does not ask; it asks at once when it is visible again', fakeAsync(() => {
    start();
    answer({ orders: 1 });
    setLive(false);

    setHidden(true);
    signalArrives();
    tick(120_000);
    noRequest();

    setHidden(false);
    answer({ orders: 5 });
    expect(attention.counts()).toEqual({ orders: 5 });
    tick(30_000);
    answer({ orders: 5 }); // the polling goes on
    finish();
  }));

  // ---- Errors ----

  it('a short problem keeps the last numbers; after 3 failures they are hidden', fakeAsync(() => {
    start();
    answer({ orders: 3 });
    signalArrives();
    tick(500);
    fail();
    expect(attention.counts()).toEqual({ orders: 3 });

    tick(30_000); // it tries again soon, also while live
    fail(0);
    expect(attention.counts()).toEqual({ orders: 3 });
    tick(30_000);
    fail(429);
    expect(attention.counts()).toEqual({});
    expect(attention.hasWork()).toBeFalse();

    tick(30_000);
    answer({ orders: 4 });
    expect(attention.counts()).toEqual({ orders: 4 });
    finish();
  }));

  it('when the first request fails it shows no number and tries again', fakeAsync(() => {
    start();
    fail();
    expect(attention.counts()).toEqual({});
    tick(30_000);
    answer({ orders: 1 });
    expect(attention.counts()).toEqual({ orders: 1 });
    finish();
  }));

  it('403 (no longer allowed) hides the numbers at once', fakeAsync(() => {
    start();
    answer({ orders: 3 });
    signalArrives();
    tick(500);
    fail(403);
    expect(attention.counts()).toEqual({});
    finish();
  }));

  it('a request without an answer is given up, and the polling goes on', fakeAsync(() => {
    start();
    const stuck = api.expectOne(URL);
    tick(20_000);
    expect(stuck.cancelled).toBeTrue();
    tick(30_000);
    answer({ orders: 1 });
    finish();
  }));

  // ---- Signing out ----

  // Logout and an expired session look the same here: AuthService forgets the person
  it('signing out clears the numbers, leaves the channel and drops a late answer', fakeAsync(() => {
    start();
    answer({ orders: 3 });
    signalArrives();
    tick(500);
    const late = api.expectOne(URL);

    person.set(null);
    TestBed.tick();
    expect(attention.counts()).toEqual({});
    expect(late.cancelled).toBeTrue();
    expect(channels.size).toBe(0);
    tick(10 * 60_000);
    connected$.next();
    setHidden(false);
    tick(1000);
    noRequest();

    // The next person starts from nothing
    person.set({ id: 2, permissions: ['reviews.moderate'] });
    TestBed.tick();
    expect(attention.counts()).toEqual({});
    answer({ reviews: 1 });
    expect(attention.counts()).toEqual({ reviews: 1 });
    finish();
  }));

  it('leaving the admin area stops everything; coming back starts again', fakeAsync(() => {
    start();
    answer({ orders: 3 });
    attention.close();
    TestBed.tick();
    expect(channels.size).toBe(0);
    tick(10 * 60_000);
    noRequest();

    attention.open();
    TestBed.tick();
    answer({ orders: 1 });
    expect(attention.counts()).toEqual({ orders: 1 });
    finish();
  }));
});
