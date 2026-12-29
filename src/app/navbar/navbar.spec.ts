import { ComponentFixture, DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { Navbar } from './navbar';

// The mini cart and the bell load later (@defer): wait until the element is on the page
async function waitFor(fixture: ComponentFixture<Navbar>, selector: string): Promise<Element | null> {
  const page: HTMLElement = fixture.nativeElement;
  for (let i = 0; i < 100 && !page.querySelector(selector); i++) {
    await new Promise((resolve) => setTimeout(resolve, 10));
    fixture.detectChanges();
  }
  return page.querySelector(selector);
}

// A small stand-in for AuthService: only what the navbar reads
function fakeAuth(options: { loggedIn: boolean; staff?: boolean; name?: string }) {
  const user = signal(options.loggedIn ? { id: 1, name: options.name ?? 'Dara', avatar: null, language: 'en' } : null);
  return {
    user,
    isLoggedIn: computed(() => options.loggedIn),
    isStaff: computed(() => !!options.staff),
    profileLoaded: signal(false), // false: no notification bell (it would call the API)
    logout: jasmine.createSpy('logout').and.returnValue(of(null)),
  };
}

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  const render = (auth: ReturnType<typeof fakeAuth>): HTMLElement => {
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: auth },
      ],
    });
    fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    return fixture.nativeElement;
  };

  const menuTexts = (page: HTMLElement) =>
    [...page.querySelectorAll('.account-menu .dropdown-item')].map((item) => item.textContent!.trim());

  it('shows a visitor "Login" in the header and Register in the phone menu, and no account menu', () => {
    const page = render(fakeAuth({ loggedIn: false }));

    expect(page.querySelector('.account-menu')).toBeNull();
    expect(page.querySelector('.login-link')!.textContent).toContain('Login');
    expect(page.querySelector('.phone-menu')!.textContent).toContain('Register');
  });

  it('the logo is one link home, called "Scott Shop", and only as wide as the logo itself', () => {
    const page = render(fakeAuth({ loggedIn: false }));
    const logo = page.querySelector<HTMLAnchorElement>('.wordmark')!;
    expect(logo.getAttribute('href')).toBe('/');
    expect(logo.textContent!.trim()).toBe('Scott Shop');
    expect(logo.querySelector('img')!.getAttribute('alt')).toBe(''); // the name is not read twice
    expect(getComputedStyle(logo).justifySelf).toBe('start'); // the empty space beside it is not a link
  });

  it('has the top bar links: Track your order and Help', () => {
    const page = render(fakeAuth({ loggedIn: false }));

    const links = [...page.querySelectorAll('.topbar-links a')].map((link) => link.textContent!.trim());
    expect(links).toEqual(['Track your order', 'Help']);
    // "Help" opens the questions and answers, in the top bar and in the phone menu
    for (const place of ['.topbar-links', '.phone-menu']) {
      const help = [...page.querySelectorAll(`${place} a`)].find((link) => link.textContent!.trim() === 'Help');
      expect(help?.getAttribute('href')).withContext(place).toBe('/faq');
    }
    expect(page.querySelector('.topbar-note')!.textContent).toContain('Cash on delivery and KHQR payments');
  });

  it('puts the name in one account button, with My account and Logout inside its menu', () => {
    const page = render(fakeAuth({ loggedIn: true, name: 'QA Tester One (edited)' }));

    // The button says "Account"; the name is at the top of its menu (a long name cannot break the row)
    const button = page.querySelector('.account-button')!;
    expect(button.textContent).toContain('Account');
    expect(page.querySelector('.account-menu .dropdown-header')!.textContent).toContain('QA Tester One (edited)');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('Account menu: QA Tester One (edited)');
    expect(menuTexts(page)).toEqual(['My account', 'Logout']);
  });

  it('opens the account menu with a click or the arrow keys, and Escape closes it on the button', async () => {
    const page = render(fakeAuth({ loggedIn: true, staff: true, name: 'Scott' }));
    document.body.appendChild(page); // focus() needs the page in the document
    // The menu is for computers (.wide-only hides it on the narrow test window): show it here
    page.querySelector<HTMLElement>('.account-menu')!.style.display = 'block';
    const button = page.querySelector<HTMLButtonElement>('.account-button')!;
    const menu = page.querySelector('.account-menu .dropdown-menu')!;
    const focused = () => document.activeElement?.textContent?.trim();
    // Press a key on the focused element, then let Angular draw and the focus move
    const press = async (key: string) => {
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve, 10));
    };

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(menu.classList).toContain('show');
    button.click();
    fixture.detectChanges();
    expect(menu.classList).not.toContain('show');

    button.focus();
    await press('ArrowDown'); // opens on the first item
    expect(menu.classList).toContain('show');
    expect(focused()).toBe('My account');
    await press('ArrowDown');
    await press('ArrowDown');
    await press('ArrowDown'); // the last item stays (no wrap-around)
    expect(focused()).toBe('Logout');
    await press('ArrowUp');
    expect(focused()).toBe('Admin');

    await press('Escape');
    expect(menu.classList).not.toContain('show');
    expect(document.activeElement).toBe(button);

    await press('ArrowUp'); // from the button, Arrow Up opens on the last item
    expect(focused()).toBe('Logout');
    page.remove();
  });

  it('adds the Admin link for staff only', () => {
    const page = render(fakeAuth({ loggedIn: true, staff: true, name: 'Scott' }));

    expect(menuTexts(page)).toEqual(['My account', 'Admin', 'Logout']);
  });

  it('logs out from the menu, then puts the focus on the home page heading', async () => {
    const auth = fakeAuth({ loggedIn: true });
    const page = render(auth);
    // A stand-in for the home page the shop goes to
    const home = document.createElement('main');
    home.innerHTML = '<h1>Home</h1>';
    document.body.appendChild(home);

    const logout = [...page.querySelectorAll<HTMLButtonElement>('.account-menu button.dropdown-item')].find(
      (item) => item.textContent!.includes('Logout'),
    )!;
    logout.click();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(auth.logout).toHaveBeenCalled();
    expect(document.activeElement).toBe(home.querySelector('h1'));
    home.remove();
  });

  it('shows "Clear search" only when there is a search to clear', () => {
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: fakeAuth({ loggedIn: false }) },
      ],
    });
    const fixture = TestBed.createComponent(Navbar);
    const clearButton = () => fixture.nativeElement.querySelector('.clear-search');
    fixture.detectChanges();
    expect(clearButton()).toBeNull();

    fixture.componentInstance.searchTerm = '   '; // spaces alone are not a search
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(clearButton()).toBeNull();

    fixture.componentInstance.searchTerm = 'mug';
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(clearButton().getAttribute('aria-label')).toBe('Clear search');
  });
});

