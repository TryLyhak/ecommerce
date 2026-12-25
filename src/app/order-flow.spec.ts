import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { routes } from './app.routes';
import { Address, AppliedDiscount, DeliveryQuote } from './models/address.model';
import { AuthUser } from './models/auth.model';
import { Order, OrderResponse } from './models/order.model';
import { AddressService } from './services/address.service';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { DeliveryService } from './services/delivery.service';
import { OrderService } from './services/order.service';
import { PaymentService } from './services/payment.service';
import { CatalogService } from './services/catalog.service';
import { Checkout } from './checkout/checkout';
import { OrderDetail } from './order-detail/order-detail';
import { Orders } from './orders/orders';
import { ProductPage } from './product-page/product-page';
import { translocoTesting } from '../testing/transloco-testing';

describe('checkout order navigation', () => {
  // The coupon part of the quote (a test can set one before opening the checkout)
  let quoteDiscount: AppliedDiscount | null = null;

  const address: Address = {
    id: 8,
    label: 'Home',
    recipient_name: 'Test Customer',
    phone: '012 345 678',
    province: 'Phnom Penh',
    district: null,
    address_line: '12 Sample Street',
    is_default: true,
  };

  const order: Order = {
    id: 52,
    order_number: 'ORD-TEST-52',
    status: 'pending',
    payment_method: 'cod',
    payment_status: 'pending',
    payment_expires_at: null,
    can_cancel: true,
    subtotal: 20,
    delivery_fee: 2,
    discount_total: 0,
    total: 22,
    shipping: {
      name: address.recipient_name,
      phone: address.phone,
      province: address.province,
      district: address.district,
      address_line: address.address_line,
      zone: null,
    },
    customer_note: null,
    created_at: '2026-12-01T10:00:00Z',
    items: [
      {
        id: 1,
        product_id: 10,
        product_name: 'Test item',
        product_sku: null,
        unit_price: 20,
        quantity: 1,
        line_total: 20,
      },
    ],
    status_history: [],
    payments: [],
  };

  const checkoutResponse: OrderResponse = {
    message: 'Order placed',
    data: order,
  };

  const testUser: AuthUser = {
    id: 999,
    name: 'Test Customer',
    email: 'test@example.com',
    phone: null,
    avatar: null,
    language: 'en',
    is_active: true,
  };

  let router: Router;

  beforeEach(() => {
    const cart = {
      refresh: () => of(undefined),
      hasIssues: () => false,
      loadError: () => false,
      lines: () => [
        {
          id: 1,
          product: { name: 'Test item' },
          quantity: 1,
          line_total: 20,
        },
      ],
    };

    TestBed.configureTestingModule({
      imports: [translocoTesting()], // the pages show translated texts
      providers: [
        provideRouter(routes),
        {
          provide: AuthService,
          useValue: {
            isLoggedIn: () => true,
            user: signal(testUser),
            loadCurrentUser: () =>
              of({ user: testUser, roles: ['customer'], permissions: [] }),
          },
        },
        { provide: CartStore, useValue: cart },
        { provide: AddressService, useValue: { list: () => of([address]) } },
        {
          provide: DeliveryService,
          useValue: {
            // Typed, so the test fails to compile if the quote shape changes again
            getQuote: () =>
              of<DeliveryQuote>({
                address_id: address.id,
                province: address.province,
                subtotal: 20,
                discount: quoteDiscount,
                loyalty: {
                  enabled: true,
                  balance: 0,
                  min_redeem: 100,
                  max_points: 0,
                  point_value: 0.01,
                  points: 0,
                  amount: 0,
                },
                delivery: {
                  zone_id: 1,
                  zone: 'Central',
                  zone_km: null,
                  fee: 2,
                  standard_fee: 2,
                  free_delivery_min: null,
                  is_free: false,
                  amount_to_free_delivery: null,
                },
                total: 22,
              }),
          },
        },
        {
          provide: PaymentService,
          useValue: { getMethods: () => of({ sandbox: false, methods: ['cod'] }) },
        },
        {
          provide: CatalogService,
          useValue: {
            getCategories: () => of([]),
            getBrands: () => of([]),
            getProducts: () =>
              of({
                data: [],
                meta: { current_page: 1, last_page: 1, per_page: 12, total: 0 },
              }),
          },
        },
        {
          provide: OrderService,
          useValue: {
            newIdempotencyKey: () => 'route-test-key',
            checkout: () => of(checkoutResponse),
            get: () => of(order),
            list: () =>
              of({
                data: [order],
                meta: { current_page: 1, last_page: 1, per_page: 10, total: 1 },
              }),
          },
        },
      ],
    });

    router = TestBed.inject(Router);
  });

  it('routes from checkout to the new order and prevents the all-orders back-button loop', async () => {
    const harness = await RouterTestingHarness.create();
    const checkout = await harness.navigateByUrl('/checkout', Checkout);

    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('.place-button')?.hasAttribute('disabled')).toBeFalse();

    harness.routeNativeElement?.querySelector<HTMLButtonElement>('.place-button')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/orders/52?placed=1');
    expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(OrderDetail));
    expect(harness.routeNativeElement?.querySelector('.thanks-banner')?.textContent).toContain(
      'Your order has been placed',
    );

    harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.back-link')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/orders');
    expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(Orders));
    expect(harness.routeNativeElement?.querySelector('.order-card')?.textContent).toContain(
      order.order_number,
    );

    harness.routeNativeElement?.querySelector<HTMLButtonElement>('.back-button')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/product-page');
    expect(harness.routeDebugElement?.componentInstance).toEqual(
      jasmine.any(ProductPage),
    );
    expect(checkout).toBeTruthy();
  });

  it('prevents the same loop when opening an order from order history', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/orders', Orders);

    harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.order-card')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/orders/52');
    expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(OrderDetail));

    harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.back-link')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/orders');

    harness.routeNativeElement?.querySelector<HTMLButtonElement>('.back-button')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/product-page');
    expect(harness.routeDebugElement?.componentInstance).toEqual(
      jasmine.any(ProductPage),
    );
  });
  it('explains the cap of a percent coupon ("up to $5.00 off")', async () => {
    quoteDiscount = {
      code: 'QAPCT20',
      description: null,
      amount: 5,
      type: 'percent',
      value: 20,
      max_discount: 5,
      capped: true,
    };
    const harness = await RouterTestingHarness.create();
    const checkout = await harness.navigateByUrl('/checkout', Checkout);
    checkout.appliedCoupon.set('QAPCT20');
    harness.detectChanges();

    const cap = harness.routeNativeElement?.querySelector('.coupon-cap')?.textContent ?? '';
    expect(cap).toContain('20% off, up to $5.00 off');
    expect(cap).toContain('You get the biggest discount this coupon gives.');
    quoteDiscount = null;
  });

  it('links a coupon error to the coupon field and clears it again', async () => {
    const harness = await RouterTestingHarness.create();
    const checkout = await harness.navigateByUrl('/checkout', Checkout);
    harness.detectChanges();
    const field = harness.routeNativeElement!.querySelector<HTMLInputElement>('#coupon-code')!;
    expect(field.hasAttribute('aria-invalid')).toBeFalse();

    checkout.couponError.set('This coupon has expired.');
    harness.detectChanges();
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(field.getAttribute('aria-describedby')!)?.textContent?.trim()).toBe(
      'This coupon has expired.',
    );

    checkout.couponError.set('');
    harness.detectChanges();
    expect(field.hasAttribute('aria-invalid')).toBeFalse();
    expect(field.hasAttribute('aria-describedby')).toBeFalse();
  });
});
