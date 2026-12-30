import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { popupOpen } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { Order, OrderPayment } from '../models/order.model';
import { CartStore } from '../services/cart-store.service';
import { ClockService } from '../services/clock.service';
import { OrderDetail } from './order-detail';

describe('OrderDetail payment card', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;
  const url = `${environment.apiUrl}/orders/7`;

  // A pending online order with one payment (only the fields the page needs)
  // expiresIn: milliseconds until the payment time ends (negative = already over)
  const orderWith = (payment: Partial<OrderPayment>, paymentStatus = 'pending', expiresIn = 10 * 60_000): Order =>
    ({
      id: 7,
      order_number: 'ORD-7',
      status: 'pending',
      payment_method: 'aba',
      payment_status: paymentStatus,
      payment_expires_at: new Date(Date.now() + expiresIn).toISOString(),
      can_cancel: true,
      subtotal: 10,
      delivery_fee: 1.5,
      discount_total: 0,
      total: 11.5,
      shipping: {},
      customer_note: null,
      created_at: '2026-12-11T08:00:00Z',
      items: [],
      status_history: [],
      payments: [
        {
          method: 'aba',
          status: paymentStatus,
          amount: 11.5,
          paid_at: null,
          is_sandbox: true,
          merchant_reference: 'PAY-ABC',
          qr_payload: '000201010212',
          gateway: 'payway',
          deeplink: 'abamobilebank://ababank.com?type=payway&qrcode=000201',
          ...payment,
        },
      ],
    }) as unknown as Order;

  // Opens the page, then answers its request for the order
  const open = async (order: Order) => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/orders/7', OrderDetail);
    http.expectOne(url).flush({ data: order });
    harness.detectChanges();
    return harness.routeNativeElement as HTMLElement;
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'orders/:id', component: OrderDetail }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  it('links each item to its product page; a product the shop no longer shows is plain text', async () => {
    const item = { product_id: 1, product_sku: null, unit_price: 5, quantity: 1, line_total: 5 };
    const page = await open({
      ...orderWith({}, 'paid'),
      items: [
        { ...item, id: 1, product_name: 'Wooden Plane', product_slug: 'wooden-plane' },
        { ...item, id: 2, product_name: 'Old Mug', product_slug: null },
      ],
    });

    const rows = Array.from(page.querySelectorAll('.item-row'));
    expect(rows.map((row) => row.querySelector('a')?.getAttribute('href'))).toEqual(['/product/wooden-plane', undefined]);
    expect(rows.map((row) => row.querySelector('strong')!.textContent!.trim())).toEqual(['Wooden Plane', 'Old Mug']);
  });

  afterEach(() => http.verify());

  it('shows the ABA app link and the PayWay sandbox label, but no demo button', async () => {
    const page = await open(orderWith({}));

    const link = page.querySelector<HTMLAnchorElement>('a.pay-button')!;
    expect(link.getAttribute('href')).toBe('abamobilebank://ababank.com?type=payway&qrcode=000201');
    expect(page.querySelector('.sandbox-banner')?.textContent).toContain('PayWay');
    expect(page.querySelector('.simulate-button')).toBeNull();
  });

  it('never shows a link that is not an ABA app link', async () => {
    const page = await open(orderWith({ deeplink: 'javascript:alert(1)' }));

    expect(page.querySelector('a.pay-button')).toBeNull();
  });

  describe('"Buy again"', () => {
    const bought = (changes: object = {}) =>
      ({
        ...orderWith({ status: 'paid' }, 'paid'),
        status: 'delivered',
        can_cancel: false,
        items: [
          { id: 1, product_id: 10, variant_id: 4, product_name: 'Shirt', product_sku: null, unit_price: 5, quantity: 2, line_total: 10 },
          { id: 2, product_id: 11, product_name: 'Mug', product_sku: null, unit_price: 5, quantity: 1, line_total: 5 },
        ],
        ...changes,
      }) as unknown as Order;
    const button = (page: HTMLElement) =>
      [...page.querySelectorAll('button')].find((candidate) => candidate.textContent?.includes('Buy again'));
    const answer = (merged: number) => ({
      merged,
      adjusted: [],
      skipped: [],
      data: { items: [], items_count: 3, subtotal: 15, has_issues: false },
    });

    it('sends the products and quantities (never prices), then opens the cart', async () => {
      const page = await open(bought());
      const go = spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);
      button(page)!.click();
      button(page)!.click(); // a double click adds it only once
      const request = http.expectOne(`${environment.apiUrl}/cart/merge`);
      expect(request.request.body).toEqual({
        items: [
          { product_id: 10, variant_id: 4, quantity: 2 },
          { product_id: 11, variant_id: null, quantity: 1 },
        ],
      });
      request.flush(answer(2));
      expect(go).toHaveBeenCalledOnceWith('/cart');
    });

    it('stays on the order when nothing can be added any more', async () => {
      const page = await open(bought());
      const go = spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);
      button(page)!.click();
      http.expectOne(`${environment.apiUrl}/cart/merge`).flush(answer(0));
      expect(go).not.toHaveBeenCalled();
    });

    it('is not offered while the order is still on its way', async () => {
      expect(button(await open(bought({ status: 'shipped' })))).toBeUndefined();
    });

    for (const status of ['pending', 'confirmed', 'processing']) {
      it(`is not offered for an order that is ${status}`, async () => {
        expect(button(await open(bought({ status })))).toBeUndefined();
      });
    }
    for (const status of ['cancelled', 'returned']) {
      it(`is offered for an order that was ${status}`, async () => {
        expect(button(await open(bought({ status })))).toBeDefined();
      });
    }

    const merge = () => http.expectOne(`${environment.apiUrl}/cart/merge`);
    const message = async (part: 'title' | 'html-container') => {
      await popupOpen(`swal2-${part}`);
      return document.getElementById(`swal2-${part}`)!.textContent!.trim();
    };
    const spyOnGo = () => spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);

    it('everything added: says so, and the header shows the new count', async () => {
      const page = await open(bought());
      spyOnGo();
      button(page)!.click();
      const line = { id: 1, quantity: 5, unit_price: 6, line_total: 30, issue: null };
      merge().flush({ ...answer(2), data: { items: [line], items_count: 5, subtotal: 30, has_issues: false } });
      expect(await message('title')).toBe("Added to your cart, at today's prices");
      const cart = TestBed.inject(CartStore);
      expect([cart.itemsCount(), cart.subtotal()]).toEqual([5, 30]); // the server's cart, not the order's prices
    });

    it('a part is sold out and a part has less stock: opens the cart and says both', async () => {
      const page = await open(bought());
      const go = spyOnGo();
      button(page)!.click();
      merge().flush({
        ...answer(1),
        adjusted: [{ product_id: 10, variant_id: 4, requested: 2, added: 1 }],
        skipped: [{ product_id: 11, reason: 'out_of_stock' }],
      });
      expect(go).toHaveBeenCalledOnceWith('/cart');
      expect(await message('html-container')).toBe(
        '1 item could not be added (unavailable, out of stock or already at the maximum) · 1 item was reduced to the available stock',
      );
    });

    it('nothing can be added: explains why, and the button works again', async () => {
      const page = await open(bought());
      button(page)!.click();
      merge().flush({ ...answer(0), skipped: [{ product_id: 10, variant_id: 4, reason: 'unavailable' }, { product_id: 11, reason: 'out_of_stock' }] });
      expect(await message('title')).toContain('These products cannot be added now');
      harness.detectChanges();
      expect(button(page)!.disabled).toBeFalse();
    });

    // Staff deleted the option (XL): the order line keeps its words but has no variant_id any more
    const deletedOption = { id: 3, product_id: 12, variant_id: null, variant_options: [{ attribute: 'Size', value: 'XL' }],
      product_name: 'Cap', product_sku: null, unit_price: 5, quantity: 1, line_total: 5 };

    it('never buys a product without the option it was bought with', async () => {
      const page = await open(bought({ items: [deletedOption, ...bought().items!] }));
      const go = spyOnGo();
      button(page)!.click();
      const request = merge();
      expect(request.request.body.items.map((item: { product_id: number }) => item.product_id)).toEqual([10, 11]);
      request.flush(answer(2));
      expect(go).toHaveBeenCalledOnceWith('/cart');
      expect(await message('html-container')).toContain('1 item could not be added');
    });

    it('asks the server nothing when every option is gone', async () => {
      const page = await open(bought({ items: [deletedOption] }));
      const go = spyOnGo();
      button(page)!.click();
      http.expectNone(`${environment.apiUrl}/cart/merge`);
      expect(await message('title')).toContain('These products cannot be added now');
      expect(go).not.toHaveBeenCalled();
    });

    it('a server error: stays here with a message, and a second try works', async () => {
      const page = await open(bought());
      const go = spyOnGo();
      button(page)!.click();
      harness.detectChanges();
      expect(button(page)!.disabled).toBeTrue();
      expect(button(page)!.getAttribute('aria-busy')).toBe('true');
      merge().flush({ message: 'SQLSTATE secret' }, { status: 500, statusText: 'Server Error' });
      expect(await message('title')).toBe('Something went wrong. Please try again.');
      expect(go).not.toHaveBeenCalled();

      harness.detectChanges();
      expect(button(page)!.disabled).toBeFalse();
      button(page)!.click();
      merge().flush(answer(2));
      expect(go).toHaveBeenCalledOnceWith('/cart');
    });

    it('a customer who went on to another page is not pulled to the cart', async () => {
      const page = await open(bought());
      button(page)!.click();
      const request = merge();
      await harness.navigateByUrl('/orders/8');
      http.expectOne(`${environment.apiUrl}/orders/8`).flush({ data: bought({ id: 8 }) });
      const go = spyOnGo();
      request.flush(answer(2));
      expect(go).not.toHaveBeenCalled();
      expect(await message('title')).toBe("Added to your cart, at today's prices"); // but they do hear about it
    });
  });

  it('"check now" asks the server, then shows the paid order', async () => {
    const page = await open(orderWith({}));

    page.querySelector<HTMLButtonElement>('button.pay-button.secondary')!.click();
    const check = http.expectOne(`${url}/payment/check`);
    expect(check.request.method).toBe('POST');
    check.flush({ data: { payment_status: 'paid' } });
    http.expectOne(url).flush({ data: orderWith({ status: 'paid' }, 'paid') });
    harness.detectChanges();

    expect(page.querySelector('.pay-card')).toBeNull();
  });

  it('shows the demo button for the simulated bank only in development builds, never PayWay buttons', async () => {
    const page = await open(orderWith({ gateway: 'simulated', deeplink: null }));

    // The tests use environment.ts (production: true): there the demo button must not exist
    expect(page.querySelector('.simulate-button') !== null).toBe(!environment.production);
    expect(page.querySelector('.pay-button')).toBeNull();
  });

  // ---- KHQR (PayWay) ----

  // A real PayWay KHQR text: currency USD (840), amount 11.50, merchant name
  const khqrText = '000201010212' + '5303840' + '540511.50' + '5910Scott Shop' + '6304ABCD';

  it('shows a real PayWay KHQR in the KHQR card with a small "Pay with ABA Mobile" link', async () => {
    const page = await open(orderWith({ method: 'khqr', qr_payload: khqrText }));

    expect(page.querySelector('app-khqr-card .khqr-header')?.textContent?.trim()).toBe('KHQR');
    expect(page.querySelector('.khqr-merchant')?.textContent?.trim()).toBe('Scott Shop');
    expect(page.querySelector('.khqr-amount strong')?.textContent).toBe('11.50');
    expect(page.querySelector('.khqr-app-link')).not.toBeNull();
    // No big ABA button, but the shared parts are there
    expect(page.querySelector('a.pay-button')).toBeNull();
    expect(page.querySelector('button.pay-button.secondary')).not.toBeNull();
    expect(page.querySelector('.sandbox-banner')).not.toBeNull();
    expect(page.querySelector('.pay-timer')?.textContent).toMatch(/\d+:\d{2}/);
  });

  it('shows no ABA link on a KHQR card when PayWay sent no deeplink', async () => {
    const page = await open(orderWith({ method: 'khqr', qr_payload: khqrText, deeplink: null }));

    expect(page.querySelector('app-khqr-card')).not.toBeNull();
    expect(page.querySelector('.khqr-app-link')).toBeNull();
  });

  it('keeps the plain fake QR (no KHQR card) for the simulated bank', async () => {
    const page = await open(
      orderWith({ method: 'khqr', gateway: 'simulated', deeplink: null, qr_payload: 'SANDBOX-PAYMENT|KHQR|PAY-ABC|11.50 USD' }),
    );

    expect(page.querySelector('app-khqr-card')).toBeNull();
    expect(page.querySelector('.pay-amount')).not.toBeNull();
    expect(page.querySelector('button.pay-button')).toBeNull(); // no "check now": nobody to ask
  });

  it('shows a clear expired state: no QR, but "check now" stays', async () => {
    const page = await open(orderWith({ method: 'khqr', qr_payload: khqrText }, 'pending', -60_000));

    expect(page.querySelector('.pay-expired')).not.toBeNull();
    expect(page.querySelector('app-khqr-card')).toBeNull();
    expect(page.querySelector('.qr-image')).toBeNull();
    expect(page.querySelector('.pay-timer')).toBeNull();
    expect(page.querySelector('button.pay-button.secondary')).not.toBeNull();
  });

  it('BUG-4: counts down with the shop clock, so a phone clock that is 20 minutes fast still shows the QR', async () => {
    // The server's time is 20 minutes behind this "phone"; the payment has 10 minutes left
    const serverNow = Date.now() - 20 * 60_000;
    spyOn(TestBed.inject(ClockService), 'now').and.returnValue(serverNow);
    const order = orderWith({ method: 'khqr', qr_payload: khqrText });
    order.payment_expires_at = new Date(serverNow + 10 * 60_000).toISOString();

    const page = await open(order);

    expect(page.querySelector('.pay-expired')).toBeNull();
    expect(page.querySelector('app-khqr-card')).not.toBeNull();
    expect(page.querySelector('.pay-timer')?.textContent).toContain('10:00');
  });

  it('FLOW-4: a failed load offers Try again, which loads the order again', async () => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/orders/7', OrderDetail);
    http.expectOne(url).flush({ message: 'Server Error' }, { status: 500, statusText: 'Error' });
    harness.detectChanges();
    const page = harness.routeNativeElement as HTMLElement;

    const tryAgain = page.querySelector<HTMLButtonElement>('[role="alert"] button')!;
    expect(tryAgain?.textContent?.trim()).toBe('Try again');
    tryAgain.click();
    http.expectOne(url).flush({ data: orderWith({}) });
    harness.detectChanges();

    expect(page.querySelector('[role="alert"] button')).toBeNull();
    expect(page.textContent).toContain('ORD-7');
  });

  describe('polling', () => {
    beforeEach(() => jasmine.clock().install());
    afterEach(() => jasmine.clock().uninstall());

    it('asks the server every 4 seconds while the KHQR waits', async () => {
      await open(orderWith({ method: 'khqr', qr_payload: khqrText }));

      // Not before 4 seconds...
      jasmine.clock().tick(3_900);
      expect(http.match(`${url}/payment/check`)).toEqual([]);

      // ...then exactly one check, followed by one reload of the order
      jasmine.clock().tick(200);
      const checks = http.match(`${url}/payment/check`);
      expect(checks.length).toBe(1);
      expect(checks[0].request.method).toBe('POST');
      checks[0].flush({ data: { payment_status: 'pending' } });

      const reloads = http.match(url);
      expect(reloads.length).toBe(1);
      expect(reloads[0].request.method).toBe('GET');
      reloads[0].flush({ data: orderWith({ method: 'khqr', qr_payload: khqrText }) });
    });

    it('stops asking once the time is over', async () => {
      await open(orderWith({ method: 'khqr', qr_payload: khqrText }, 'pending', -60_000));

      jasmine.clock().tick(12_100);
      expect(http.match(`${url}/payment/check`)).toEqual([]);
      expect(http.match(url)).toEqual([]);
    });

    it('stops asking once the order is paid', async () => {
      await open(orderWith({ method: 'khqr', qr_payload: khqrText }, 'paid'));

      jasmine.clock().tick(12_100);
      expect(http.match(`${url}/payment/check`)).toEqual([]);
    });
  });

  it('a payment being checked by staff: no QR or timer, a "we are checking" card instead', async () => {
    const page = await open(orderWith({ under_review: true, qr_payload: null, deeplink: null }));

    expect(page.querySelector('.pay-card')).toBeNull();
    expect(page.querySelector('.review-card')?.textContent).toContain('We are checking your payment');
    expect(page.querySelector('.review-card')?.textContent).toContain('You do not need to pay again');
    expect(page.querySelector('.payment-history')?.textContent).toContain('Being checked');
  });

  it('shows payment received and the refund steps on the timeline and in the payment history', async () => {
    const order = orderWith(
      {
        id: 3,
        status: 'refund_pending',
        paid_at: '2026-12-11T08:05:00Z',
        refund: { status: 'approved', amount: 11.5, currency: 'USD', approved_at: '2026-12-11T09:00:00Z', refunded_at: null },
      },
      'refund_pending',
    );
    order.status = 'cancelled';
    order.status_history = [
      { from_status: null, to_status: 'pending', note_key: 'placed', note: null, created_at: '2026-12-11T08:00:00Z' },
      { from_status: 'pending', to_status: 'cancelled', note_key: null, note: null, created_at: '2026-12-11T09:00:00Z' },
    ];
    const page = await open(order);

    const steps = [...page.querySelectorAll('.timeline li')].map((li) => li.querySelector('strong')!.textContent!.trim());
    expect(steps).toEqual(['Pending', 'Payment received', 'Cancelled', 'Refund approved']);
    // The system note is translated, not shown as the server wrote it
    expect(page.querySelector('.timeline li .timeline-note')?.textContent?.trim()).toBe('Order placed');
    expect(page.querySelector('.timeline li.step-refund_approved')?.textContent).toContain('We will tell you when the money is returned');

    const history = page.querySelector('.payment-history')!.textContent!.replace(/\s+/g, ' ');
    expect(history).toContain('Refund pending');
    expect(history).toContain('Reference: PAY-ABC');
    expect(history).toContain('Refund of $11.50 approved');
    expect(page.querySelector('.pay-card')).toBeNull();
  });

  it('shows the order number, a status chip with words, and the server totals in the summary', async () => {
    const cod = { ...orderWith({}), payment_method: 'cod', payments: [], payment_expires_at: null } as unknown as Order;
    const page = await open(cod);

    expect(page.querySelector('h1')?.textContent).toContain('ORD-7');
    const chip = page.querySelector('.order-heading .ui-status')!;
    expect(chip.textContent?.trim()).toBe('Pending');
    expect(chip.classList).toContain('ui-status--warning');

    const rows = Array.from(page.querySelectorAll('.ui-summary dl > div')).map((row) =>
      [row.querySelector('dt'), row.querySelector('dd')].map((cell) => cell?.textContent?.trim()).join(' '),
    );
    expect(rows).toEqual(['Subtotal $10.00', 'Delivery $1.50', 'Total $11.50']);
    expect(page.querySelector('.pay-card')).toBeNull();
  });

  // Customers paste a map link as their address: it has no spaces, so it must be allowed to break
  describe('WEB-05: long text without spaces wraps on a phone', () => {
    const longText = 'https://maps.example.com/' + 'a'.repeat(120);
    const item = { id: 1, product_name: 'T-shirt', variant_options: null, unit_price: 10, quantity: 1, line_total: 10 };

    const cases: { name: string; change: object }[] = [
      { name: 'address', change: { shipping: { address_line: longText } } },
      { name: 'customer name', change: { shipping: { name: longText } } },
      { name: 'note', change: { customer_note: longText } },
      { name: 'product name', change: { items: [{ ...item, product_name: longText }] } },
    ];

    for (const { name, change } of cases) {
      it(name, async () => {
        const page = await open({ ...orderWith({}), payments: [], ...change } as unknown as Order);
        page.style.display = 'block';
        page.style.width = '360px'; // a phone
        // The test window is wide, so set the single column that phones get (see .ui-split in ui.css)
        page.querySelector<HTMLElement>('.ui-split')!.style.gridTemplateColumns = 'none';

        expect(page.textContent).toContain(longText);
        expect(page.scrollWidth).withContext('nothing sticks out on the right').toBeLessThanOrEqual(360);
      });
    }
  });
});
