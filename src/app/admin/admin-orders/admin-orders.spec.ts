import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminOrder } from '../../models/admin-order.model';
import { AdminOrderService } from '../../services/admin-order.service';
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
});
