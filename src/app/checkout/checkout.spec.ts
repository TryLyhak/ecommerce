import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { Address, DeliveryQuote } from '../models/address.model';
import { AddressService } from '../services/address.service';
import { CartStore } from '../services/cart-store.service';
import { DeliveryService } from '../services/delivery.service';
import { OrderService } from '../services/order.service';
import { PaymentService } from '../services/payment.service';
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
