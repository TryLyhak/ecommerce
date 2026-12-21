import { TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { Navbar } from './navbar';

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
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    return fixture.nativeElement;
  };

  const menuTexts = (page: HTMLElement) =>
    [...page.querySelectorAll('.account-menu .dropdown-item')].map((item) => item.textContent!.trim());

  it('folds the menu below 1200 px (navbar-expand-xl), so the header never overflows', () => {
    const page = render(fakeAuth({ loggedIn: false }));

    expect(page.querySelector('nav')!.classList).toContain('navbar-expand-xl');
  });

  it('shows Login and Register to a visitor, and no account menu', () => {
    const page = render(fakeAuth({ loggedIn: false }));

    expect(page.querySelector('.account-menu')).toBeNull();
    expect(page.querySelector('.auth-actions')!.textContent).toContain('Login');
    expect(page.querySelector('.auth-actions')!.textContent).toContain('Register');
  });

  it('puts the name in one account button, with My account and Logout inside its menu', () => {
    const page = render(fakeAuth({ loggedIn: true, name: 'QA Tester One (edited)' }));

    const button = page.querySelector('.account-button')!;
    expect(button.textContent).toContain('QA Tester One (edited)');
    expect(button.getAttribute('data-bs-toggle')).toBe('dropdown');
    expect(button.getAttribute('aria-label')).toBe('Account menu: QA Tester One (edited)');
    expect(menuTexts(page)).toEqual(['My account', 'Logout']);
  });

  it('adds the Admin link for staff only', () => {
    const page = render(fakeAuth({ loggedIn: true, staff: true, name: 'Scott' }));

    expect(menuTexts(page)).toEqual(['My account', 'Admin', 'Logout']);
  });

  it('logs out from the menu', () => {
    const auth = fakeAuth({ loggedIn: true });
    const page = render(auth);

    const logout = [...page.querySelectorAll<HTMLButtonElement>('.account-menu button.dropdown-item')].find(
      (item) => item.textContent!.includes('Logout'),
    )!;
    logout.click();

    expect(auth.logout).toHaveBeenCalled();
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
  const lines = signal<{ quantity: number }[]>([]);
  const loading = signal(false);
  const cart = {
    lines,
    loading,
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

  it('names the cart link with its count ("Cart, 2 items")', () => {
    const { fixture, page } = setup();
    expect(page.querySelector('.cart-button')!.getAttribute('aria-label')).toBe('Cart, 0 items');

    lines.set([{ quantity: 1 }]);
    fixture.detectChanges();
    expect(page.querySelector('.cart-button')!.getAttribute('aria-label')).toBe('Cart, 1 item');
  });

  it('says nothing when the cart first loads, then reads out each change', () => {
    const { fixture, liveText } = setup();

    // The first load from the server (loading -> lines -> done) is not news
    loading.set(true);
    fixture.detectChanges();
    lines.set([{ quantity: 2 }]);
    loading.set(false);
    fixture.detectChanges();
    expect(liveText()).toBe('');

    // The customer adds one more
    lines.set([{ quantity: 2 }, { quantity: 1 }]);
    fixture.detectChanges();
    expect(liveText()).toBe('Cart, 3 items');

    // ... and removes some
    lines.set([{ quantity: 1 }]);
    fixture.detectChanges();
    expect(liveText()).toBe('Cart, 1 item');
  });
});