describe('Navbar cart count for screen readers', () => {
  // A stand-in cart: only the signals the navbar reads
  type Line = { id: number; quantity: number; line_total: number; issue: null; product: object };
  const lines = signal<Line[]>([]);
  const line = (id: number, quantity: number): Line => ({
    id,
    quantity,
    line_total: quantity * 5,
    issue: null,
    product: { name: 'Mug', slug: 'mug', main_image: null },
  });
  const loading = signal(false);
  const cart = {
    lines,
    loading,
    subtotal: signal(0),
    hasIssues: signal(false),
    loadError: signal(false),
    itemsCount: computed(() => lines().reduce((count, line) => count + line.quantity, 0)),
    reset: () => lines.set([]),
  };

  const setup = () => {
    lines.set([]);
    loading.set(false);
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: fakeAuth({ loggedIn: false }) },
        { provide: CartStore, useValue: cart },
      ],
    });
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const liveText = () => page.querySelector('[aria-live="polite"]')!.textContent!.trim();
    return { fixture, page, liveText };
  };

  it('opens the mini cart from the cart button', async () => {
    const { fixture, page } = setup();
    lines.set([line(1, 2)]);
    fixture.detectChanges();

    expect(page.querySelector('app-mini-cart')).toBeNull(); // not there before the first click
    (page.querySelector('.cart-button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect((await waitFor(fixture, '.mini-line'))?.textContent).toContain('Mug');
    expect(fixture.componentInstance.cartOpen()).toBeTrue();
    expect(page.querySelector<HTMLDialogElement>('app-mini-cart dialog')!.open).toBeTrue();
  });

  it('opens the cart page when the code of the mini cart could not be downloaded', async () => {
    TestBed.configureTestingModule({ deferBlockBehavior: DeferBlockBehavior.Manual });
    const { fixture, page } = setup();
    const navigate = spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);
    const miniCart = (await fixture.getDeferBlocks()).at(-1)!; // the last @defer in the header
    await miniCart.render(DeferBlockState.Error);
    expect(navigate).not.toHaveBeenCalled(); // only after a click

    (page.querySelector('.cart-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(navigate).toHaveBeenCalledOnceWith('/cart');
    expect(fixture.componentInstance.cartOpen()).toBeFalse(); // the next click works again
  });

  it('names the cart link with its count ("Cart, 2 items")', () => {
    const { fixture, page } = setup();
    expect(page.querySelector('.cart-button')!.getAttribute('aria-label')).toBe('Cart, 0 items');

    lines.set([line(1, 1)]);
    fixture.detectChanges();
    expect(page.querySelector('.cart-button')!.getAttribute('aria-label')).toBe('Cart, 1 item');
  });

  it('says nothing when the cart first loads, then reads out each change', () => {
    const { fixture, liveText } = setup();

    // The first load from the server (loading -> lines -> done) is not news
    loading.set(true);
    fixture.detectChanges();
    lines.set([line(1, 2)]);
    loading.set(false);
    fixture.detectChanges();
    expect(liveText()).toBe('');

    // The customer adds one more
    lines.set([line(1, 2), line(2, 1)]);
    fixture.detectChanges();
    expect(liveText()).toBe('Cart, 3 items');

    // ... and removes some
    lines.set([line(1, 1)]);
    fixture.detectChanges();
    expect(liveText()).toBe('Cart, 1 item');
  });
});

describe('Navbar notification bell (customers only)', () => {
  const setup = (who: { loggedIn: boolean; staff?: boolean }, deferBlockBehavior: DeferBlockBehavior) => {
    const auth = fakeAuth(who);
    auth.profileLoaded.set(who.loggedIn);
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      deferBlockBehavior,
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(), // the bell asks for notifications: never the real API
        { provide: AuthService, useValue: auth },
      ],
    });
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    return { auth, fixture, page: fixture.nativeElement as HTMLElement };
  };

  it('shows a signed-in customer the bell once its code has loaded, and hides it after signing out', async () => {
    const { auth, fixture, page } = setup({ loggedIn: true }, DeferBlockBehavior.Playthrough);
    expect(await waitFor(fixture, 'app-notification-bell .bell-button')).not.toBeNull();

    auth.profileLoaded.set(false); // what signing out does
    fixture.detectChanges();
    expect(page.querySelector('app-notification-bell')).toBeNull();
  });

  for (const { name, who } of [
    { name: 'a visitor', who: { loggedIn: false } },
    { name: 'staff (their bell is in the admin)', who: { loggedIn: true, staff: true } },
  ]) {
    it(`never shows ${name} the bell, even when its code is there`, async () => {
      const { fixture, page } = setup(who, DeferBlockBehavior.Manual);
      const [, bell] = await fixture.getDeferBlocks(); // after the @defer of the search suggestions
      await bell.render(DeferBlockState.Complete);
      expect(page.querySelector('app-notification-bell')).toBeNull();
    });
  }
});

