import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';
import { AuthService } from './auth.service';
import { GUEST_VIEWED_KEY, RecentlyViewedStore } from './recently-viewed-store.service';

const product = (id: number) => ({ id, name: `Product ${id}` }) as Product;
const url = `${environment.apiUrl}/recently-viewed`;
const savedIds = () => (JSON.parse(localStorage.getItem(GUEST_VIEWED_KEY) ?? '[]') as { id: number }[]).map((v) => v.id);

describe('RecentlyViewedStore', () => {
  let store: RecentlyViewedStore;
  let http: HttpTestingController;
  const loggedIn = signal(false);
  const user = signal<{ id: number; name?: string } | null>(null);

  beforeEach(() => {
    localStorage.removeItem(GUEST_VIEWED_KEY);
    loggedIn.set(false);
    user.set(null);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: AuthService, useValue: { isLoggedIn: loggedIn, user } }],
    });
    store = TestBed.inject(RecentlyViewedStore);
    http = TestBed.inject(HttpTestingController);
    TestBed.tick(); // runs the sign-in effect once
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(GUEST_VIEWED_KEY);
  });

  describe('as a guest', () => {
    it('keeps the list in the browser: newest first, one entry per product, at most 20', () => {
      for (let id = 1; id <= 22; id++) {
        store.record(product(id));
      }
      store.record(product(5)); // viewed again: moves to the top

      const ids = savedIds();
      expect(ids.length).toBe(20);
      expect(ids.slice(0, 3)).toEqual([5, 22, 21]);
      expect(ids.filter((id) => id === 5).length).toBe(1);
      expect(ids).not.toContain(1); // the oldest ones fell off
      http.expectNone(() => true); // nothing is sent to the server
    });

    it('asks the server for the products, shows 8 and forgets the ones that are gone', () => {
      for (let id = 12; id >= 1; id--) {
        store.record(product(id)); // 1 is the newest
      }

      let shown: Product[] = [];
      store.load().subscribe((products) => (shown = products));
      const request = http.expectOne((req) => req.url === `${environment.apiUrl}/products/lookup`);
      expect(request.request.params.get('ids')).toBe('1,2,3,4,5,6,7,8,9,10,11,12');
      request.flush({ data: [1, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(product), missing: [2, 12] });

      expect(shown.map((p) => p.id)).toEqual([1, 3, 4, 5, 6, 7, 8, 9]);
      expect(store.products()?.length).toBe(8);
      expect(savedIds()).toEqual([1, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    });

    it('ignores a broken or edited browser list', () => {
      localStorage.setItem(GUEST_VIEWED_KEY, 'not json');
      store.load().subscribe();
      expect(store.products()).toEqual([]);

      const now = new Date().toISOString();
      localStorage.setItem(
        GUEST_VIEWED_KEY,
        JSON.stringify([{ id: 'x' }, { id: -1, viewed_at: now }, { id: 4, viewed_at: now }, { id: 4, viewed_at: now }, { id: 2.5, viewed_at: now }, { id: 7, viewed_at: 'nope' }]),
      );
      store.load().subscribe();
      http.expectOne((req) => req.params.get('ids') === '4').flush({ data: [product(4)], missing: [] });
    });

    it('Clear empties the browser list', () => {
      store.record(product(1));
      store.clear().subscribe();
      expect(localStorage.getItem(GUEST_VIEWED_KEY)).toBeNull();
      expect(store.products()).toEqual([]);
    });
  });

  describe('after sign-in', () => {
    it('merges the browser list into the account, then forgets it here', () => {
      store.record(product(3));
      store.record(product(8));
      loggedIn.set(true);

      let done = false;
      store.mergeAfterSignIn().subscribe(() => (done = true));
      const request = http.expectOne(`${url}/merge`);
      expect(request.request.body.items.map((item: { product_id: number }) => item.product_id)).toEqual([8, 3]);
      expect(request.request.body.items[0].viewed_at).toEqual(jasmine.any(String));
      request.flush({ data: [] });

      expect(done).toBeTrue();
      expect(localStorage.getItem(GUEST_VIEWED_KEY)).toBeNull();
    });

    it('keeps the browser list when the merge fails, and does not stop the sign-in', () => {
      store.record(product(3));
      loggedIn.set(true);

      let done = false;
      store.mergeAfterSignIn().subscribe(() => (done = true));
      http.expectOne(`${url}/merge`).flush({ message: 'Server error' }, { status: 500, statusText: 'Error' });

      expect(done).toBeTrue();
      expect(savedIds()).toEqual([3]);
    });

    it('sends nothing when the browser list is empty', () => {
      loggedIn.set(true);
      let done = false;
      store.mergeAfterSignIn().subscribe(() => (done = true));
      expect(done).toBeTrue();
    });
  });

  describe('signed in', () => {
    beforeEach(() => loggedIn.set(true));

    it('records, loads and clears on the server, never in the browser', () => {
      store.record(product(9));
      expect(http.expectOne(`${url}/9`).request.method).toBe('POST');

      store.load().subscribe();
      http.expectOne(url).flush({ data: [product(9)] });
      expect(store.products()?.map((p) => p.id)).toEqual([9]);

      store.clear().subscribe();
      const request = http.expectOne(url);
      expect(request.request.method).toBe('DELETE');
      request.flush(null, { status: 204, statusText: 'No Content' });
      expect(store.products()).toEqual([]);
      expect(localStorage.getItem(GUEST_VIEWED_KEY)).toBeNull();
    });

    it('forgets the shown list on sign-out or when someone else signs in, but not on a profile save', () => {
      user.set({ id: 1 });
      TestBed.tick();
      store.load().subscribe();
      http.expectOne(url).flush({ data: [product(9)] });
      expect(store.products()?.length).toBe(1);

      // The same person saved their language: a new object, the same id
      user.set({ id: 1, name: 'Ann' });
      TestBed.tick();
      expect(store.products()?.length).toBe(1);

      user.set({ id: 2 });
      TestBed.tick();
      expect(store.products()).toBeNull();

      store.products.set([product(4)]);
      user.set(null); // signed out
      TestBed.tick();
      expect(store.products()).toBeNull();
    });

    it('keeps a list loaded before the profile arrived at start-up', () => {
      store.load().subscribe(); // the token is known, the profile is not yet
      http.expectOne(url).flush({ data: [product(9)] });
      user.set({ id: 1 });
      TestBed.tick();
      expect(store.products()?.length).toBe(1);
    });
  });
});
