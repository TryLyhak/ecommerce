import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import { Addresses } from './addresses/addresses';
import { AppNotification } from './models/notification.model';
import { Order } from './models/order.model';
import { NotificationsPage } from './notifications-page/notifications-page';
import { Orders } from './orders/orders';
import { AddressService } from './services/address.service';
import { DeliveryService } from './services/delivery.service';
import { NotificationService } from './services/notification.service';
import { OrderService } from './services/order.service';

// The account pages after the redesign (Part 7): the shared table, tabs and error summary
describe('Account pages', () => {
  const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  it('orders: a table whose cells name their column (cards on phones), with a worded status chip', async () => {
    const order = {
      id: 52,
      order_number: 'ORD-52',
      status: 'delivered',
      payment_status: 'paid',
      total: 22,
      created_at: '2026-12-01T10:00:00Z',
      items: [{ quantity: 2 }, { quantity: 1 }],
    } as unknown as Order;
    TestBed.configureTestingModule({
      imports: [Orders, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: OrderService,
          useValue: { list: () => of({ data: [order], meta: { current_page: 1, last_page: 1, per_page: 10, total: 1 } }) },
        },
      ],
    });
    const fixture = TestBed.createComponent(Orders);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const headers = Array.from(page.querySelectorAll('thead th')).map(text);
    expect(headers).toEqual(['Order', 'Date', 'Items', 'Payment', 'Status', 'Total']);
    const labels = Array.from(page.querySelectorAll('tbody td')).map((td) => td.getAttribute('data-label'));
    expect(labels).toEqual(headers);

    expect(text(page.querySelector('a.order-card'))).toBe('ORD-52');
    const chip = page.querySelector('tbody .ui-status')!;
    expect(text(chip)).toBe('Delivered');
    expect(chip.classList).toContain('ui-status--success');
    expect(text(page.querySelector('td.total'))).toBe('$22.00');
  });

  describe('notifications', () => {
    const note: AppNotification = {
      id: 'n1',
      key: 'order.placed',
      params: { order_id: 1, order_number: 'ORD-1', total: 10 },
      read: false,
      read_at: null,
      created_at: '2026-12-01T10:00:00Z',
    };
    let calls: boolean[];

    const render = (admin: boolean) => {
      calls = [];
      TestBed.configureTestingModule({
        imports: [NotificationsPage, translocoTesting()],
        providers: [
          provideRouter([]),
          provideHttpClient(),
          provideHttpClientTesting(),
        provideHttpClient(),
        provideHttpClientTesting(),
          { provide: ActivatedRoute, useValue: { snapshot: { data: admin ? { admin: true } : {} } } },
          {
            provide: NotificationService,
            useValue: {
              unreadCount: signal(1),
              list: (_page: number, unreadOnly: boolean) => {
                calls.push(unreadOnly);
                return of({ data: [note], meta: { current_page: 1, last_page: 1, unread_count: 1 } });
              },
            },
          },
        ],
      });
      const fixture = TestBed.createComponent(NotificationsPage);
      fixture.detectChanges();
      return fixture;
    };

    it('shop: All / Unread are tabs, and the Unread tab loads the unread list', () => {
      const fixture = render(false);
      const page = fixture.nativeElement as HTMLElement;
      const tabs = Array.from(page.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      expect(tabs.map(text)).toEqual(['All', 'Unread (1)']);
      expect(tabs[0].getAttribute('aria-selected')).toBe('true');
      expect(page.querySelector('[role="tabpanel"]')?.getAttribute('aria-labelledby')).toBe('notifications-tab-all');

      tabs[1].click();
      fixture.detectChanges();
      expect(calls).toEqual([false, true]);
      expect(page.querySelector('[role="tabpanel"]')?.id).toBe('notifications-panel-unread');
    });

    it('admin: the admin list look with the shared tabs, and no second <main>', () => {
      const page = render(true).nativeElement as HTMLElement;
      expect(page.querySelector('.notifications-admin.admin-list .page-heading h1')).not.toBeNull();
      expect(Array.from(page.querySelectorAll<HTMLButtonElement>('[role="tab"]')).map(text)).toEqual(['All', 'Unread (1)']);
      expect(page.querySelector('app-page-header')).toBeNull(); // no shop breadcrumbs in the admin
      expect(page.querySelector('main')).toBeNull(); // the admin layout already has the <main>
    });
  });

  it('address form: the error summary lists every wrong field and links to it', async () => {
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);

    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('.error-summary a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#address-label',
      '#address-recipient',
      '#address-phone',
      '#address-province',
      '#address-street',
    ]);
    // Every link points at a real field on the page
    expect(links.every((link) => !!page.querySelector(link.getAttribute('href')!))).toBeTrue();

    links[2].click();
    expect(document.activeElement?.id).toBe('address-phone');
    page.remove();
  });
});
