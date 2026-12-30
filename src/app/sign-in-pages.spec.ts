import { ApplicationRef, signal } from '@angular/core';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import en from '../../public/i18n/en.json';
import km from '../../public/i18n/km.json';
import { environment } from '../environments/environment';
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

// Part 8: the sign-in pages (shared fields and their messages), the 404 page,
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

  // These pages have no list above the form: the message is under each wrong box
  function wrongFields(page: HTMLElement): string[] {
    expect(page.querySelector('.error-summary')).toBeNull();
    return Array.from(page.querySelectorAll('input[aria-invalid="true"]')).map((input) => {
      expect(text(input.closest('.ui-field')!.querySelector('.field-error'))).withContext(input.id).not.toBe('');
      return input.id;
    });
  }

  it('sign in: an empty form says what is wrong under both fields, the focus goes to the email field', async () => {
    const page = await sendEmpty(TestBed.createComponent(Login));

    expect(wrongFields(page)).toEqual(['login-email', 'login-password']);
    expect(document.activeElement?.id).toBe('login-email');
    // The labels name their fields (no more labels wrapped around the boxes)
    expect(text(page.querySelector('label[for="login-email"]'))).toBe('Email');
    expect(page.querySelector('button[type="submit"]')?.classList).toContain('ui-btn');
    page.remove();
  });

  it('register: the messages are under the wrong fields, with the mismatch on the confirm field', async () => {
    const fixture = TestBed.createComponent(Register);
    fixture.componentInstance.form.patchValue({ password: 'Abcdefg1', password_confirmation: 'other' });
    const page = await sendEmpty(fixture);

    expect(wrongFields(page)).toEqual(['register-name', 'register-email', 'register-confirm']);
    page.remove();
  });

  it('reset password: the messages are under both fields, and an empty confirm field says why', async () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { queryParamMap: convertToParamMap({ token: 't', email: 'dara@test.com' }) } },
    });
    const page = await sendEmpty(TestBed.createComponent(ResetPassword));

    expect(wrongFields(page)).toEqual(['reset-password', 'reset-confirm']);
    expect(document.activeElement?.id).toBe('reset-password');
    const confirmField = page.querySelector('#reset-confirm')!.closest('.ui-field');
    expect(text(confirmField?.querySelector('.field-error') ?? null)).toBe('Please type your new password again.');
    page.remove();
  });

  it('register: when the server refuses the email, the page goes to that box', async () => {
    const refused = () => throwError(() => new HttpErrorResponse({ status: 422, error: { errors: { email: ['The email has already been taken.'] } } }));
    const fixture = TestBed.createComponent(Register);
    (TestBed.inject(AuthService) as unknown as { register: unknown }).register = refused;
    fixture.componentInstance.form.setValue({ name: 'Dara', email: 'dara@test.com', phone: '', password: 'Abcdefg1', password_confirmation: 'Abcdefg1' });
    const page = await sendEmpty(fixture);

    expect(wrongFields(page)).toEqual(['register-email']);
    expect(document.activeElement?.id).toBe('register-email');
    page.remove();
  });

  it('reset password: when the server refuses the password, the page goes to that box', async () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { queryParamMap: convertToParamMap({ token: 't', email: 'dara@test.com' }) } },
    });
    const refused = () => throwError(() => new HttpErrorResponse({ status: 422, error: { errors: { password: ['Choose another password.'] } } }));
    const fixture = TestBed.createComponent(ResetPassword);
    (TestBed.inject(AuthService) as unknown as { resetPassword: unknown }).resetPassword = refused;
    fixture.componentInstance.form.setValue({ password: 'Abcdefg1', password_confirmation: 'Abcdefg1' });
    const page = await sendEmpty(fixture);

    expect(wrongFields(page)).toEqual(['reset-password']);
    expect(document.activeElement?.id).toBe('reset-password');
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

// WEB-03: the account is created (or the password is right), but the profile (GET /auth/me) does not
// load. The visitor must never stay half signed in.
describe('Signing in when the profile does not load', () => {
  const tokenKey = 'scott_auth_token';
  const me = `${environment.apiUrl}/auth/me`;
  const profile = { user: { id: 1, name: 'Dara', language: 'en' }, roles: ['customer'], permissions: [] };
  const serverError = { status: 500, statusText: 'Server Error' };
  let http: HttpTestingController;
  let cart: { syncAfterSignIn: jasmine.Spy };
  let postSignIn: { finish: jasmine.Spy };

  beforeEach(() => {
    localStorage.removeItem(tokenKey);
    cart = { syncAfterSignIn: jasmine.createSpy('syncAfterSignIn').and.returnValue(of(null)) };
    postSignIn = { finish: jasmine.createSpy('finish') };
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CartStore, useValue: cart },
        { provide: PostSignIn, useValue: postSignIn },
        { provide: LanguageService, useValue: { lang: signal('en') } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(tokenKey);
  });

  // Fills in the register form and sends it; the API creates the account
  const register = () => {
    const fixture = TestBed.createComponent(Register);
    fixture.componentInstance.form.patchValue({
      name: 'Dara',
      email: 'dara@test.com',
      password: 'Abcdefg1',
      password_confirmation: 'Abcdefg1',
    });
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    http.expectOne(`${environment.apiUrl}/auth/register`).flush({ token: 'new-token' });
    return { fixture, page };
  };

  it('register: asks twice, then signs out fully and says the account was created', () => {
    const { fixture, page } = register();
    http.expectOne(me).flush(null, serverError);
    http.expectOne(me).flush(null, serverError); // the second try
    fixture.detectChanges();

    expect(TestBed.inject(AuthService).isLoggedIn()).toBeFalse();
    expect(localStorage.getItem(tokenKey)).toBeNull();
    expect(cart.syncAfterSignIn).not.toHaveBeenCalled();
    expect(page.querySelector('.form-error')?.textContent?.trim()).toBe(
      'Your account was created, but we could not sign you in. Please use the Sign in link below.',
    );
    expect(page.querySelector('.auth-switch a')?.getAttribute('href')).toBe('/login');
    expect(page.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled).toBeFalse();
  });

  it('register: signs in as usual when the second try works', () => {
    const { page } = register();
    http.expectOne(me).flush(null, serverError);
    http.expectOne(me).flush(profile);

    expect(TestBed.inject(AuthService).isLoggedIn()).toBeTrue();
    expect(postSignIn.finish).toHaveBeenCalledTimes(1);
    expect(page.querySelector('.form-error')).toBeNull();
  });

  it('sign in: still asks twice, then signs out fully with its own message', () => {
    const fixture = TestBed.createComponent(Login);
    fixture.componentInstance.form.patchValue({ email: 'dara@test.com', password: 'Abcdefg1' });
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    http.expectOne(`${environment.apiUrl}/auth/login`).flush({ token: 'new-token' });
    http.expectOne(me).flush(null, serverError);
    http.expectOne(me).flush(null, serverError);
    fixture.detectChanges();

    expect(TestBed.inject(AuthService).isLoggedIn()).toBeFalse();
    expect(localStorage.getItem(tokenKey)).toBeNull();
    expect(page.querySelector('.form-error')?.textContent).toContain('so you are not signed in');
  });

  it('the register message names the link with the same words as the link itself (EN and KM)', () => {
    for (const texts of [en, km]) {
      const register = texts.auth.register as { signIn: string; profileFailed?: string };
      expect(register.profileFailed).toContain(register.signIn);
    }
  });
});
