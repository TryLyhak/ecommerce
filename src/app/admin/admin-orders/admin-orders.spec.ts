import { HttpErrorResponse } from '@angular/common/http';
import { WritableSignal, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Subject, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AttentionCounts } from '../../models/admin-attention.model';
import { AdminOrder } from '../../models/admin-order.model';
import { AdminAttentionService } from '../../services/admin-attention.service';
import { AdminOrderService } from '../../services/admin-order.service';
import { LanguageService } from '../../services/language.service';
import { AdminOrders } from './admin-orders';

// Part 10: an admin list with the shared table, chips, filters and pagination
describe('AdminOrders list', () => {
  const order = (id: number, status: AdminOrder['status']) =>
    ({
      id,
      order_number: `SS-2026122${id}-ABCDEF`,
      status,
      payment_method: 'khqr',
      payment_status: 'paid',
      total: 50,
      items_count: 1,
      customer: { id: 1, name: 'Dara', email: 'dara@example.com' },
      created_at: '2026-12-22T10:00:00Z',
    }) as unknown as AdminOrder;

  const setup = () => {
    TestBed.configureTestingModule({
      imports: [AdminOrders, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AdminOrderService,
          useValue: {
            list: () => of({ data: [order(1, 'pending'), order(2, 'delivered')], meta: { current_page: 1, last_page: 3, total: 41 } }),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminOrders);
    fixture.detectChanges();
    return fixture;
  };

  it('has the new admin look and the shared list styles', () => {
    const fixture = setup();
    expect(fixture.nativeElement.classList).toContain('admin-new');
    expect(fixture.nativeElement.classList).toContain('admin-list');
  });

  it('shows the orders in the shared table inside its scrolling box', () => {
    const page = setup().nativeElement as HTMLElement;
    const table = page.querySelector('.table-box > table.ui-table')!;
    expect(table).not.toBeNull();
    expect(table.querySelector('th.num')?.textContent).toContain('Total');

    // The order number is a row link (it never wraps), the status a coloured chip
    const links = Array.from(table.querySelectorAll('a.row-link')).map((a) => a.textContent!.trim());
    expect(links).toEqual(['SS-20261221-ABCDEF', 'SS-20261222-ABCDEF']);
    const chips = Array.from(table.querySelectorAll('.ui-status'));
    expect(chips[0].classList).toContain('ui-status--warning');
    expect(chips[1].classList).toContain('ui-status--success');
  });

  it('uses the shared filters and pagination', () => {
    const page = setup().nativeElement as HTMLElement;
    expect(page.querySelector('app-admin-filters select')).not.toBeNull();
    expect(page.querySelector('app-pagination [aria-current="page"]')?.textContent?.trim()).toBe('1');
  });

  it('marks only the orders that the shop must confirm now as "New"', () => {
    const fixture = setup();
    const make = (id: number, change: Partial<AdminOrder>) => ({ ...order(id, 'pending'), ...change }) as AdminOrder;
    fixture.componentInstance.orders.set([
      make(1, { payment_method: 'cod', payment_status: 'pending' }), // cash: new
      make(2, { payment_status: 'paid' }), // paid online: new
      make(3, { payment_status: 'pending' }), // online, not paid yet: waits for the customer
      make(4, { payment_method: 'cod', payment_status: 'pending', status: 'confirmed' }), // already confirmed
      make(5, { status: 'cancelled' }),
    ]);
    fixture.detectChanges();

    const rows = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr'));
    expect(rows.map((row) => row.querySelector('.new-mark')?.textContent)).toEqual(['New', 'New', undefined, undefined, undefined]);
    expect(rows.map((row) => row.classList.contains('new-order'))).toEqual([true, true, false, false, false]);
  });

  // ---- The list follows the live menu numbers ----

  describe('updates by itself', () => {
    const answer = (orders: AdminOrder[], page = 1, last = 1) => ({ data: orders, meta: { current_page: page, last_page: last, total: orders.length } });
    let list: jasmine.Spy;
    let counts: WritableSignal<AttentionCounts>;
    let answers: Subject<unknown>[];

    const open = async (url: string, sent: AttentionCounts = { orders: 1 }) => {
      counts = signal(sent);
      answers = [];
      list = jasmine.createSpy('list').and.callFake(() => {
        answers.push(new Subject());
        return answers.at(-1);
      });
      TestBed.configureTestingModule({
        imports: [translocoTesting()],
        providers: [
          provideRouter([{ path: 'list', component: AdminOrders }]),
          { provide: AdminAttentionService, useValue: { counts } },
          { provide: LanguageService, useValue: { lang: signal('en') } },
          { provide: AdminOrderService, useValue: { list } },
        ],
      });
      const harness = await RouterTestingHarness.create();
      const orders = await harness.navigateByUrl(url, AdminOrders);
      const send = (value: unknown) => {
        answers.at(-1)!.next(value);
        answers.at(-1)!.complete();
        harness.detectChanges();
      };
      const newNumbers = (value: AttentionCounts) => {
        counts.set(value);
        harness.detectChanges();
      };
      const page = harness.routeNativeElement as HTMLElement;
      const numbers = () => Array.from(page.querySelectorAll('.row-link')).map((link) => link.textContent!.trim());
      return { harness, orders, page, send, newNumbers, numbers };
    };

    it('a new order appears without "Loading", with the same filters and page', async () => {
      const { page, send, newNumbers, numbers } = await open('/list?status=pending&page=2');
      send(answer([order(1, 'pending')], 2, 2));
      expect(list).toHaveBeenCalledTimes(1); // the first numbers do not load the list a second time
      const row = page.querySelector('tbody tr');

      newNumbers({ orders: 2 });
      expect(list).toHaveBeenCalledTimes(2);
      expect(list.calls.mostRecent().args[0]).toEqual(jasmine.objectContaining({ status: 'pending', page: 2 }));
      expect(numbers().length).withContext('the old list stays meanwhile').toBe(1);

      send(answer([order(2, 'pending'), order(1, 'pending')], 2, 2));
      expect(numbers()).toEqual(['SS-20261222-ABCDEF', 'SS-20261221-ABCDEF']);
      expect(page.querySelectorAll('tbody tr')[1]).withContext('the same row element, so the focus stays').toBe(row!);
    });

    it('numbers that arrive for the first time, or disappear, do not load again', async () => {
      const { send, newNumbers } = await open('/list', {});
      send(answer([order(1, 'pending')]));
      newNumbers({ orders: 1 });
      newNumbers({});
      expect(list).toHaveBeenCalledTimes(1);
      newNumbers({ orders: 2 });
      expect(list).toHaveBeenCalledTimes(2);
    });

    it('"Return requested" is a choice in the status menu, and the row says it', async () => {
      const { harness, page, send } = await open('/list?status=return_requested');
      expect(list.calls.mostRecent().args[0]).toEqual(jasmine.objectContaining({ status: '', return_request: 'requested' }));

      const asked = (id: number, status: string) => ({ ...order(id, 'delivered'), return_request: { status } }) as unknown as AdminOrder;
      send(answer([asked(1, 'requested'), asked(2, 'approved'), asked(3, 'refused'), order(4, 'delivered')]));
      harness.detectChanges();
      const rows = Array.from(page.querySelectorAll('tbody tr'));
      expect(rows.map((row) => row.textContent!.match(/Return (requested|approved|refused)/)?.[0])).toEqual(['Return requested', 'Return approved', undefined, undefined]);
      expect(rows.map((row) => row.classList.contains('new-order'))).toEqual([true, false, false, false]); // waits for the staff
      expect(page.querySelector<HTMLSelectElement>('app-admin-filters select')!.value).toBe('return_requested');
    });

    it('a quiet load that fails keeps the list and shows no error', async () => {
      const { harness, page, send, newNumbers, numbers } = await open('/list');
      send(answer([order(1, 'pending')]));
      newNumbers({ orders: 2 });
      answers.at(-1)!.error(new HttpErrorResponse({ status: 500 }));
      harness.detectChanges();
      expect(numbers().length).toBe(1);
      expect(page.querySelector('.state-text')).toBeNull();
    });

    it('new numbers while the list still loads: "Loading" ends, or the error shows', async () => {
      const { harness, orders, page, newNumbers } = await open('/list');
      newNumbers({ orders: 2 });
      answers.at(-1)!.error(new HttpErrorResponse({ status: 500 }));
      harness.detectChanges();
      expect(orders.loading()).toBeFalse();
      expect(page.querySelector('.state-text.error')).not.toBeNull();
    });

    it('goes to the last page when this page became empty', async () => {
      const { harness, send, newNumbers } = await open('/list?status=pending&page=3');
      send(answer([order(1, 'pending')], 3, 3));
      newNumbers({ orders: 0 });
      send(answer([], 3, 2));
      await harness.fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/list?status=pending&page=2');
    });
  });
});
