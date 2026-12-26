import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { CompareStore } from '../services/compare-store.service';
import { RecentlyViewedStore } from '../services/recently-viewed-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { clearMemoryFallback, readStored, removeStored, writeStored } from './browser-storage';

const KEY = 'test-browser-storage';

// "Block all cookies": even touching window.localStorage throws, as in a real browser
function blockStorage(): void {
  const blocked = () => {
    throw new DOMException('Access is denied for this document.', 'SecurityError');
  };
  spyOnProperty(window, 'localStorage', 'get').and.callFake(blocked);
  spyOnProperty(window, 'sessionStorage', 'get').and.callFake(blocked);
}

describe('Browser storage helper', () => {
  const clean = () => {
    clearMemoryFallback();
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
  };
  beforeEach(clean);
  afterEach(clean);

  it('uses the real browser storage when it works', () => {
    writeStored(KEY, 'one');
    writeStored(KEY, 'two', 'session');

    expect(localStorage.getItem(KEY)).toBe('one');
    expect(sessionStorage.getItem(KEY)).toBe('two');
    expect(readStored(KEY)).toBe('one');
    expect(readStored(KEY, 'session')).toBe('two');

    removeStored(KEY);
    expect(localStorage.getItem(KEY)).toBeNull();
    expect(sessionStorage.getItem(KEY)).toBe('two'); // the other one is not touched
  });

  it('sees a change made by another tab', () => {
    writeStored(KEY, 'mine');
    localStorage.setItem(KEY, 'from another tab');
    expect(readStored(KEY)).toBe('from another tab');
  });

  it('keeps the values in memory when the storage is full, until they can be saved', () => {
    localStorage.setItem(KEY, 'old');
    const full = spyOn(Storage.prototype, 'setItem').and.throwError('QuotaExceededError');

    writeStored(KEY, 'new');
    expect(readStored(KEY)).toBe('new'); // never the old value

    full.and.callThrough();
    writeStored(KEY, 'newer');
    expect(localStorage.getItem(KEY)).toBe('newer');
    expect(readStored(KEY)).toBe('newer');
  });

  it('removes both the memory value and an older saved value', () => {
    localStorage.setItem(KEY, 'old');
    spyOn(Storage.prototype, 'setItem').and.throwError('QuotaExceededError');
    writeStored(KEY, 'new');

    removeStored(KEY);
    expect(readStored(KEY)).toBeNull();
  });
});

describe('WEB-08: the shop with browser storage blocked', () => {
  const api = environment.apiUrl;
  const product = (id: number) =>
    ({ id, name: `Product ${id}`, price: 10, sale_price: null, current_price: 10, stock_status: 'in_stock' }) as Product;

  // A new app start (memory is kept only while the page is open, so it is still there here)
  const start = () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  };
  const signIn = (token: string) => {
    const http = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthService).login({ email: 'a@example.com', password: 'x' }).subscribe();
    http.expectOne(`${api}/auth/login`).flush({ token });
    http
      .expectOne(`${api}/auth/me`)
      .flush({ user: { id: 1, name: 'A', email: 'a@example.com', language: 'en' }, roles: [], permissions: [] });
  };

  beforeEach(() => {
    clearMemoryFallback();
    blockStorage();
    start();
  });
  afterEach(() => clearMemoryFallback());

  it('starts signed out', () => {
    expect(TestBed.inject(AuthService).isLoggedIn()).toBeFalse();
  });

  it('keeps two different products in the visitor cart', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(product(1), 1).subscribe();
    cart.add(product(2), 1).subscribe();
    expect(cart.lines().map((line) => line.product.id)).toEqual([1, 2]);
  });

  it('keeps the visitor compare list and recently viewed products', () => {
    const compare = TestBed.inject(CompareStore);
    compare.add(1).subscribe();
    compare.add(2).subscribe();
    expect(compare.ids()).toEqual([1, 2]);

    const viewed = TestBed.inject(RecentlyViewedStore);
    viewed.record(product(1));
    viewed.record(product(2));
    viewed.load().subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne((r) => r.url.includes('/products'));
    expect(request.request.urlWithParams).toContain('2');
    expect(() => viewed.clear().subscribe()).not.toThrow();
  });

  it('remembers a heart tap until after sign-in', () => {
    const wishlist = TestBed.inject(WishlistStore);
    wishlist.rememberForAfterSignIn(5);
    wishlist.savePendingAfterSignIn().subscribe();
    TestBed.inject(HttpTestingController).expectOne(`${api}/wishlist/5`).flush({});
  });

  it('signs in, and never writes the token to the console', () => {
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((name) => spyOn(console, name));
    signIn('secret-test-token');

    expect(TestBed.inject(AuthService).getToken()).toBe('secret-test-token');
    const printed = JSON.stringify(spies.flatMap((spy) => spy.calls.allArgs()));
    expect(printed).not.toContain('secret-test-token');
  });

  it('signing out empties the memory: no token, no cart', () => {
    signIn('secret-test-token');
    writeStored('scott_guest_cart', '[1]');
    TestBed.inject(AuthService).logout().subscribe();
    TestBed.inject(HttpTestingController).expectOne(`${api}/auth/logout`).flush({});

    expect(readStored('scott_auth_token')).toBeNull();
    expect(readStored('scott_guest_cart')).toBeNull();
    start();
    expect(TestBed.inject(AuthService).isLoggedIn()).toBeFalse();
  });

  it('an expired session forgets the token in memory too', () => {
    signIn('secret-test-token');
    expect(TestBed.inject(AuthService).endRejectedSession('secret-test-token')).toBeTrue();
    expect(readStored('scott_auth_token')).toBeNull();
  });
});
