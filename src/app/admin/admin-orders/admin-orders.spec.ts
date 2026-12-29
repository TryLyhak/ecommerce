import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';
import adminKm from '../../../../public/i18n/admin/km.json';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AttentionCounts } from '../../models/admin-attention.model';
import { AdminOrder, AdminOrderFilters } from '../../models/admin-order.model';
import { AdminAttentionService } from '../../services/admin-attention.service';
import { AdminOrderService } from '../../services/admin-order.service';
import { AdminSharedStyles } from '../admin-shared-styles';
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
        { provide: AdminAttentionService, useValue: { counts: signal({}) } },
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
});

// The bar "3 orders are waiting for you" and the filter it opens (?attention=1)
describe('AdminOrders: orders that wait for the staff', () => {
  const setup = async (sent: AttentionCounts, url = '/list', khmer = false) => {
    const counts = signal<AttentionCounts>(sent);
    const list = jasmine
      .createSpy('list')
      .and.callFake((_: AdminOrderFilters) => of({ data: [], meta: { current_page: 1, last_page: 3, total: 41 } }));
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'list', component: AdminOrders }]),
        { provide: AdminAttentionService, useValue: { counts } },
        { provide: AdminOrderService, useValue: { list } },
      ],
    });
    if (khmer) {
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation({ admin: adminKm }, 'km');
      transloco.setActiveLang('km');
    }
    TestBed.createComponent(AdminSharedStyles); // the bar's look (the admin layout loads it in the app)
    const harness = await RouterTestingHarness.create();
    const orders = await harness.navigateByUrl(url, AdminOrders);
    const page = harness.routeNativeElement as HTMLElement;
    const bar = () => page.querySelector<HTMLElement>('.reminder');
    const button = () => page.querySelector<HTMLButtonElement>('.reminder-button')!;
    // Presses a button and waits for the new address and list
    const press = async (target: HTMLElement) => {
      target.click();
      await harness.fixture.whenStable();
      harness.detectChanges();
    };
    const address = () => TestBed.inject(Router).url;
    const asked = () => list.calls.mostRecent().args[0] as AdminOrderFilters;
    return { harness, orders, page, counts, list, bar, button, press, address, asked };
  };

  it('shows the bar only when orders wait', async () => {
    const { harness, counts, bar, asked } = await setup({ orders: 3 });
    expect(bar()!.textContent).toContain('3 orders are waiting for you.');
    expect(asked().attention).toBe('');

    counts.set({ orders: 1 }); // live, without a reload
    harness.detectChanges();
    expect(bar()!.textContent).toContain('1 order is waiting for you.');
    counts.set({ orders: 0 });
    harness.detectChanges();
    expect(bar()).toBeNull();
  });

  it('shows no bar without the permission (the API sends no orders count)', async () => {
    const { bar } = await setup({ reviews: 5 });
    expect(bar()).toBeNull();
  });

  it('"Show them" applies attention=1 and clears the other filters, so the list matches the number', async () => {
    const { page, bar, button, press, address, asked } = await setup(
      { orders: 3 },
      '/list?search=dara&status=shipped&payment_status=paid&payment_method=cod&sort=oldest&page=2',
    );
    await press(button());

    expect(address()).toBe('/list?sort=oldest&attention=1');
    expect(asked()).toEqual({ search: '', status: '', payment_status: '', payment_method: '', attention: '1', sort: 'oldest', page: 1 });
    expect(page.querySelector<HTMLInputElement>('.search-box input')?.value ?? '').toBe('');
    expect(bar()!.textContent).toContain('Showing only the orders that are waiting.');
    expect(button().textContent!.trim()).toBe('Show all orders');
  });

  it('"Show all orders" goes back to the normal list and keeps the other choices', async () => {
    const { bar, button, press, address, asked } = await setup({ orders: 3 }, '/list?attention=1&sort=oldest&payment_method=cod');
    await press(button());

    expect(address()).toBe('/list?sort=oldest&payment_method=cod');
    expect(asked().attention).toBe('');
    expect(asked().payment_method).toBe('cod');
    expect(bar()!.textContent).toContain('3 orders are waiting for you.');
  });

  it('the way back is there even when nothing waits any more', async () => {
    const { bar, button, press, address } = await setup({ orders: 0 }, '/list?attention=1');
    expect(button().textContent!.trim()).toBe('Show all orders');
    await press(button());
    expect(address()).toBe('/list');
    expect(bar()).toBeNull();
  });

  it('the filter works together with search, status, payment, sorting and pages', async () => {
    const { harness, orders, address, asked } = await setup({ orders: 60 }, '/list?attention=1');
    const choose = (value: string) => ({ target: { value } }) as unknown as Event;
    const settle = async () => {
      await harness.fixture.whenStable();
      harness.detectChanges();
    };

    orders.goToPage(3);
    await settle();
    expect(asked()).toEqual(jasmine.objectContaining({ attention: '1', page: 3 }));

    orders.setPaymentMethod(choose('cod'));
    await settle();
    expect(asked()).withContext('a new filter starts on page 1').toEqual(jasmine.objectContaining({ attention: '1', payment_method: 'cod', page: 1 }));

    orders.setStatus(choose('pending'));
    await settle();
    orders.setPaymentStatus(choose('pending'));
    await settle();
    orders.setSort(choose('total_desc'));
    await settle();
    orders.applySearch(' dara ');
    await settle();
    expect(asked()).toEqual({
      search: 'dara', status: 'pending', payment_status: 'pending', payment_method: 'cod', attention: '1', sort: 'total_desc', page: 1,
    });

    orders.clearFilters(document.createElement('input'));
    await settle();
    expect(address()).withContext('"Clear filters" clears this one too').toBe('/list');
  });

  it('counts as a filter for "Clear filters", and an unknown value is ignored', async () => {
    const { harness, orders, asked } = await setup({ orders: 3 }, '/list?attention=1');
    expect(orders.hasFilters()).toBeTrue();
    await harness.navigateByUrl('/list?attention=yes');
    expect(orders.hasFilters()).toBeFalse();
    expect(asked().attention).toBe('');
  });

  it('keeps the keyboard focus on the button in both directions', async () => {
    const { button, press } = await setup({ orders: 3 });
    const first = button();
    first.focus();
    await press(first);
    expect(button()).toBe(first);
    expect(document.activeElement).toBe(first);
    await press(first);
    expect(document.activeElement).toBe(first);
  });

  it('is in Khmer, and the bar fits a small phone (288px of room)', async () => {
    const { page, bar, button } = await setup({ orders: 120 }, '/list', true);
    expect(bar()!.textContent).toContain('ការបញ្ជាទិញ 120 កំពុងរង់ចាំអ្នក។');
    expect(button().textContent!.trim()).toBe('បង្ហាញ');

    page.style.width = '288px';
    page.style.display = 'block';
    expect(getComputedStyle(bar()!).display).withContext('the shared style is on').toBe('flex');
    expect(bar()!.scrollWidth).toBeLessThanOrEqual(bar()!.clientWidth);
    expect(button().getBoundingClientRect().right).toBeLessThanOrEqual(bar()!.getBoundingClientRect().right);
  });
});
