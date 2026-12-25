import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, of, throwError } from 'rxjs';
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
import { LoyaltyPage } from './loyalty/loyalty';
import { LoyaltyService } from './services/loyalty.service';
import { Wishlist } from './wishlist/wishlist';
import { WishlistStore } from './services/wishlist-store.service';
import { CartStore } from './services/cart-store.service';
import { Product } from './models/product.model';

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

@Component({ template: '<main><h1>Checkout</h1></main>' })
class CheckoutStub {}

// Batch 3b: every load error offers "Try again" (FLOW-4); the wishlist and the address page flows
describe('Account pages: Try again and return flows', () => {
  const serverError = () => throwError(() => new HttpErrorResponse({ status: 500 }));
  // The first call fails, the next ones work
  const failsOnce = <T>(value: T) => {
    let calls = 0;
    const fn = () => (++calls === 1 ? serverError() : of(value)) as Observable<T>;
    return Object.assign(fn, { calls: () => calls });
  };
  const tryAgainIn = (page: HTMLElement) =>
    Array.from(page.querySelectorAll<HTMLButtonElement>('[role="alert"] button')).filter(
      (button) => button.textContent?.trim() === 'Try again',
    );

  const setup = (component: unknown, providers: unknown[]) => {
    TestBed.configureTestingModule({
      imports: [component as never, translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), ...(providers as never[])],
    });
    const fixture = TestBed.createComponent(component as never);
    fixture.detectChanges();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  it('orders', () => {
    const list = failsOnce({ data: [], meta: { current_page: 1, last_page: 1, per_page: 10, total: 0 } });
    const { fixture, page } = setup(Orders, [{ provide: OrderService, useValue: { list } }]);

    const [button] = tryAgainIn(page);
    expect(button).toBeDefined();
    button.click();
    fixture.detectChanges();
    expect(list.calls()).toBe(2);
    expect(tryAgainIn(page).length).toBe(0);
  });

  it('addresses', () => {
    const list = failsOnce([] as never[]);
    const { fixture, page } = setup(Addresses, [
      { provide: AddressService, useValue: { list } },
      { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
    ]);

    const [button] = tryAgainIn(page);
    expect(button).toBeDefined();
    button.click();
    fixture.detectChanges();
    expect(list.calls()).toBe(2);
  });

  it('loyalty: the balance and the history each have Try again', () => {
    const info = { enabled: true, balance: 0, earn_rate: 1, point_value: 0.01, min_redeem: 100, max_redeem_percent: 50, expiry_months: null };
    const getInfo = failsOnce(info);
    const getTransactions = failsOnce({ data: [], meta: { current_page: 1, last_page: 1 } });
    const { fixture, page } = setup(LoyaltyPage, [{ provide: LoyaltyService, useValue: { getInfo, getTransactions } }]);

    const buttons = tryAgainIn(page);
    expect(buttons.length).toBe(2);
    buttons.forEach((button) => button.click());
    fixture.detectChanges();
    expect(getInfo.calls()).toBe(2);
    expect(getTransactions.calls()).toBe(2);
    expect(tryAgainIn(page).length).toBe(0);
  });

  describe('wishlist', () => {
    const shirt = { id: 3, name: 'Shirt', name_km: null, slug: 'shirt', has_variants: true, stock_status: 'in_stock', current_price: 12, price: 12, on_sale: false, main_image: null } as unknown as Product;
    const mug = { ...shirt, id: 4, name: 'Mug', slug: 'mug', has_variants: false } as Product;

    const render = (loadProducts: () => Observable<unknown>) => {
      const products = signal<Product[]>([]);
      return setup(Wishlist, [
        {
          provide: WishlistStore,
          useValue: {
            products,
            loadProducts: () => {
              const result = loadProducts();
              products.set([shirt, mug]);
              return result;
            },
            remove: () => of(null),
          },
        },
        { provide: CartStore, useValue: { add: () => of(null), errorMessage: () => '' } },
      ]);
    };

    it('FLOW-4: Try again', () => {
      const load = failsOnce({ data: [] });
      const { fixture, page } = render(load);

      const [button] = tryAgainIn(page);
      expect(button).toBeDefined();
      button.click();
      fixture.detectChanges();
      expect(load.calls()).toBe(2);
    });

    it('FLOW-3: a product with options links to its page ("Choose your options"), never "Move to cart"', () => {
      const { page } = render(() => of({ data: [] }));
      const rows = page.querySelectorAll('li.wishlist-item');

      const shirtAction = rows[0].querySelector('.item-actions a') as HTMLAnchorElement | null;
      expect(shirtAction?.getAttribute('href')).toBe('/product/shirt');
      expect(shirtAction?.textContent).toContain('Choose your options');
      expect(rows[0].textContent).not.toContain('Move to cart');
      expect(rows[1].textContent).toContain('Move to cart'); // a simple product still moves
    });
  });

  it('FLOW-2: after adding an address that was asked for by the checkout, go back to the checkout', async () => {
    const saved = { id: 12, label: 'Home', recipient_name: 'QA', phone: '012345678', province: 'Phnom Penh', district: null, address_line: '1 Street', is_default: true };
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([
          { path: 'account/addresses', component: Addresses },
          { path: 'checkout', component: CheckoutStub },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]), create: () => of(saved) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const harness = await RouterTestingHarness.create();
    const addresses = await harness.navigateByUrl('/account/addresses?returnUrl=%2Fcheckout', Addresses);
    addresses.openAdd();
    addresses.form.setValue({ label: 'Home', recipient_name: 'QA', phone: '012345678', province: 'Phnom Penh', district: '', address_line: '1 Street', is_default: true });
    addresses.save();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/checkout');
  });
});
