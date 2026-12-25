import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import Swal from 'sweetalert2';
import { translocoTesting } from '../../testing/transloco-testing';
import en from '../../../public/i18n/en.json';
import { CartLine } from '../models/cart.model';
import { Product } from '../models/product.model';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { cart } from './cart';

// A product that left the shop (archived, or its category was switched off) stays in the cart
// as a clear "no longer available" line. It can only be removed; the other lines keep working.
describe('Cart with a product that is no longer available', () => {
  const line = (id: number, name: string, issue: CartLine['issue']): CartLine => ({
    id,
    quantity: 1,
    unit_price: 10,
    line_total: 10,
    issue,
    available_quantity: issue ? 0 : 5,
    product: { id, name, name_km: null, slug: name.toLowerCase(), main_image: null, brand: null } as unknown as Product,
    variant: null,
    flash_sale: null,
  });

  const removed: number[] = [];

  const render = () => {
    TestBed.configureTestingModule({
      imports: [cart, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: CartStore,
          useValue: {
            lines: signal([line(1, 'Shirt', 'unavailable'), line(2, 'Mug', null)]),
            loading: signal(false),
            itemsCount: signal(2),
            subtotal: signal(10),
            hasIssues: signal(true),
            loadError: signal(false),
            refresh: () => of(null),
            remove: (id: number) => {
              removed.push(id);
              return of(null);
            },
          },
        },
        { provide: AuthService, useValue: { isLoggedIn: () => true, user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(cart);
    fixture.detectChanges();
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.cart-item');
    return { fixture, hidden: items[0], other: items[1] };
  };

  afterEach(() => Swal.close());

  it('shows the message with a Remove button, and no link or quantity buttons', () => {
    const { hidden } = render();

    expect(hidden.textContent).toContain(en.cart.issueUnavailable);
    const removeButton = [...hidden.querySelectorAll('button')].find((button) => button.textContent?.trim() === en.cart.remove);
    expect(removeButton).toBeTruthy();
    expect(hidden.querySelector('a')).toBeNull(); // its product page is gone
    expect(hidden.querySelector('.quantity-control')).toBeNull();
  });

  it('keeps the other lines working as before', () => {
    const { other } = render();

    expect(other.querySelector('a')?.getAttribute('href')).toBe('/product/mug');
    expect(other.querySelector('.quantity-control')).not.toBeNull();
    expect(other.querySelector('.item-issue')).toBeNull();
  });

  it('removes the line after the usual confirmation', async () => {
    const { hidden } = render();
    removed.length = 0;

    [...hidden.querySelectorAll('button')].find((button) => button.textContent?.trim() === en.cart.remove)!.click();
    await new Promise((resolve) => setTimeout(resolve));
    (document.querySelector('.swal2-confirm') as HTMLButtonElement).click();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(removed).toEqual([1]);
  });
});

// The new layout around the same cart: the server's subtotal, and one Checkout button per screen size
describe('Cart summary and phone bar', () => {
  it('shows the subtotal the server sent, in the summary and in the phone bar', () => {
    TestBed.configureTestingModule({
      imports: [cart, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: CartStore,
          useValue: {
            lines: signal([
              {
                id: 2,
                quantity: 3,
                unit_price: 4,
                line_total: 12,
                issue: null,
                available_quantity: 5,
                product: { id: 2, name: 'Mug', name_km: null, slug: 'mug', main_image: null, brand: null },
                variant: null,
                flash_sale: null,
              },
            ]),
            loading: signal(false),
            itemsCount: signal(3),
            subtotal: signal(12),
            hasIssues: signal(false),
            loadError: signal(false),
            refresh: () => of(null),
          },
        },
        { provide: AuthService, useValue: { isLoggedIn: () => true, user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(cart);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const text = (selector: string) => page.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();

    expect(text('h1')).toBe('Shopping cart');
    expect(text('.page-head-subtitle')).toBe('3 items in your cart');
    const rows = Array.from(page.querySelectorAll('.ui-summary dl > div')).map((row) => [
      row.querySelector('dt')?.textContent?.trim(),
      row.querySelector('dd')?.textContent?.trim(),
    ]);
    expect(rows).toEqual([
      ['Subtotal', '$12.00'],
      ['Delivery', 'Calculated at checkout'],
    ]);
    expect(text('.ui-sticky-bar span')).toBe('Subtotal: $12.00');
    expect(text('.ui-sticky-bar button')).toBe('Checkout');
    expect(page.querySelectorAll('button.checkout-button, .ui-sticky-bar button').length).toBe(2);
  });
});

// The account cart could not be loaded (server error or no connection, not an expired session)
describe('Cart that could not be loaded', () => {
  const refreshed: number[] = [];

  const render = (lines: CartLine[]) => {
    TestBed.configureTestingModule({
      imports: [cart, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: CartStore,
          useValue: {
            lines: signal(lines),
            loading: signal(false),
            loadError: signal(true),
            itemsCount: signal(lines.length),
            subtotal: signal(10),
            hasIssues: signal(false),
            refresh: () => {
              refreshed.push(1);
              return of(null);
            },
          },
        },
        { provide: AuthService, useValue: { isLoggedIn: () => true, user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(cart);
    fixture.detectChanges();
    refreshed.length = 0; // the page itself loads the cart once when it opens
    return fixture.nativeElement as HTMLElement;
  };

  const mug = {
    id: 2,
    quantity: 1,
    unit_price: 10,
    line_total: 10,
    issue: null,
    available_quantity: 5,
    product: { id: 2, name: 'Mug', name_km: null, slug: 'mug', main_image: null, brand: null } as unknown as Product,
    variant: null,
    flash_sale: null,
  } as CartLine;

  it('never says the cart is empty, and offers Try again', () => {
    const page = render([]);

    expect(page.querySelector('h2')?.textContent?.trim()).toBe(en.cart.loadErrorTitle);
    expect(page.textContent).not.toContain(en.cart.emptyTitle);
    expect(page.querySelector('[role="alert"]')).not.toBeNull();

    const tryAgain = page.querySelector<HTMLButtonElement>('[role="alert"] button')!;
    expect(tryAgain.textContent?.trim()).toBe('Try again');
    tryAgain.click();
    expect(refreshed.length).toBe(1);
  });

  it('keeps the last lines on screen with a note and Try again', () => {
    const page = render([mug]);

    expect(page.querySelectorAll('.cart-item').length).toBe(1);
    expect(page.querySelector('.cart-load-error')?.textContent).toContain(en.cart.staleText);
    page.querySelector<HTMLButtonElement>('.cart-load-error button')!.click();
    expect(refreshed.length).toBe(1);
  });
});
