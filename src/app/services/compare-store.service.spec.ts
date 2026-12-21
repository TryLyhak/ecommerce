import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { startTranslations } from '../../testing/popup-testing';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { CompareStore, GUEST_COMPARE_KEY } from './compare-store.service';

const url = `${environment.apiUrl}/compare`;
const saved = () => JSON.parse(localStorage.getItem(GUEST_COMPARE_KEY) ?? '[]');

describe('CompareStore', () => {
  let store: CompareStore;
  let http: HttpTestingController;
  const loggedIn = signal(false);
  const user = signal<{ id: number } | null>(null);

  const start = () => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: AuthService, useValue: { isLoggedIn: loggedIn, user } }],
    });
    startTranslations();
    store = TestBed.inject(CompareStore);
    http = TestBed.inject(HttpTestingController);
    TestBed.tick();
  };

  beforeEach(() => {
    localStorage.removeItem(GUEST_COMPARE_KEY);
    loggedIn.set(false);
    user.set(null);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(GUEST_COMPARE_KEY);
  });

  describe('as a guest', () => {
    beforeEach(start);

    it('keeps up to 4 products in the browser and refuses a 5th', () => {
      for (const id of [3, 8, 5, 9]) {
        store.toggle(id).subscribe();
      }
      store.add(8).subscribe(); // already there: harmless
      expect(saved()).toEqual([3, 8, 5, 9]);
      expect(store.full()).toBeTrue();

      let message = '';
      store.add(11).subscribe({ error: (err: Error) => (message = err.message) });
      expect(message).toBe('You can compare up to 4 products. Remove one first.');
      expect(saved()).toEqual([3, 8, 5, 9]);

      let added: boolean | undefined;
      store.toggle(8).subscribe((result) => (added = result)); // in the list: removed
      expect(added).toBeFalse();
      expect(store.ids()).toEqual([3, 5, 9]);
      http.expectNone(() => true); // nothing goes to the server
    });

    it('cleans an edited browser list and forgets products that are no longer for sale', () => {
      localStorage.setItem(GUEST_COMPARE_KEY, JSON.stringify([4, '4', -2, 'x', 7, 1.5, 9, 10, 11]));
      store.reload();
      expect(store.ids()).toEqual([4, 7, 9, 10]);

      store.forget([7, 10]);
      expect(saved()).toEqual([4, 9]);

      localStorage.setItem(GUEST_COMPARE_KEY, '{broken');
      store.reload();
      expect(store.ids()).toEqual([]);
    });
  });

  describe('signed in', () => {
    beforeEach(() => {
      loggedIn.set(true);
      user.set({ id: 1 });
      start();
      http.expectOne(url).flush({ data: [3] }); // loaded at start
    });

    it('adds and removes on the server and shows the server message for a 5th', () => {
      expect(store.ids()).toEqual([3]);

      store.toggle(8).subscribe();
      const add = http.expectOne(`${url}/8`);
      expect(add.request.method).toBe('POST');
      add.flush({ data: [3, 8] });
      expect(store.ids()).toEqual([3, 8]);

      let status = 0;
      store.add(9).subscribe({ error: (err) => (status = err.status) });
      http.expectOne(`${url}/9`).flush({ message: 'You can compare up to 4 products. Remove one first.' }, { status: 422, statusText: 'Unprocessable' });
      expect(status).toBe(422);

      store.toggle(3).subscribe();
      const remove = http.expectOne(`${url}/3`);
      expect(remove.request.method).toBe('DELETE');
      remove.flush({ data: [8] });
      expect(store.ids()).toEqual([8]);
      expect(localStorage.getItem(GUEST_COMPARE_KEY)).toBeNull();
    });

    it('loads again only when another person signs in or out', () => {
      user.set({ id: 1 }); // the same person saved their profile
      TestBed.tick();
      http.expectNone(url);

      user.set({ id: 2 });
      TestBed.tick();
      http.expectOne(url).flush({ data: [] });
      expect(store.ids()).toEqual([]);
    });
  });

  describe('after sign-in', () => {
    beforeEach(start);

    it('merges the browser list into the account, then forgets it here', () => {
      store.add(3).subscribe();
      store.add(8).subscribe();
      loggedIn.set(true);

      let notAdded = -1;
      store.mergeAfterSignIn().subscribe((count) => (notAdded = count));
      const request = http.expectOne(`${url}/merge`);
      expect(request.request.body).toEqual({ ids: [3, 8] });
      request.flush({ data: [1, 2, 3, 4], not_added: 1 });

      expect(notAdded).toBe(1);
      expect(store.ids()).toEqual([1, 2, 3, 4]);
      expect(localStorage.getItem(GUEST_COMPARE_KEY)).toBeNull();
    });

    it('keeps the browser list when the merge fails, without stopping the sign-in', () => {
      store.add(3).subscribe();
      loggedIn.set(true);

      let notAdded = -1;
      store.mergeAfterSignIn().subscribe((count) => (notAdded = count));
      http.expectOne(`${url}/merge`).flush(null, { status: 500, statusText: 'Error' });
      expect(notAdded).toBe(0);
      expect(saved()).toEqual([3]);
    });
  });
});
