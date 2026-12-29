import { Location, ViewportScroller } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { ApplicationRef, Component, Type, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router, provideRouter, withInMemoryScrolling } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { routes, SHOP_SCROLLING } from './app.routes';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { AuthService } from './services/auth.service';
import { safeReturnUrl } from './utils/safe-return-url';
import { Account } from './account/account';
import { Addresses } from './addresses/addresses';
import { cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { Compare } from './compare/compare';
import { Contact } from './contact/contact';
import { ForgotPassword } from './forgot-password/forgot-password';
import { Home } from './home/home';
import { Help } from './help/help';
import { Login } from './login/login';
import { LoyaltyPage } from './loyalty/loyalty';
import { NotFound } from './not-found/not-found';
import { NotificationsPage } from './notifications-page/notifications-page';
import { OrderDetail } from './order-detail/order-detail';
import { Orders } from './orders/orders';
import { ProductDetail } from './product-detail/product-detail';
import { ProductPage } from './product-page/product-page';
import { Register } from './register/register';
import { ResetPassword } from './reset-password/reset-password';
import { Wishlist } from './wishlist/wishlist';

// Every shop address: the address to open, the route path, its page, tab title and guard.
// Many pages now download only when first opened (loadComponent); these tests prove that
// every address still opens the same page, with the same title and the same protection.
type Guard = 'auth' | 'guest' | 'none';
const SHOP: [url: string, path: string, page: Type<unknown>, title: string, guard: Guard][] = [
  ['/', '', Home, 'titles.home', 'none'],
  ['/cart', 'cart', cart, 'titles.cart', 'none'],
  ['/faq', 'faq', Help, 'help.faq.title', 'none'],
  ['/returns', 'returns', Help, 'help.returns.title', 'none'],
  ['/privacy', 'privacy', Help, 'help.privacy.title', 'none'],
  ['/contact', 'contact', Contact, 'titles.contact', 'none'],
  ['/product-page', 'product-page', ProductPage, 'titles.products', 'none'],
  ['/product/oxford-shirt', 'product/:slug', ProductDetail, 'titles.product', 'none'],
  ['/compare', 'compare', Compare, 'titles.compare', 'none'],
  ['/reset-password', 'reset-password', ResetPassword, 'titles.resetPassword', 'none'],
  ['/login', 'login', Login, 'titles.login', 'guest'],
  ['/register', 'register', Register, 'titles.register', 'guest'],
  ['/forgot-password', 'forgot-password', ForgotPassword, 'titles.forgotPassword', 'guest'],
  ['/account', 'account', Account, 'titles.account', 'auth'],
  ['/account/addresses', 'account/addresses', Addresses, 'titles.addresses', 'auth'],
  ['/account/loyalty', 'account/loyalty', LoyaltyPage, 'titles.loyalty', 'auth'],
  ['/account/notifications', 'account/notifications', NotificationsPage, 'titles.notifications', 'auth'],
  ['/checkout', 'checkout', Checkout, 'titles.checkout', 'auth'],
  ['/orders', 'orders', Orders, 'titles.orders', 'auth'],
  ['/orders/12', 'orders/:id', OrderDetail, 'titles.order', 'auth'],
  ['/wishlist', 'wishlist', Wishlist, 'titles.wishlist', 'auth'],
  ['/no-such-page', '**', NotFound, 'titles.notFound', 'none'],
];

// No <router-outlet>: the router does all its work (guards, lazy downloads, scrolling),
// but no page is drawn, so the pages' services are not needed here
@Component({ selector: 'routes-test-root', template: '' })
class TestRoot {}

describe('shop routes', () => {
  const isLoggedIn = signal(false);
  let position: [number, number];
  let scroller: jasmine.SpyObj<ViewportScroller>;

  beforeEach(() => {
    isLoggedIn.set(false);
    position = [0, 0];
    scroller = jasmine.createSpyObj<ViewportScroller>('ViewportScroller', [
      'getScrollPosition',
      'scrollToPosition',
      'scrollToAnchor',
      'setOffset',
      'setHistoryScrollRestoration',
    ]);
    scroller.getScrollPosition.and.callFake(() => position);

    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withInMemoryScrolling(SHOP_SCROLLING)),
        provideLocationMocks(),
        { provide: ViewportScroller, useValue: scroller },
        { provide: AuthService, useValue: { isLoggedIn } },
      ],
    });
    // Start the app the way main.ts does, so the router's scroll restoration switches on too
    document.body.appendChild(document.createElement('routes-test-root'));
    TestBed.inject(ApplicationRef).bootstrap(TestRoot);
  });

  afterEach(() => document.querySelector('routes-test-root')?.remove());

  // The page the router chose for the current address
  const currentPage = (): Type<unknown> | null => {
    let snapshot = TestBed.inject(Router).routerState.snapshot.root;
    while (snapshot.firstChild) {
      snapshot = snapshot.firstChild;
    }
    return snapshot.component;
  };

  const open = async (url: string) => {
    await TestBed.inject(Router).navigateByUrl(url);
    return TestBed.inject(Router).url;
  };

  it('keeps the title and the guard of every shop address', () => {
    for (const [, path, , title, guard] of SHOP) {
      const route = routes.find((r) => r.path === path);
      expect(route).withContext(path).toBeDefined();
      expect(route!.title).withContext(path).toBe(title);
      const guards = route!.canActivate ?? [];
      expect(guards).withContext(path).toEqual(guard === 'auth' ? [authGuard] : guard === 'guest' ? [guestGuard] : []);
    }
    expect(routes.length).toBe(SHOP.length + 1); // + the admin area
    expect(routes[routes.length - 1].path).withContext('the 404 page must stay last').toBe('**');
  });

  it('opens the right page at every address (signed in)', async () => {
    isLoggedIn.set(true);
    for (const [url, , page] of SHOP.filter(([, , , , g]) => g !== 'guest')) {
      expect(await open(url)).withContext(url).toBe(url);
      expect(currentPage()).withContext(url).toBe(page);
    }
  });

  it('opens the sign-in pages for a signed-out visitor', async () => {
    for (const [url, , page] of SHOP.filter(([, , , , g]) => g === 'guest')) {
      expect(await open(url)).withContext(url).toBe(url);
      expect(currentPage()).withContext(url).toBe(page);
    }
  });

  it('sends a signed-out visitor to sign in, then back to the page they wanted', async () => {
    for (const [url, , page] of SHOP.filter(([, , , , g]) => g === 'auth')) {
      isLoggedIn.set(false);
      const loginUrl = await open(url);
      expect(loginUrl).withContext(url).toBe('/login?returnUrl=' + encodeURIComponent(url));
      expect(currentPage()).withContext(url).toBe(Login);

      // They sign in: the login page goes to the checked returnUrl (as PostSignIn.finish does)
      isLoggedIn.set(true);
      const returnUrl = TestBed.inject(Router).parseUrl(loginUrl).queryParamMap.get('returnUrl');
      expect(await open(safeReturnUrl(returnUrl) ?? '/')).withContext(url).toBe(url);
      expect(currentPage()).withContext(url).toBe(page);

      // Opening the old login link again while signed in also lands on that page (guestGuard)
      await open('/');
      expect(await open(loginUrl)).withContext(url).toBe(url);
      expect(currentPage()).withContext(url).toBe(page);
    }
  });

  it('never sends anyone back to an address outside the shop', async () => {
    isLoggedIn.set(true);
    expect(await open('/login?returnUrl=%2F%2Fevil.example')).toBe('/');
    expect(currentPage()).toBe(Home);
  });

  it('opens new pages at the top and goes Back to the same place on the list', async () => {
    await open('/product-page');
    position = [0, 1200]; // the visitor scrolled down the product list...
    await open('/product/oxford-shirt'); // ...and opened a product
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(scroller.scrollToPosition).toHaveBeenCalledWith([0, 0]);

    scroller.scrollToPosition.calls.reset();
    position = [0, 300]; // a little way down the product page
    const router = TestBed.inject(Router);
    const back = firstValueFrom(router.events.pipe(filter((e) => e instanceof NavigationEnd)));
    TestBed.inject(Location).back();
    await back;
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(router.url).toBe('/product-page');
    expect(scroller.scrollToPosition.calls.mostRecent().args[0]).toEqual([0, 1200]);
  });
});
