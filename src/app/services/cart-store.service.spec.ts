import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';
import { environment } from '../../environments/environment';
import { Cart } from '../models/cart.model';
import { Product, ProductVariant } from '../models/product.model';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from './auth.service';
import { CartStore } from './cart-store.service';

const GUEST_KEY = 'scott_guest_cart';

function product(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    name: 'Mug',
    name_km: null,
    slug: 'mug',
    description: null,
    description_km: null,
    brand: null,
    price: 10,
    sale_price: null,
    current_price: 10,
    on_sale: false,
    stock_status: 'in_stock',
    is_featured: false,
    main_image: null,
    ...overrides,
  };
}

function variant(overrides: Partial<ProductVariant> = {}): ProductVariant {
  return {
    id: 7,
    sku: 'TS-M',
    price: null,
    sale_price: null,
    current_price: 12.5,
    on_sale: false,
    stock_status: 'in_stock',
    options: [],
    ...overrides,
  };
}

const emptyServerCart: Cart = { items: [], items_count: 0, subtotal: 0, has_issues: false };

describe('CartStore', () => {
  let store: CartStore;
  let http: HttpTestingController;
  const isLoggedIn = signal(false);

  beforeEach(() => {
    localStorage.removeItem(GUEST_KEY);
    isLoggedIn.set(false);

    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { isLoggedIn } },
      ],
    });
    store = TestBed.inject(CartStore);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify(); // no unexpected API calls
    localStorage.removeItem(GUEST_KEY);
  });

  describe('guest cart (not signed in)', () => {
    it('keeps the cart in the browser and adds up the quantities of the same product', async () => {
      await firstValueFrom(store.add(product(), 2));
      await firstValueFrom(store.add(product(), 1));

      expect(store.lines().length).toBe(1);
      expect(store.itemsCount()).toBe(3);
      expect(store.subtotal()).toBe(30);
      expect(JSON.parse(localStorage.getItem(GUEST_KEY)!)[0].quantity).toBe(3);
    });

    it('works out the subtotal in cents (no 0.1 + 0.2 rounding errors)', async () => {
      await firstValueFrom(store.add(product({ id: 1, current_price: 0.1 }), 1));
      await firstValueFrom(store.add(product({ id: 2, current_price: 0.2 }), 1));

      expect(store.subtotal()).toBe(0.3);
    });

    it('keeps two variants of one product as two lines', async () => {
      const shirt = product({ id: 5, has_variants: true });

      await firstValueFrom(store.add(shirt, 1, variant({ id: 7 })));
      await firstValueFrom(store.add(shirt, 1, variant({ id: 8, sku: 'TS-L' })));

      expect(store.lines().length).toBe(2);
      expect(store.subtotal()).toBe(25);
    });

    it('needs a chosen variant for a product with options', async () => {
      await expectAsync(firstValueFrom(store.add(product({ has_variants: true }), 1))).toBeRejected();
      expect(store.lines().length).toBe(0);
    });

    it('refuses an out-of-stock product and more than 20 of one product', async () => {
      await expectAsync(firstValueFrom(store.add(product({ stock_status: 'out_of_stock' }), 1))).toBeRejected();

      await firstValueFrom(store.add(product(), 20));
      await expectAsync(firstValueFrom(store.add(product(), 1))).toBeRejected();
      expect(store.itemsCount()).toBe(20);
    });

    it('changes and removes lines', async () => {
      await firstValueFrom(store.add(product(), 1));
      const lineId = store.lines()[0].id;

      await firstValueFrom(store.setQuantity(lineId, 4));
      expect(store.itemsCount()).toBe(4);

      await firstValueFrom(store.remove(lineId));
      expect(store.lines().length).toBe(0);
    });

    it('starts empty when the saved data is damaged', async () => {
      localStorage.setItem(GUEST_KEY, '{not json');

      await firstValueFrom(store.refresh());

      expect(store.lines()).toEqual([]);
    });

    it('shows the flash price while the sale runs, and the normal price once it has ended', async () => {
      const flashSale = { id: 1, name: 'Weekend', ends_at: new Date(Date.now() + 60_000).toISOString() };
      const mug = product({ price: 10, sale_price: 9, current_price: 6, on_sale: true, flash_sale: flashSale });
      await firstValueFrom(store.add(mug, 1));

      expect(store.subtotal()).toBe(6);
      expect(store.lines()[0].flash_sale).toEqual(flashSale);

      // The same saved line, but the sale ended a minute ago
      const saved = JSON.parse(localStorage.getItem(GUEST_KEY)!);
      saved[0].product.flash_sale.ends_at = new Date(Date.now() - 60_000).toISOString();
      localStorage.setItem(GUEST_KEY, JSON.stringify(saved));
      await firstValueFrom(store.refresh());

      expect(store.subtotal()).toBe(9); // the normal sale price
      expect(store.lines()[0].flash_sale).toBeNull();
    });

    it('a variant goes back to its own price after its flash sale', async () => {
      const ended = { id: 1, name: 'Weekend', ends_at: new Date(Date.now() - 1000).toISOString() };
      const shirt = product({ id: 5, has_variants: true });

      await firstValueFrom(store.add(shirt, 1, variant({ id: 7, price: 15, current_price: 10, flash_sale: ended })));

      expect(store.subtotal()).toBe(15);
    });

    it('never calls the API', async () => {
      await firstValueFrom(store.add(product(), 1));
      await firstValueFrom(store.refresh());

      // The line is kept in the browser...
      expect(store.lines().length).toBe(1);
      expect(JSON.parse(localStorage.getItem(GUEST_KEY)!).length).toBe(1);
      // ...and not one request was sent (any URL, any method)
      expect(http.match(() => true)).toEqual([]);
    });
  });

  describe('merge after signing in', () => {
    it('sends the browser cart to the server, then forgets it', async () => {
      await firstValueFrom(store.add(product({ id: 1 }), 2));
      await firstValueFrom(store.add(product({ id: 5, has_variants: true }), 1, variant({ id: 7 })));
      isLoggedIn.set(true);

      const done = firstValueFrom(store.syncAfterSignIn());
      const request = http.expectOne(`${environment.apiUrl}/cart/merge`);

      expect(request.request.method).toBe('POST');
      // Only ids and quantities: the server decides the prices
      expect(request.request.body).toEqual({
        items: [
          { product_id: 1, quantity: 2 },
          { product_id: 5, variant_id: 7, quantity: 1 },
        ],
      });

      request.flush({
        data: { items: [], items_count: 3, subtotal: 34.5, has_issues: false },
        merged: 2,
        adjusted: [],
        skipped: [],
      });
      await done;

      expect(localStorage.getItem(GUEST_KEY)).toBeNull();
      expect(store.subtotal()).toBe(34.5); // the server's total, not the browser's
    });

    it('keeps the browser cart when the merge fails, so nothing is lost', async () => {
      await firstValueFrom(store.add(product(), 2));
      isLoggedIn.set(true);

      const done = firstValueFrom(store.syncAfterSignIn());
      http.expectOne(`${environment.apiUrl}/cart/merge`).flush({ message: 'Server Error' }, { status: 500, statusText: 'Error' });

      await expectAsync(done).toBeRejected();
      expect(JSON.parse(localStorage.getItem(GUEST_KEY)!).length).toBe(1);
    });

    it('with an empty browser cart, just loads the account cart', async () => {
      isLoggedIn.set(true);

      const done = firstValueFrom(store.syncAfterSignIn());
      http.expectOne(`${environment.apiUrl}/cart`).flush({ data: emptyServerCart });

      expect(await done).toBeNull();
      http.expectNone(`${environment.apiUrl}/cart/merge`);
    });
  });

  describe('buying an old order again (addMany)', () => {
    const items = [{ product_id: 1, variant_id: null, quantity: 2 }];

    it('sends ids and quantities, and shows the whole cart the server answers', async () => {
      isLoggedIn.set(true);
      const line = (id: number, quantity: number) => ({ id, quantity, unit_price: 5, line_total: 5 * quantity, issue: null });
      const done = firstValueFrom(store.addMany(items));
      const request = http.expectOne(`${environment.apiUrl}/cart/merge`);
      expect(request.request.body).toEqual({ items });
      // Line 1 was in the cart before; the server put the two together
      request.flush({ merged: 1, adjusted: [], skipped: [], data: { items: [line(1, 3), line(2, 1)], items_count: 4, subtotal: 20, has_issues: false } });
      expect((await done).merged).toBe(1);
      expect(store.lines().map((item) => item.quantity)).toEqual([3, 1]);
      expect(store.subtotal()).toBe(20);
    });

    it('keeps the cart on screen when it fails', async () => {
      isLoggedIn.set(true);
      store.subtotal.set(12);
      const done = firstValueFrom(store.addMany(items));
      http.expectOne(`${environment.apiUrl}/cart/merge`).flush(null, { status: 500, statusText: 'Error' });
      await expectAsync(done).toBeRejected();
      expect(store.subtotal()).toBe(12);
    });
  });

  describe('when the account cart cannot load', () => {
    const oneLineCart: Cart = {
      items: [
        {
          id: 31,
          quantity: 2,
          unit_price: 10,
          line_total: 20,
          issue: null,
          available_quantity: 8,
          product: product(),
        },
      ],
      items_count: 2,
      subtotal: 20,
      has_issues: false,
    };

    // Signed in, with one line on the screen
    async function signedInWithOneLine() {
      isLoggedIn.set(true);
      const first = firstValueFrom(store.refresh());
      http.expectOne(`${environment.apiUrl}/cart`).flush({ data: oneLineCart });
      await first;
      expect(store.lines().length).toBe(1);
    }

    it('keeps the lines on the screen when the server fails (not an expired session)', async () => {
      await signedInWithOneLine();

      const again = firstValueFrom(store.refresh());
      http.expectOne(`${environment.apiUrl}/cart`).flush({ message: 'Server Error' }, { status: 500, statusText: 'Error' });
      await again;

      expect(store.lines().length).toBe(1);
      expect(store.subtotal()).toBe(20);
      expect(store.loadError()).toBeTrue(); // the cart page shows "Try again"

      // Try again works: the error goes away
      const retry = firstValueFrom(store.refresh());
      http.expectOne(`${environment.apiUrl}/cart`).flush({ data: oneLineCart });
      await retry;
      expect(store.loadError()).toBeFalse();
    });

    it('keeps the lines when the server cannot be reached', async () => {
      await signedInWithOneLine();

      const again = firstValueFrom(store.refresh());
      http.expectOne(`${environment.apiUrl}/cart`).error(new ProgressEvent('error'), { status: 0 });
      await again;

      expect(store.lines().length).toBe(1);
      expect(store.loadError()).toBeTrue();

      // A later change that works brings fresh lines: the "out of date" note goes away
      const add = firstValueFrom(store.add(product(), 1));
      http.expectOne(`${environment.apiUrl}/cart/items`).flush({ data: oneLineCart });
      await add;
      expect(store.loadError()).toBeFalse();
    });

    it('shows the visitor cart only when the session has expired (401)', async () => {
      await signedInWithOneLine();
      localStorage.setItem(GUEST_KEY, JSON.stringify([{ product: product({ id: 9 }), variant: null, quantity: 1 }]));

      const again = firstValueFrom(store.refresh());
      http.expectOne(`${environment.apiUrl}/cart`).flush({ message: 'Unauthenticated.' }, { status: 401, statusText: 'Unauthorized' });
      await again;

      expect(store.lines().map((line) => line.id)).toEqual([9]);
      expect(store.loadError()).toBeFalse();
    });
  });

  describe('error messages', () => {
    it('never shows "Too Many Attempts." or the raw text of a server error', () => {
      const transloco = TestBed.inject(TranslocoService);

      const tooMany = new HttpErrorResponse({ status: 429, error: { message: 'Too Many Attempts.' } });
      expect(store.errorMessage(tooMany)).toBe(transloco.translate('common.errors.tooMany'));

      const serverError = new HttpErrorResponse({ status: 500, error: { message: 'SQLSTATE[HY000] secret detail' } });
      expect(store.errorMessage(serverError)).toBe(transloco.translate('common.errors.generic'));
    });

    it('the "at most 20" message comes from the translation file', async () => {
      const transloco = TestBed.inject(TranslocoService);
      const expected = transloco.translate('cart.maxPerItem', { max: 20 });

      await expectAsync(firstValueFrom(store.add(product(), 21))).toBeRejectedWithError(expected);

      await firstValueFrom(store.add(product(), 1));
      await expectAsync(firstValueFrom(store.setQuantity(1, 21))).toBeRejectedWithError(expected);
    });
  });
});
