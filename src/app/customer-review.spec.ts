import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { waitUntil } from '../testing/popup-testing';
import { translocoTesting } from '../testing/transloco-testing';
import { Navbar } from './navbar/navbar';
import { AuthService } from './services/auth.service';

// The improvements from the "shop as a customer" review: search suggestions
describe('Customer review improvements', () => {
  const visitor = {
    user: signal(null),
    isLoggedIn: () => false,
    isStaff: () => false,
    profileLoaded: signal(false),
    hasPermission: () => false,
  };
  const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  beforeEach(() => {
    TestBed.configureTestingModule({
      deferBlockBehavior: DeferBlockBehavior.Playthrough,
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: visitor },
      ],
    });
  });

  describe('search suggestions in the header', () => {
    const lamp = { id: 7, name: 'Desk Lamp', name_km: null, slug: 'desk-lamp', current_price: 12, images: [] };

    // answer: what the server says to the search (a list of products, or an error)
    async function typeLamp(answer: object[] | 'error' = [lamp]) {
      const fixture = TestBed.createComponent(Navbar);
      const page: HTMLElement = fixture.nativeElement;
      document.body.appendChild(page);
      fixture.detectChanges();
      const http = TestBed.inject(HttpTestingController);
      const box = page.querySelector<HTMLInputElement>('input[type="search"]')!;
      box.focus();
      box.value = 'lamp';
      box.dispatchEvent(new Event('input'));

      let request = http.match((req) => req.url.endsWith('/products'));
      await waitUntil(() => {
        fixture.detectChanges();
        request = request.length ? request : http.match((req) => req.url.endsWith('/products'));
        return request.length > 0;
      }, 'the suggestions request');
      expect(request[0].request.params.get('search')).toBe('lamp');
      if (answer === 'error') {
        request[0].flush({ message: 'Too Many Attempts.' }, { status: 429, statusText: 'Too Many Requests' });
      } else {
        request[0].flush({ data: answer, meta: { total: answer.length, last_page: 1, current_page: 1, per_page: 5 } });
      }
      fixture.detectChanges();
      return { fixture, page, box };
    }
    const press = (key: string) =>
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

    it('lists products with links while typing, and a link to all results', async () => {
      const { page } = await typeLamp();
      const links = [...page.querySelectorAll<HTMLAnchorElement>('app-search-suggestions a')];
      expect(links.map((link) => link.getAttribute('href'))).toEqual(['/product/desk-lamp', '/product-page?search=lamp']);
      expect(text(links[0])).toContain('$12.00');
      expect(text(page.querySelector('.suggestions-count'))).toBe('1 product for "lamp"');
      page.remove();
    });

    it('a product with options says "From", like the product card', async () => {
      const { page } = await typeLamp([
        { ...lamp, has_variants: false },
        { ...lamp, id: 8, slug: 'lamp-set', current_price: 25, has_variants: true },
        { ...lamp, id: 9, slug: 'sale-lamp', price: 30, current_price: 20, on_sale: true, has_variants: false },
      ]);
      const prices = [...page.querySelectorAll('.suggestion-price')].map((price) => text(price));
      expect(prices).toEqual(['$12.00', 'From $25.00', '$20.00']); // on sale: the price to pay
      page.remove();
    });

    it('nothing found: says so, without a list or a link to all results', async () => {
      const { page } = await typeLamp([]);
      expect(text(page.querySelector('.suggestions-count'))).toBe('0 products for "lamp"');
      expect(page.querySelectorAll('app-search-suggestions a').length).toBe(0);
      page.remove();
    });

    it('a failed or refused request (too many searches) shows nothing, and Enter still searches', async () => {
      const { page, box } = await typeLamp('error');
      expect(page.querySelector('.suggestions')).toBeNull();
      const go = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
      box.form!.requestSubmit();
      expect(go.calls.mostRecent().args[1]?.queryParams?.['search']).toBe('lamp');
      page.remove();
    });

    it('Arrow Down enters the list, Escape closes it and returns to the box with the word kept', async () => {
      const { fixture, page, box } = await typeLamp();
      press('ArrowDown');
      expect(document.activeElement?.getAttribute('href')).toBe('/product/desk-lamp');
      press('Escape');
      fixture.detectChanges();
      expect(page.querySelector('app-search-suggestions')).toBeNull();
      expect(document.activeElement).toBe(box);
      expect(box.value).toBe('lamp');
      page.remove();
    });

    it('closes on a click somewhere else', async () => {
      const { fixture, page } = await typeLamp();
      document.body.click();
      fixture.detectChanges();
      expect(page.querySelector('app-search-suggestions')).toBeNull();
      page.remove();
    });
  });
});
