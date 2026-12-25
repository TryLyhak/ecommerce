import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { environment } from '../../environments/environment';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { authGuard } from '../guards/auth.guard';
import { guestGuard } from '../guards/guest.guard';
import { authInterceptor } from './auth.interceptor';
import Swal from 'sweetalert2';

const TOKEN_KEY = 'scott_auth_token';
const CART_URL = `${environment.apiUrl}/cart`;

@Component({ template: '' })
class EmptyPage {}

describe('authInterceptor', () => {
  let http: HttpClient;
  let api: HttpTestingController;
  let auth: AuthService;
  let router: Router;

  // Start the app with this token saved in the browser (as after a sign-in)
  function startWithToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([
          // Pages that need a sign-in, like the real routes
          { path: 'checkout', component: EmptyPage, canActivate: [authGuard] },
          { path: 'admin', canActivate: [() => true], children: [{ path: '**', component: EmptyPage }] },
          { path: 'login', component: EmptyPage, canActivate: [guestGuard] },
          // Public pages
          { path: '**', component: EmptyPage },
        ]),
      ],
    });
    http = TestBed.inject(HttpClient);
    api = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  }

  // The API answers 401 (the token is expired or deleted)
  function reject(request = api.expectOne(CART_URL)) {
    request.flush({ message: 'Unauthenticated.' }, { status: 401, statusText: 'Unauthorized' });
  }

  // The text of the toast in the corner (sweetalert2 downloads first, so wait a little)
  // Waits for a toast with this text (a toast from an earlier spec may still be closing)
  async function waitForToast(text: string): Promise<string | null> {
    let last: string | null = null;
    for (let i = 0; i < 60; i++) {
      last = document.querySelector('.swal2-toast .swal2-title')?.textContent ?? null;
      if (last === text) {
        return last;
      }
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    return last;
  }

  afterEach(() => {
    Swal.close();
    api.verify();
    localStorage.removeItem(TOKEN_KEY);
  });

  it('sends the token to our API', () => {
    startWithToken('token-a');
    http.get(CART_URL).subscribe();

    expect(api.expectOne(CART_URL).request.headers.get('Authorization')).toBe('Bearer token-a');
  });

  it('an old tab does not sign out the new session saved by another tab', () => {
    startWithToken('old-token');
    // Meanwhile the customer signed in again in another tab: the browser now holds a new token
    localStorage.setItem(TOKEN_KEY, 'new-token');

    http.get(CART_URL).subscribe({ error: () => {} });
    reject();

    expect(localStorage.getItem(TOKEN_KEY)).toBe('new-token');
  });

  it('forgets an answer for a token this tab no longer uses', () => {
    startWithToken('token-a');
    http.get(CART_URL).subscribe({ error: () => {} });
    const oldRequest = api.expectOne(CART_URL);

    // While that request was running, this tab signed in again
    (auth as unknown as { saveToken(token: string): void }).saveToken('token-b');

    reject(oldRequest);

    expect(auth.isLoggedIn()).toBeTrue();
    expect(localStorage.getItem(TOKEN_KEY)).toBe('token-b');
  });

  it('when the session expires on a page that needs a sign-in: signs out, resets the cart and opens the login page', async () => {
    startWithToken('token-a');
    await router.navigateByUrl('/checkout?step=2');
    const cart = TestBed.inject(CartStore);
    spyOn(cart, 'reset').and.callThrough();

    http.get(CART_URL).subscribe({ error: () => {} });
    reject();
    await new Promise((resolve) => setTimeout(resolve));

    expect(auth.isLoggedIn()).toBeFalse();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(cart.reset).toHaveBeenCalled();
    expect(router.url).toBe('/login?returnUrl=%2Fcheckout%3Fstep%3D2');
  });

  it('also in the admin area (its guard sits on the parent route)', async () => {
    startWithToken('token-a');
    await router.navigateByUrl('/admin/orders');

    http.get(CART_URL).subscribe({ error: () => {} });
    reject();
    await new Promise((resolve) => setTimeout(resolve));

    expect(router.url).toBe('/login?returnUrl=%2Fadmin%2Forders');
  });

  it('on a public page: signs out quietly, shows the visitor cart and a short message', async () => {
    startWithToken('token-a');
    await router.navigateByUrl('/cart');
    const cart = TestBed.inject(CartStore);
    spyOn(cart, 'reset').and.callThrough();

    http.get(CART_URL).subscribe({ error: () => {} });
    reject();

    const message = 'Your session expired. Please sign in again.';
    expect(await waitForToast(message)).toBe(message);
    expect(auth.isLoggedIn()).toBeFalse();
    expect(cart.reset).toHaveBeenCalled();
    expect(router.url).toBe('/cart');
  });

  it('while a page that needs a sign-in is opening: its guard sends the user to the login page', async () => {
    startWithToken('token-a');
    await router.navigateByUrl('/');

    // The 401 arrives while /checkout is opening (e.g. its code is still downloading)
    const opening = router.navigateByUrl('/checkout');
    http.get(CART_URL).subscribe({ error: () => {} });
    reject();
    await opening;
    await new Promise((resolve) => setTimeout(resolve));

    expect(router.url).toBe('/login?returnUrl=%2Fcheckout');
  });

  it('keeps the emailed reset-password link open when an old token was saved', async () => {
    startWithToken('expired-token');
    await router.navigateByUrl('/reset-password?token=abc&email=qa%40example.test');

    http.get(`${environment.apiUrl}/auth/me`).subscribe({ error: () => {} });
    reject(api.expectOne(`${environment.apiUrl}/auth/me`));
    await new Promise((resolve) => setTimeout(resolve));

    expect(auth.isLoggedIn()).toBeFalse();
    expect(router.url).toBe('/reset-password?token=abc&email=qa@example.test');
  });

  it('a failed sign-in (no token) changes nothing', async () => {
    localStorage.removeItem(TOKEN_KEY);
    startWithToken('x');
    auth.clearSession();
    await router.navigateByUrl('/login');

    http.post(`${environment.apiUrl}/auth/login`, {}).subscribe({ error: () => {} });
    api.expectOne(`${environment.apiUrl}/auth/login`).flush({ message: 'Wrong' }, { status: 401, statusText: 'Unauthorized' });
    await new Promise((resolve) => setTimeout(resolve));

    expect(router.url).toBe('/login');
  });
});
