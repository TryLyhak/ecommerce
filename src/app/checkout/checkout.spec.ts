import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { Address, DeliveryQuote } from '../models/address.model';
import { CheckoutRequest } from '../models/order.model';
import { AddressService } from '../services/address.service';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { DeliveryService } from '../services/delivery.service';
import { OrderService } from '../services/order.service';
import { PaymentService } from '../services/payment.service';
import { CheckoutDraft } from '../services/checkout-draft.service';
import { Checkout } from './checkout';

const home: Address = {
  id: 8,
  label: 'Home',
  recipient_name: 'Test Customer',
  phone: '012 345 678',
  province: 'Phnom Penh',
  district: null,
  address_line: '12 Sample Street',
  is_default: true,
};

// The server's answer: every amount on the page comes from here
const quote: DeliveryQuote = {
  address_id: 8,
  province: 'Phnom Penh',
  subtotal: 20,
  discount: null,
  loyalty: { enabled: false, balance: 0, min_redeem: 100, max_points: 0, point_value: 0.01, points: 0, amount: 0 },
  delivery: {
    zone_id: 1,
    zone: 'Phnom Penh',
    zone_km: null,
    fee: 1.5,
    standard_fee: 1.5,
    free_delivery_min: 50,
    is_free: false,
    amount_to_free_delivery: 30,
  },
  total: 21.5,
};

describe('Checkout page', () => {
  let fixture: ComponentFixture<Checkout>;
  let page: HTMLElement;

  const render = (addresses: Address[], checkout: () => unknown = () => of({ data: { id: 1 } })) => {
    TestBed.configureTestingModule({
      imports: [Checkout, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CartStore,
          useValue: {
            refresh: () => of(undefined),
            hasIssues: () => false,
            loadError: () => false,
            lines: () => [{ id: 1, product: { name: 'Test item' }, quantity: 2, line_total: 20 }],
          },
        },
        { provide: AddressService, useValue: { list: () => of(addresses) } },
        { provide: DeliveryService, useValue: { getQuote: () => of(quote) } },
        { provide: PaymentService, useValue: { getMethods: () => of({ sandbox: false, mode: 'simulated', methods: ['cod'] }) } },
        { provide: OrderService, useValue: { newIdempotencyKey: () => 'test-key', checkout } },
      ],
    });
    fixture = TestBed.createComponent(Checkout);
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
  };

  const text = (selector: string) => page.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const currentStep = () => text('app-stepper [aria-current="step"]');

  it('shows four numbered parts and the server amounts, and is at the review once the fee is known', () => {
    render([home]);

    const titles = Array.from(page.querySelectorAll('.checkout-part h2')).map((h2) => h2.textContent?.replace(/\s+/g, ' ').trim());
    expect(titles).toEqual(['1 Delivery address', '2 Delivery', '3 Payment method', '4 Review your order']);
    expect(currentStep()).toContain('Review');

    expect(text('#part-delivery + div')).toContain('Delivery (Phnom Penh) $1.50');
    expect(text('#part-delivery + div')).toContain('Add $30.00 more for free delivery.');
    expect(text('.ui-summary-total dt')).toBe('Total');
    expect(text('.ui-summary-total dd')).toBe('$21.50');
    expect(text('.ui-sticky-bar')).toContain('$21.50');

    // The summary button and the phone bar button are the same action with the same state
    const buttons = [page.querySelector<HTMLButtonElement>('.place-button')!, page.querySelector<HTMLButtonElement>('.place-bar-button')!];
    expect(buttons.map((button) => button.disabled)).toEqual([false, false]);
  });

  it('starts at the address step when there is no saved address, and cannot place the order', () => {
    render([]);

    expect(currentStep()).toContain('Address');
    expect(text('#part-delivery + div')).toContain('Choose an address to see the delivery fee.');
    expect(page.querySelector<HTMLButtonElement>('.place-button')!.disabled).toBeTrue();
    expect(page.querySelector<HTMLButtonElement>('.place-bar-button')!.disabled).toBeTrue();
  });

  it('lists the reasons of a refused order, links each one to its part, and moves focus there', async () => {
    const refused = new HttpErrorResponse({
      status: 422,
      error: { errors: { address_id: ['This address cannot be used.'], cart: ['Only 1 of Test item in stock.'] } },
    });
    render([home], () => throwError(() => refused));

    page.querySelector<HTMLButtonElement>('.place-button')!.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));

    const summary = page.querySelector<HTMLElement>('.error-summary')!;
    const links = Array.from(summary.querySelectorAll('a'));
    expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
      ['This address cannot be used.', '#part-address'],
      ['Only 1 of Test item in stock.', '#part-review'],
    ]);
    expect(document.activeElement).toBe(summary);

    links[0].click();
    expect(document.activeElement).toBe(page.querySelector('#part-address'));
  });
});

