import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Dashboard } from '../../models/admin-dashboard.model';
import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { AuthService } from '../../services/auth.service';
import { AdminHome } from './admin-home';

// Part 9: the dashboard's 7-day chart and recent orders table
describe('AdminHome dashboard', () => {
  const dashboard: Dashboard = {
    sales: 120,
    revenue: 80,
    orders_total: 3,
    orders_pending: 1,
    customers_total: 5,
    products_active: 4,
    products_total: 6,
    low_stock_count: 0,
    low_stock_items: [],
    recent_orders: [
      { id: 7, order_number: 'SS-1', customer: 'Dara', status: 'delivered', payment_status: 'paid', total: 40, created_at: '2026-12-20T10:00:00Z' },
      { id: 8, order_number: 'SS-2', customer: 'Sok', status: 'pending', payment_status: 'pending', total: 80, created_at: '2026-12-21T10:00:00Z' },
    ],
    best_sellers: [],
    last_7_days: [
      { date: '2026-12-16', orders: 0, sales: 0 },
      { date: '2026-12-17', orders: 0, sales: 0 },
      { date: '2026-12-18', orders: 1, sales: 40 },
      { date: '2026-12-19', orders: 0, sales: 0 },
      { date: '2026-12-20', orders: 0, sales: 0 },
      { date: '2026-12-21', orders: 2, sales: 80 },
      { date: '2026-12-22', orders: 0, sales: 0 },
    ],
    generated_at: '2026-12-22T10:00:00Z',
  };

  const setup = () => {
    TestBed.configureTestingModule({
      imports: [AdminHome, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AdminDashboardService, useValue: { get: () => of(dashboard) } },
        {
          provide: AuthService,
          useValue: {
            user: signal({ id: 1, name: 'Scott' }),
            permissions: signal(['reports.view', 'orders.view']),
            hasPermission: () => true,
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminHome);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('draws bars only for days with sales (an empty day is just the baseline, not a grey block)', () => {
    const page = setup();
    const tracks = Array.from(page.querySelectorAll('.bar-track'));

    expect(tracks.length).toBe(7);
    expect(tracks.map((track) => track.querySelector('.bar') !== null)).toEqual([false, false, true, false, false, true, false]);
    // The tallest day fills the chart, the other one is half as tall
    expect((tracks[5].querySelector('.bar') as HTMLElement).style.height).toBe('100%');
    expect((tracks[2].querySelector('.bar') as HTMLElement).style.height).toBe('50%');
  });

  it('keeps every number for screen readers: the picture is hidden and a table has all 7 days', () => {
    const page = setup();

    expect(page.querySelector('.bars')?.getAttribute('aria-hidden')).toBe('true');
    const rows = page.querySelectorAll('table.visually-hidden tbody tr');
    expect(rows.length).toBe(7);
    expect(rows[0].querySelectorAll('td')[1].textContent?.trim()).toBe('0');
    expect(rows[5].querySelectorAll('td')[1].textContent?.trim()).toBe('2');
  });

  it('shows recent orders in a table with status chips in the shared colours', () => {
    const page = setup();
    const chips = Array.from(page.querySelectorAll('.ui-table .ui-status'));

    expect(chips.map((chip) => chip.className)).toEqual(['ui-status ui-status--success', 'ui-status ui-status--warning']);
    expect(page.querySelector('.ui-table a[href="/admin/orders/7"]')).not.toBeNull();
  });

  it('says that the pending number includes unpaid online orders', () => {
    expect(setup().textContent).toContain('1 pending, including unpaid online orders');
  });
});