describe('Navbar menu data (categories, "Hot", free delivery)', () => {
  const setup = () => {
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: fakeAuth({ loggedIn: false }) },
      ],
    });
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const page: HTMLElement = fixture.nativeElement;
    return { fixture, http, page };
  };

  const zone = (free: number | null) => ({ id: 1, name: 'Z', name_km: null, fee: 2, free_delivery_min: free, is_active: true });
  const inAnHour = () => new Date(Date.now() + 3_600_000).toISOString();

  it('builds the Categories menu from the real tree; Escape closes it and focus goes back', () => {
    const { fixture, http, page } = setup();
    http.expectOne((req) => req.url.endsWith('/categories')).flush({
      data: [
        { id: 1, parent_id: null, name: 'Fashion', name_km: null, slug: 'fashion', description: null, image: null,
          children: [{ id: 2, parent_id: 1, name: 'Shoes', name_km: null, slug: 'shoes', description: null, image: null }] },
      ],
    });
    fixture.detectChanges();

    // The category row is only shown from 992px; the test window may be narrower
    (page.querySelector('.category-row') as HTMLElement).style.display = 'block';
    const toggle = page.querySelector('.mega-toggle') as HTMLButtonElement;
    const panel = page.querySelector('#mega-panel') as HTMLElement;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(panel.hidden).toBeTrue();

    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBeFalse();
    expect([...panel.querySelectorAll('.mega-grid a')].map((a) => a.textContent!.trim())).toEqual(['Fashion', 'Shoes']);

    const shoes = panel.querySelector('.mega-grid ul a') as HTMLElement;
    shoes.focus();
    shoes.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(panel.hidden).toBeTrue();
    expect(document.activeElement).toBe(toggle);

    // The first five categories are also in the category row
    expect(page.querySelector('.category-links')!.textContent).toContain('Fashion');
  });

  it('shows "Hot" next to Top deals only while a flash sale runs', () => {
    const { fixture, http, page } = setup();
    const hot = () => page.querySelector('.category-links .ui-badge');
    expect(hot()).toBeNull();

    http.expectOne((req) => req.url.endsWith('/flash-sales/active')).flush({
      data: [{ id: 1, name: 'Sale', description: null, starts_at: '', ends_at: inAnHour(), products: [{ id: 7 }] }],
      meta: { server_time: new Date().toISOString() },
    });
    fixture.detectChanges();
    expect(hot()!.textContent!.trim()).toBe('Hot');
  });

  it('shows "Free delivery over $X" only when every zone has the same amount', () => {
    let { fixture, http, page } = setup();
    http.expectOne((req) => req.url.endsWith('/delivery/zones')).flush({ data: [zone(50), zone(50)] });
    fixture.detectChanges();
    expect(page.querySelector('.topbar-note')!.textContent).toContain('Free delivery over $50.00');

    TestBed.resetTestingModule();
    ({ fixture, http, page } = setup());
    http.expectOne((req) => req.url.endsWith('/delivery/zones')).flush({ data: [zone(50), zone(null)] });
    fixture.detectChanges();
    expect(page.querySelector('.topbar-note')!.textContent).not.toContain('Free delivery');
  });
});
