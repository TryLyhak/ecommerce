import { Component, computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import { cart as CartPage } from './cart/cart';
import { ChatWidget } from './chat-widget/chat-widget';
import { CartLine } from './models/cart.model';
import { Product } from './models/product.model';
import { Navbar } from './navbar/navbar';
import { ProductReviews } from './product-reviews/product-reviews';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { ReviewService } from './services/review.service';

@Component({ template: '' })
class EmptyPage {}

// FLOW-1: every "Sign in" link remembers the page, so the login page (and PostSignIn) brings
// the visitor back to it: ?returnUrl=... (checked by safeReturnUrl before it is used)
describe('Signing in from a page brings the visitor back to it', () => {
  const visitor = {
    user: signal(null),
    isLoggedIn: computed(() => false),
    isStaff: computed(() => false),
    profileLoaded: signal(false),
  };
  const mug = { id: 4, name: 'Mug', name_km: null, slug: 'mug', main_image: null, brand: null } as unknown as Product;

  const setup = async (providers: unknown[] = []) => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: '**', component: EmptyPage }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: visitor },
        ...(providers as never[]),
      ],
    });
    await TestBed.inject(Router).navigateByUrl('/product/mug?tab=reviews');
  };

  const hrefsOf = (page: HTMLElement, path: string) =>
    Array.from(page.querySelectorAll<HTMLAnchorElement>(`a[href^="${path}"]`)).map((link) => link.getAttribute('href'));

  it('the navbar Login and Register links', async () => {
    await setup();
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const expected = '?returnUrl=%2Fproduct%2Fmug%3Ftab%3Dreviews';
    expect(hrefsOf(page, '/login').length).toBeGreaterThan(0);
    for (const href of [...hrefsOf(page, '/login'), ...hrefsOf(page, '/register')]) {
      expect(href).toMatch(new RegExp(`^/(login|register)${expected.replace(/[?%]/g, '\\$&')}$`));
    }
  });

  it('the chat Login and Register links', async () => {
    await setup();
    const fixture = TestBed.createComponent(ChatWidget);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('.chat-fab')!.click(); // open the chat panel
    fixture.detectChanges();

    expect(hrefsOf(page, '/login')).toEqual(['/login?returnUrl=%2Fproduct%2Fmug%3Ftab%3Dreviews']);
    expect(hrefsOf(page, '/register')).toEqual(['/register?returnUrl=%2Fproduct%2Fmug%3Ftab%3Dreviews']);
    document.body.classList.remove('has-chat-button');
  });

  it('the reviews "Sign in" link', async () => {
    await setup([
      {
        provide: ReviewService,
        useValue: {
          list: () => of({ data: [], meta: { current_page: 1, last_page: 1, total: 0 }, summary: { average: 0, count: 0, stars: {} } }),
          mine: () => of({ data: null }),
        },
      },
    ]);
    const fixture = TestBed.createComponent(ProductReviews);
    fixture.componentRef.setInput('product', mug);
    fixture.detectChanges();

    expect(hrefsOf(fixture.nativeElement, '/login')).toEqual(['/login?returnUrl=%2Fproduct%2Fmug%3Ftab%3Dreviews']);
  });

  it('the cart Checkout button: sign in, then go on to the checkout', async () => {
    const line = { id: 4, quantity: 1, unit_price: 10, line_total: 10, issue: null, available_quantity: 5, product: mug, variant: null, flash_sale: null } as CartLine;
    await setup([
      {
        provide: CartStore,
        useValue: {
          lines: signal([line]),
          loading: signal(false),
          loadError: signal(false),
          itemsCount: signal(1),
          subtotal: signal(10),
          hasIssues: signal(false),
          refresh: () => of(null),
        },
      },
    ]);
    const fixture = TestBed.createComponent(CartPage);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.checkout-button')!.click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/login?returnUrl=%2Fcheckout');
  });
});
