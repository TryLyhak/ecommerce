import { ApplicationRef, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { Observable, of } from 'rxjs';
import Swal from 'sweetalert2';
import { translocoTesting } from '../testing/transloco-testing';
import { Login } from './login/login';
import { Product } from './models/product.model';
import { NotFound } from './not-found/not-found';
import { Register } from './register/register';
import { ResetPassword } from './reset-password/reset-password';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { LanguageService } from './services/language.service';
import { PostSignIn } from './services/post-sign-in.service';
import { WishlistStore } from './services/wishlist-store.service';
import { Wishlist } from './wishlist/wishlist';

// Part 8: the sign-in pages (shared fields + error summary), the 404 page,
// and where the keyboard focus goes after a wishlist item is removed
describe('Sign-in pages and small pages', () => {
  const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { user: signal(null), isLoggedIn: () => false, hasPermission: () => true } },
        { provide: CartStore, useValue: {} },
        { provide: PostSignIn, useValue: {} },
        { provide: LanguageService, useValue: { lang: signal('en') } },
      ],
    });
  });

  async function sendEmpty<T>(fixture: ComponentFixture<T>): Promise<HTMLElement> {
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    return page;
  }

  // Every link in the summary must jump to a real field of the page
  function summaryTargets(page: HTMLElement): string[] {
    return Array.from(page.querySelectorAll<HTMLAnchorElement>('.error-summary a')).map((link) => {
      const id = link.getAttribute('href')!.slice(1);
      expect(page.querySelector(`#${id}`)?.matches('input')).withContext(id).toBeTrue();
      return id;
    });
  }

  it('sign in: an empty form lists both fields in the summary, the focus stays on the email field', async () => {
    const page = await sendEmpty(TestBed.createComponent(Login));

    expect(summaryTargets(page)).toEqual(['login-email', 'login-password']);
    expect(document.activeElement?.id).toBe('login-email');
    // The labels name their fields (no more labels wrapped around the boxes)
    expect(text(page.querySelector('label[for="login-email"]'))).toBe('Email');
    expect(page.querySelector('button[type="submit"]')?.classList).toContain('ui-btn');
    page.remove();
  });

  it('register: the summary lists the wrong fields in page order, with the mismatch on the confirm field', async () => {
    const fixture = TestBed.createComponent(Register);
    fixture.componentInstance.form.patchValue({ password: 'Abcdefg1', password_confirmation: 'other' });
    const page = await sendEmpty(fixture);

    expect(summaryTargets(page)).toEqual(['register-name', 'register-email', 'register-confirm']);
    page.remove();
  });

  it('reset password: the summary points to both fields, and an empty confirm field says why', async () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { queryParamMap: convertToParamMap({ token: 't', email: 'dara@test.com' }) } },
    });
    const page = await sendEmpty(TestBed.createComponent(ResetPassword));

    expect(summaryTargets(page)).toEqual(['reset-password', 'reset-confirm']);
    const confirmField = page.querySelector('#reset-confirm')!.closest('.ui-field');
    expect(text(confirmField?.querySelector('.field-error') ?? null)).toBe('Please type your new password again.');
    page.remove();
  });

  it('404: one heading in words, the big number hidden from screen readers, two ways out', () => {
    const fixture = TestBed.createComponent(NotFound);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelector('.not-found-code')?.getAttribute('aria-hidden')).toBe('true');
    const links = Array.from(page.querySelectorAll('a')).map((link) => link.getAttribute('href'));
    expect(links).toEqual(['/', '/product-page']);
  });

  describe('wishlist: focus after removing', () => {
    const product = (id: number) => ({ id, name: `Product ${id}`, slug: `p-${id}`, current_price: 5, price: 5 }) as Product;
    let products: ReturnType<typeof signal<Product[]>>;

    beforeEach(() => {
      products = signal([product(1), product(2), product(3)]);
      TestBed.overrideProvider(WishlistStore, {
        useValue: {
          products,
          loadProducts: () => of({ data: products() }),
          // Like the real store: the product leaves the list when the server says yes
          remove: (id: number) =>
            new Observable((subscriber) => {
              products.update((list) => list.filter((item) => item.id !== id));
              subscriber.next(null);
              subscriber.complete();
            }),
        },
      });
    });

    // (Not whenStable: the "Removed" toast keeps a timer running for 2.5 seconds)
    function removeAt(fixture: ComponentFixture<Wishlist>, place: number): void {
      fixture.nativeElement.querySelectorAll('.remove-button')[place].click();
      fixture.detectChanges(); // draws the shorter list
      TestBed.inject(ApplicationRef).tick(); // runs afterNextRender
    }

    afterEach(() => Swal.close());

    it('moves the focus to the Remove button that took the same place, then to the new last one', () => {
      const fixture = TestBed.createComponent(Wishlist);
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();

      removeAt(fixture, 1); // Product 2 goes; Product 3 moves up into its place
      expect(text(document.activeElement)).toContain('Product 3');

      removeAt(fixture, 1); // the last one goes: the focus goes to the one before it
      expect(text(document.activeElement)).toContain('Product 1');
      fixture.nativeElement.remove();
    });

    it('moves the focus to the page heading when the list becomes empty', () => {
      products.set([product(1)]);
      const fixture = TestBed.createComponent(Wishlist);
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();

      removeAt(fixture, 0);
      expect(document.activeElement?.tagName).toBe('H1');
      expect(document.activeElement?.getAttribute('tabindex')).toBe('-1');
      fixture.nativeElement.remove();
    });
  });
});