// The quote answers arrive in any order: each request is answered by the test, one by one
describe('Checkout quote answers', () => {
  let fixture: ComponentFixture<Checkout>;
  let component: Checkout;
  let requests: { addressId: number; coupon: string | null; points: number | null; answer: Subject<DeliveryQuote> }[];
  let cartLoadError: boolean;
  let refreshes: number;

  const work: Address = { ...home, id: 9, label: 'Work', province: 'Kandal', is_default: false };
  const quoteFor = (addressId: number, extra: Partial<DeliveryQuote> = {}): DeliveryQuote => ({ ...quote, address_id: addressId, ...extra });
  const couponRefused = new HttpErrorResponse({ status: 422, error: { errors: { coupon_code: ['This coupon has expired.'] } } });
  const pointsRefused = new HttpErrorResponse({ status: 422, error: { errors: { redeem_points: ['Use at least 100 points.'] } } });

  const render = (addresses: Address[] = [home, work], listAddresses = () => of(addresses)) => {
    requests = [];
    refreshes = 0;
    TestBed.configureTestingModule({
      imports: [Checkout, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CartStore,
          useValue: {
            refresh: () => {
              refreshes++;
              return of(undefined);
            },
            hasIssues: () => false,
            loadError: () => cartLoadError,
            lines: () => [{ id: 1, product: { name: 'Test item' }, quantity: 2, line_total: 20 }],
          },
        },
        { provide: AddressService, useValue: { list: () => listAddresses() } },
        {
          provide: DeliveryService,
          useValue: {
            getQuote: (addressId: number, coupon: string | null, points: number | null) => {
              const answer = new Subject<DeliveryQuote>();
              requests.push({ addressId, coupon, points, answer });
              return answer;
            },
          },
        },
        { provide: PaymentService, useValue: { getMethods: () => of({ sandbox: false, mode: 'simulated', methods: ['cod'] }) } },
        { provide: OrderService, useValue: { newIdempotencyKey: () => 'test-key', checkout: () => of({ data: { id: 1 } }) } },
        // A signed-in customer (the checkout choices are kept per customer)
        { provide: AuthService, useValue: { isLoggedIn: signal(true), user: signal({ id: 1, language: 'en' }) } },
      ],
    });
    fixture = TestBed.createComponent(Checkout);
    fixture.detectChanges();
    component = fixture.componentInstance;
  };

  // Answer request number i with a quote, or with an error
  const answer = (i: number, value: DeliveryQuote | HttpErrorResponse) => {
    const request = requests[i].answer;
    if (value instanceof HttpErrorResponse) {
      request.error(value);
    } else {
      request.next(value);
      request.complete();
    }
    fixture.detectChanges();
  };

  beforeEach(() => (cartLoadError = false));

  it('BUG-2: a coupon answer for the old address never replaces the quote of the new address', () => {
    render();
    answer(0, quoteFor(8)); // the first quote, for Home

    component.couponInput.set('SAVE5');
    component.applyCoupon(); // request 1: Home + coupon (still on its way)
    component.selectAddress(9); // request 2: Work
    answer(2, quoteFor(9, { total: 30 }));
    answer(1, quoteFor(8, { total: 15 })); // the late answer for Home arrives last

    expect(component.quote()?.address_id).toBe(9);
    expect(component.quote()?.total).toBe(30);
  });

  it('BUG-2: the same for a points answer', () => {
    render();
    answer(0, quoteFor(8));

    component.pointsInput.set('100');
    component.applyPoints(); // request 1: Home + points
    component.selectAddress(9); // request 2: Work
    answer(2, quoteFor(9, { total: 30 }));
    answer(1, quoteFor(8, { total: 15 }));

    expect(component.quote()?.address_id).toBe(9);
  });

  it('BUG-3: a refused coupon while the quote was loading does not leave "Calculating..." forever', () => {
    render();
    // Request 0 (the first quote) is still loading when the customer applies a coupon
    component.couponInput.set('OLD');
    component.applyCoupon(); // request 1
    answer(1, couponRefused);
    answer(0, quoteFor(8)); // the first quote arrives late (an older request)

    // Either the page asked again without the coupon, or it shows a quote: never stuck
    for (let i = 2; i < requests.length; i++) {
      answer(i, quoteFor(8));
    }
    expect(component.quoteLoading()).toBeFalse();
    expect(component.quote()).not.toBeNull();
    expect(component.canPlaceOrder()).toBeTrue();
  });

  it('BUG-3: the same for refused points', () => {
    render();
    component.pointsInput.set('5');
    component.applyPoints(); // request 1
    answer(1, pointsRefused);
    answer(0, quoteFor(8));
    for (let i = 2; i < requests.length; i++) {
      answer(i, quoteFor(8));
    }

    expect(component.quoteLoading()).toBeFalse();
    expect(component.canPlaceOrder()).toBeTrue();
  });

  it('FLOW-2: "Add address" opens the address page with a way back to checkout', () => {
    render([]);
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href^="/account/addresses"]')!;
    expect(link.getAttribute('href')).toBe('/account/addresses?returnUrl=%2Fcheckout');
  });

  it('FLOW-2: the coupon, points and note survive a trip to the address page', () => {
    render();
    answer(0, quoteFor(8));
    component.couponInput.set('SAVE5');
    component.applyCoupon();
    answer(1, quoteFor(8, { discount: { code: 'SAVE5' } as DeliveryQuote['discount'] }));
    component.pointsInput.set('100');
    component.applyPoints();
    answer(2, quoteFor(8, { loyalty: { ...quote.loyalty, points: 100 } }));
    component.onNoteInput({ target: { value: 'Ring twice' } } as unknown as Event);

    // Leave for the address page, then come back (a new checkout page)
    fixture.destroy();
    fixture = TestBed.createComponent(Checkout);
    fixture.detectChanges();
    component = fixture.componentInstance;

    expect(component.appliedCoupon()).toBe('SAVE5');
    expect(component.appliedPoints()).toBe(100);
    expect(component.note()).toBe('Ring twice');
    // The server checks them again with the first quote
    expect(requests[requests.length - 1]).toEqual(jasmine.objectContaining({ coupon: 'SAVE5', points: 100 }));
  });

  it('FLOW-2: after the order is placed the choices are forgotten', () => {
    render();
    answer(0, quoteFor(8));
    component.onNoteInput({ target: { value: 'Ring twice' } } as unknown as Event);
    component.placeOrder();
    fixture.destroy();

    expect(TestBed.inject(CheckoutDraft).read()).toBeNull();
  });

  it('FLOW-4: a failed page load offers Try again, which loads again', () => {
    let calls = 0;
    render([home], () => {
      calls++;
      return calls === 1 ? throwError(() => new HttpErrorResponse({ status: 500 })) : of([home]);
    });
    const page = fixture.nativeElement as HTMLElement;

    const tryAgain = page.querySelector<HTMLButtonElement>('[role="alert"] button')!;
    expect(tryAgain?.textContent?.trim()).toBe('Try again');
    tryAgain.click();
    fixture.detectChanges();

    expect(calls).toBe(2);
    expect(page.querySelector('app-stepper')).not.toBeNull();
  });

  it('FLOW-4: says so when the cart could not be loaded, instead of using old lines', () => {
    cartLoadError = true;
    render();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain("We couldn't load your cart");
    expect(page.querySelector('app-stepper')).toBeNull();

    cartLoadError = false;
    page.querySelector<HTMLButtonElement>('[role="alert"] button')!.click();
    fixture.detectChanges();
    expect(refreshes).toBe(2);
  });

  // ---- WEB-16: "Try again" when the delivery fee could not be loaded ----
  const serverError = new HttpErrorResponse({ status: 500 });
  const element = () => fixture.nativeElement as HTMLElement;
  const retryButton = () => element().querySelector<HTMLButtonElement>('app-load-error button');
  const pressTryAgain = () => {
    retryButton()!.click();
    fixture.detectChanges();
  };
  // Keyboard focus only works while the page is in the document, and it moves a moment later
  const putInDocument = () => document.body.appendChild(element());
  const nextMoment = () => new Promise((resolve) => setTimeout(resolve, 20));

  it('WEB-16: a failed delivery fee offers one Try again, which keeps every choice', async () => {
    render();
    putInDocument();
    answer(0, quoteFor(8));
    component.selectAddress(9);
    component.appliedCoupon.set('SAVE5');
    component.appliedPoints.set(100);
    component.note.set('Ring twice');
    answer(1, serverError);

    expect(element().querySelectorAll('app-load-error').length).toBe(1);
    expect(component.canPlaceOrder()).toBeFalse();

    pressTryAgain();
    expect(requests[2]).toEqual(jasmine.objectContaining({ addressId: 9, coupon: 'SAVE5', points: 100 }));
    answer(2, quoteFor(9));
    await nextMoment();

    expect(retryButton()).toBeNull();
    expect(component.note()).toBe('Ring twice');
    expect(component.canPlaceOrder()).toBeTrue();
    expect(document.activeElement?.id).toBe('part-delivery');
  });

  it('WEB-16: when it fails again, the new button takes the focus; choosing an address does not', async () => {
    render();
    putInDocument();
    answer(0, serverError);
    pressTryAgain();
    answer(1, serverError);
    await nextMoment();
    expect(retryButton()).not.toBeNull();
    expect(document.activeElement).toBe(retryButton());

    const work = element().querySelectorAll<HTMLInputElement>('input[name="address"]')[1];
    work.focus();
    component.selectAddress(9);
    answer(2, serverError);
    await nextMoment();
    expect(document.activeElement).toBe(work);
  });

  it('WEB-16: a customer who moved on while it loads keeps the focus', async () => {
    render();
    putInDocument();
    answer(0, serverError);
    pressTryAgain();
    const note = element().querySelector<HTMLTextAreaElement>('#checkout-note')!;
    note.focus();
    answer(1, quoteFor(8));
    await nextMoment();
    expect(document.activeElement).toBe(note);
  });

  it('WEB-16: Try again also for no connection and too many requests', () => {
    for (const status of [0, 429, 503]) {
      TestBed.resetTestingModule();
      render();
      answer(0, new HttpErrorResponse({ status }));
      expect(retryButton()).withContext(`status ${status}`).not.toBeNull();
    }
  });

  it('WEB-16: only the message when trying again cannot help', () => {
    render();
    answer(0, new HttpErrorResponse({ status: 422, error: { message: 'We do not deliver there yet.' } }));
    expect(retryButton()).toBeNull();
    expect(element().querySelector('[aria-labelledby="part-delivery"]')?.textContent).toContain('We do not deliver there yet.');
  });

  it('WEB-16: a coupon that works after a failed fee also clears the old error', () => {
    render();
    answer(0, serverError);
    component.couponInput.set('SAVE5');
    component.applyCoupon();
    answer(1, quoteFor(8, { total: 15, discount: { code: 'SAVE5', amount: 5 } as DeliveryQuote['discount'] }));

    expect(component.canPlaceOrder()).toBeTrue();
    expect(element().querySelector('.ui-summary-total')?.textContent).toContain('15');
    expect(element().textContent).not.toContain('Something went wrong');
  });
});

