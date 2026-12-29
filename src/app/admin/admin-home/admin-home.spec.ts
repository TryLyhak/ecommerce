import { TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeKm from '@angular/common/locales/km';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';
import adminKm from '../../../../public/i18n/admin/km.json';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Dashboard } from '../../models/admin-dashboard.model';
import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { AttentionCounts } from '../../models/admin-attention.model';
import { AdminAttentionService } from '../../services/admin-attention.service';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';
import { AdminHome } from './admin-home';

// Dates on the page are written in Khmer too (the app registers this in main.ts)
registerLocaleData(localeKm, 'km');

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
        { provide: AdminAttentionService, useValue: { counts: signal({}), refresh: () => {} } },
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

  // ---- "Needs attention" ----

  const STAFF = ['reports.view', 'orders.view', 'payments.view', 'reviews.moderate'];

  const setupAttention = (sent: AttentionCounts, permissions = STAFF, khmer = false) => {
    const counts = signal<AttentionCounts>(sent);
    const refresh = jasmine.createSpy('refresh');
    const get = jasmine.createSpy('get').and.callFake(() => of(dashboard));
    TestBed.configureTestingModule({
      imports: [AdminHome, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AdminDashboardService, useValue: { get } },
        { provide: AdminAttentionService, useValue: { counts, refresh } },
        { provide: LanguageService, useValue: { lang: signal(khmer ? 'km' : 'en') } },
        {
          provide: AuthService,
          useValue: {
            user: signal({ id: 1, name: 'Scott' }),
            permissions: signal(permissions),
            hasPermission: (name: string) => permissions.includes(name),
          },
        },
      ],
    });
    if (khmer) {
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation({ admin: adminKm }, 'km');
      transloco.setActiveLang('km');
    }
    const fixture = TestBed.createComponent(AdminHome);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    // Each card as [address, number, hint, does something wait?]
    const cards = () =>
      Array.from(page.querySelectorAll('.attention-card')).map((card) => [
        card.getAttribute('href'),
        card.querySelector('.stat-value')!.textContent!.trim(),
        card.querySelector('small')!.textContent!.trim(),
        card.classList.contains('has-work'),
      ]);
    return { fixture, page, counts, refresh, get, cards };
  };

  it('shows a card for each count, linked to the list where the work is', () => {
    const { page, cards } = setupAttention({ orders: 3, payments: 2, reviews: 5 });
    expect(page.querySelector('#attention-title')?.textContent).toBe('Needs attention');
    expect(cards()).toEqual([
      ['/admin/orders?attention=1', '3', 'New orders to confirm', true],
      ['/admin/payments', '2', 'Payments to check or refunds to send', true],
      ['/admin/reviews', '5', 'Reviews to approve or hide', true],
    ]);
  });

  it('shows only the counts the API sent (order staff: orders only)', () => {
    const { cards } = setupAttention({ orders: 4 }, ['orders.view', 'payments.view']);
    expect(cards().map(([link]) => link)).toEqual(['/admin/orders?attention=1']);
  });

  it('shows no card for a list this person may not open', () => {
    const { cards } = setupAttention({ orders: 4, reviews: 1 }, ['reviews.moderate']);
    expect(cards().map(([link]) => link)).toEqual(['/admin/reviews']);
  });

  it('works for staff who may not see the figures', () => {
    const { page, cards, get } = setupAttention({ reviews: 1 }, ['reviews.moderate']);
    expect(cards().length).toBe(1);
    expect(page.querySelector('.bars')).toBeNull();
    expect(get).not.toHaveBeenCalled();
  });

  it('a zero beside real work is quiet', () => {
    const { cards } = setupAttention({ orders: 1, payments: 0 });
    expect(cards()).toEqual([
      ['/admin/orders?attention=1', '1', 'New orders to confirm', true],
      ['/admin/payments', '0', 'Nothing waiting', false],
    ]);
  });

  it('only zeros: one short line and no cards', () => {
    const { page, cards } = setupAttention({ orders: 0, payments: 0, reviews: 0 });
    expect(cards()).toEqual([]);
    expect(page.querySelector('.attention')?.textContent).toContain('Nothing is waiting right now.');
  });

  it('no counts (loading, an error or no permission): no section, so never a wrong zero', () => {
    const { page } = setupAttention({});
    expect(page.querySelector('.attention')).toBeNull();
    expect(page.querySelector('.stat-grid')).withContext('the figures are still there').not.toBeNull();
  });

  it('follows new counts without a reload', () => {
    const { fixture, page, counts, cards } = setupAttention({ orders: 1 });
    counts.set({ orders: 2, reviews: 1 });
    fixture.detectChanges();
    expect(cards().map((card) => card[1])).toEqual(['2', '1']);
    counts.set({ orders: 0, reviews: 0 });
    fixture.detectChanges();
    expect(page.querySelector('.attention')?.textContent).toContain('Nothing is waiting right now.');
  });

  it('the Refresh button asks for the figures and the counts', () => {
    const { page, refresh, get } = setupAttention({ orders: 1 });
    expect(refresh).not.toHaveBeenCalled(); // opening the page: the service already asks by itself
    page.querySelector<HTMLButtonElement>('.refresh-button')!.click();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledTimes(2);
  });

  it('is in Khmer, and the cards fit a small phone (288px of room)', () => {
    const { fixture, page, cards } = setupAttention({ orders: 1, payments: 1234, reviews: 0 }, STAFF, true);
    expect(page.querySelector('#attention-title')?.textContent).toBe('ការងាររង់ចាំ');
    expect(cards()[0][2]).toBe('ការបញ្ជាទិញថ្មីត្រូវបញ្ជាក់');
    expect(page.textContent).toContain('កំពុងរង់ចាំ 1 (រួមទាំងការបញ្ជាទិញអនឡាញដែលមិនទាន់បង់ប្រាក់)');

    document.body.appendChild(page);
    page.style.width = '288px';
    fixture.detectChanges();
    const section = page.querySelector<HTMLElement>('.attention')!;
    expect(section.scrollWidth).toBeLessThanOrEqual(section.clientWidth);
    page.remove();
  });
});