// QA BUG-01: the customer must agree when the total is not the one the page showed.
// A small fake server: `serverTotal` is the real total; a checkout with another expected_total is refused.
describe('Checkout when the total changes', () => {
  let fixture: ComponentFixture<Checkout>;
  let component: Checkout;
  let page: HTMLElement;
  let serverTotal: number;
  let sent: CheckoutRequest[];
  let orders: number;
  let refuseWith: HttpErrorResponse | null; // another reason to refuse the next checkout
  let couponExpired: boolean;
  let quoteFails: boolean;

  const couponRefused = () => new HttpErrorResponse({ status: 422, error: { errors: { coupon_code: ['This coupon has expired.'] } } });

  const checkout = (request: CheckoutRequest) => {
    sent.push(request);
    const problem = refuseWith;
    refuseWith = null;
    if (problem) {
      return throwError(() => problem);
    }
    if (request.expected_total !== serverTotal) {
      const message = 'The total of your order has changed.';
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 422,
            error: {
              message,
              code: 'checkout_total_changed',
              errors: { expected_total: [message] },
              data: { expected_total: request.expected_total, total: serverTotal },
            },
          }),
      );
    }
    orders++;
    return of({ data: { id: 1 } });
  };

  const getQuote = (_address: number, coupon: string | null) => {
    if (quoteFails) {
      return throwError(() => new HttpErrorResponse({ status: 500 }));
    }
    return coupon && couponExpired ? throwError(couponRefused) : of({ ...quote, total: serverTotal });
  };

  beforeEach(() => {
    serverTotal = 21.5;
    sent = [];
    orders = 0;
    refuseWith = null;
    couponExpired = false;
    quoteFails = false;
    TestBed.configureTestingModule({
      imports: [Checkout, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CartStore,
          useValue: {
            refresh: () => of(undefined),
            hasIssues: () => false,
            loadError: () => false,
            lines: () => [{ id: 1, product: { name: 'Test item' }, quantity: 2, line_total: 20 }],
          },
        },
        { provide: AddressService, useValue: { list: () => of([home]) } },
        { provide: DeliveryService, useValue: { getQuote } },
        { provide: PaymentService, useValue: { getMethods: () => of({ sandbox: false, mode: 'simulated', methods: ['cod'] }) } },
        { provide: OrderService, useValue: { newIdempotencyKey: () => 'test-key', checkout } },
      ],
    });
    fixture = TestBed.createComponent(Checkout);
    fixture.detectChanges();
    component = fixture.componentInstance;
    spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page); // the keyboard focus only works inside the document
  });

  const placeButton = () => page.querySelector<HTMLButtonElement>('.place-button')!;
  const notice = () => page.querySelector<HTMLElement>('#total-change');
  const click = async (button: HTMLElement) => {
    button.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));
    fixture.detectChanges();
  };

  it('sends the total on the screen, and an unchanged total places the order at once', async () => {
    await click(placeButton());

    expect(sent.length).toBe(1);
    expect(sent[0].expected_total).toBe(21.5);
    expect(orders).toBe(1);
    expect(notice()).toBeNull();
  });

  for (const [direction, newTotal, shown] of [['higher', 31.5, '$31.50'], ['lower', 11.5, '$11.50']] as const) {
    it(`shows a ${direction} total and places no order until the customer agrees`, async () => {
      serverTotal = newTotal;
      await click(placeButton());

      expect(orders).toBe(0);
      expect(notice()!.textContent).toContain(`It was $21.50 and is now ${shown}.`);
      expect(document.activeElement).toBe(notice());
      expect(page.querySelector('.ui-summary-total dd')?.textContent).toBe(shown);
      expect(page.querySelector('.error-summary')).toBeNull(); // the reason is said once
      expect(placeButton().disabled).toBeTrue();
      expect(page.querySelector<HTMLButtonElement>('.place-bar-button')!.disabled).toBeTrue();

      // Calling it another way does not help either
      component.placeOrder();
      expect(sent.length).toBe(1);

      await click(notice()!.querySelector<HTMLButtonElement>('.agree-button')!);
      expect(notice()).toBeNull();
      expect(orders).toBe(0); // agreeing does not order yet
      expect(['place-button', 'place-bar-button'].some((name) => document.activeElement?.classList.contains(name))).toBeTrue();

      await click(placeButton());
      expect(sent[1].expected_total).toBe(newTotal);
      expect(sent[1].idempotency_key).toBe(sent[0].idempotency_key); // the same key: never two orders
      expect(orders).toBe(1);
    });
  }

  it('places no order when the customer does not agree and leaves', async () => {
    serverTotal = 31.5;
    await click(placeButton());

    expect(notice()!.querySelector('a')?.getAttribute('href')).toBe('/cart');
    fixture.destroy();
    expect(sent.length).toBe(1);
    expect(orders).toBe(0);
  });

  it('asks again when the total changes a second time', async () => {
    serverTotal = 31.5;
    await click(placeButton());
    await click(notice()!.querySelector<HTMLButtonElement>('.agree-button')!);
    serverTotal = 41.5;
    await click(placeButton());

    expect(notice()!.textContent).toContain('It was $31.50 and is now $41.50.');
    expect(orders).toBe(0);
  });

  it('asks too when a coupon that expired makes the total higher', async () => {
    component.appliedCoupon.set('SAVE5');
    couponExpired = true;
    refuseWith = couponRefused();
    serverTotal = 26.5;
    await click(placeButton());

    expect(page.querySelector('.error-summary')?.textContent).toContain('This coupon has expired.');
    expect(component.appliedCoupon()).toBeNull();
    expect(notice()!.textContent).toContain('It was $21.50 and is now $26.50.');
    expect(placeButton().disabled).toBeTrue();
  });

  it('still asks when the new total could only be loaded with Try again', async () => {
    serverTotal = 31.5;
    quoteFails = true;
    await click(placeButton());
    expect(placeButton().disabled).toBeTrue();

    quoteFails = false;
    component.retryQuote();
    fixture.detectChanges();
    expect(notice()).not.toBeNull();
    expect(placeButton().disabled).toBeTrue();
  });

  it('does not ask when another refusal leaves the total the same, also after a later address change', async () => {
    refuseWith = new HttpErrorResponse({ status: 422, error: { errors: { cart: ['Only 1 of Test item in stock.'] } } });
    await click(placeButton());
    expect(notice()).toBeNull();
    expect(placeButton().disabled).toBeFalse();

    serverTotal = 23; // the customer chooses another address with another fee
    component.selectAddress(8);
    fixture.detectChanges();
    expect(notice()).toBeNull();
    expect(placeButton().disabled).toBeFalse();
  });
});
