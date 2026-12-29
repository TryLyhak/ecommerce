import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { DeferBlockBehavior, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import en from '../../public/i18n/en.json';
import km from '../../public/i18n/km.json';
import { waitUntil } from '../testing/popup-testing';
import { translocoTesting } from '../testing/transloco-testing';
import { Footer } from './footer/footer';
import { HELP_PARTS, Help, HelpTopic } from './help/help';
import { Login } from './login/login';
import { Navbar } from './navbar/navbar';
import { Register } from './register/register';
import { AuthService } from './services/auth.service';
import { ShopMenu } from './services/shop-menu.service';

// The improvements from the "shop as a customer" review: search suggestions, the remembered menu,
// the eye button, and the help pages
describe('Customer review improvements', () => {
  const visitor = {
    user: signal(null),
    isLoggedIn: () => false,
    isStaff: () => false,
    profileLoaded: signal(false),
    hasPermission: () => false,
  };
  const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const fashion = { id: 1, parent_id: null, name: 'Fashion', name_km: null, slug: 'fashion', description: null, image: null };

  beforeEach(() => {
    localStorage.removeItem('scott_menu');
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
  afterEach(() => localStorage.removeItem('scott_menu'));

  describe('the shop menu', () => {
    const categories = () => TestBed.inject(HttpTestingController).expectOne((req) => req.url.endsWith('/categories'));
    const failed = { status: 500, statusText: 'Server error' };

    it('shows the remembered categories at once and refreshes them from the API', () => {
      localStorage.setItem('scott_menu', JSON.stringify({ categories: [fashion], hasBestSellers: true }));
      const menu = TestBed.inject(ShopMenu);
      expect(menu.categories().map((category) => category.name)).toEqual(['Fashion']);
      expect(menu.hasBestSellers()).toBeTrue();

      menu.load();
      categories().flush({ data: [{ ...fashion, name: 'Clothes' }], meta: { has_best_sellers: false } });
      expect(menu.categories().map((category) => category.name)).toEqual(['Clothes']);
      expect(menu.hasBestSellers()).toBeFalse();
      expect(localStorage.getItem('scott_menu')).toContain('Clothes');
    });

    it('tries once more after a failure, and keeps the remembered menu when that fails too', fakeAsync(() => {
      localStorage.setItem('scott_menu', JSON.stringify({ categories: [fashion], hasBestSellers: false }));
      const menu = TestBed.inject(ShopMenu);
      menu.load();
      categories().flush(null, failed);
      tick(2000);
      categories().flush(null, failed);
      tick(5000);
      TestBed.inject(HttpTestingController).expectNone((req) => req.url.endsWith('/categories'));
      expect(menu.categories().length).toBe(1);
      TestBed.inject(HttpTestingController).match(() => true); // the flash sale request is not checked here
    }));

    it('ignores damaged saved data', () => {
      localStorage.setItem('scott_menu', '{"categories": 5}');
      expect(TestBed.inject(ShopMenu).categories()).toEqual([]);
    });

    for (const damaged of ['{"categories": [null], "hasBestSellers": true}', '{"categories": [{"id": 1}]}', 'x']) {
      it(`ignores a damaged list: ${damaged}`, () => {
        localStorage.setItem('scott_menu', damaged);
        const menu = TestBed.inject(ShopMenu);
        expect(menu.categories()).toEqual([]);
        expect(menu.hasBestSellers()).toBeFalse();
      });
    }

    it('"Top deals" needs a running sale that has products to show', () => {
      const menu = TestBed.inject(ShopMenu);
      const sale = (ms: number, products: object[]) => ({ id: ms, name: 'Sale', ends_at: new Date(Date.now() + ms).toISOString(), products });
      const answer = (...sales: object[]) => {
        menu.load();
        TestBed.inject(HttpTestingController)
          .expectOne((req) => req.url.endsWith('/flash-sales/active'))
          .flush({ data: sales, meta: { server_time: new Date().toISOString() } });
        return menu.saleRunning();
      };
      expect(answer(sale(3_600_000, []))).toBeFalse(); // all its products are hidden: nothing to see
      expect(answer(sale(3_600_000, []), sale(60_000, [{ id: 7 }]))).toBeTrue();
      expect(answer(sale(-1000, [{ id: 7 }]))).toBeFalse(); // it has ended
    });

    it('the footer hides "Top deals" and "Best sellers" while they lead to nothing', () => {
      const fixture = TestBed.createComponent(Footer);
      fixture.detectChanges();
      const shopLinks = () => text(fixture.nativeElement.querySelector('[aria-labelledby="footer-shop"]'));
      expect(shopLinks()).not.toContain('Top deals');
      expect(shopLinks()).not.toContain('Best sellers');

      TestBed.inject(ShopMenu).load();
      categories().flush({ data: [fashion], meta: { has_best_sellers: true } });
      TestBed.inject(HttpTestingController).expectOne((req) => req.url.endsWith('/flash-sales/active')).flush({
        data: [{ id: 1, name: 'Sale', ends_at: new Date(Date.now() + 3_600_000).toISOString(), products: [{ id: 7 }] }],
        meta: { server_time: new Date().toISOString() },
      });
      fixture.detectChanges();
      expect(shopLinks()).toContain('Top deals');
      expect(shopLinks()).toContain('Best sellers');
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

  it('the eye button shows and hides the password without sending the form', () => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const box = page.querySelector<HTMLInputElement>('#login-password')!;
    const eye = page.querySelector<HTMLButtonElement>('app-password-eye button')!;
    expect([box.type, eye.type, eye.getAttribute('aria-label')]).toEqual(['password', 'button', 'Show password']);

    eye.click();
    fixture.detectChanges();
    expect([box.type, eye.getAttribute('aria-label')]).toEqual(['text', 'Hide password']);
    eye.click();
    expect(box.type).toBe('password');
  });

  it('register says the password rule before anything goes wrong', () => {
    const fixture = TestBed.createComponent(Register);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(text(page.querySelector('#register-password-hint'))).toContain('At least 8 characters');
    expect(page.querySelector('#register-password')?.getAttribute('aria-describedby')).toBe('register-password-hint');
  });

  for (const topic of Object.keys(HELP_PARTS) as HelpTopic[]) {
    it(`the help page "${topic}" has every text in English and Khmer`, () => {
      TestBed.overrideProvider(ActivatedRoute, { useValue: { snapshot: { data: { topic } } } });
      const fixture = TestBed.createComponent(Help);
      fixture.detectChanges();
      const page: HTMLElement = fixture.nativeElement;
      type Texts = Record<string, Record<string, { title: string; text: string }>>;
      for (const texts of [en.help, km.help] as unknown as Texts[]) {
        for (const part of HELP_PARTS[topic]) {
          expect(texts[topic][part]?.title && texts[topic][part]?.text).withContext(`${topic}.${part}`).toBeTruthy();
        }
      }
      expect(text(page)).not.toContain('help.'); // no raw translation key
      expect(page.querySelectorAll('.help-body > section').length).toBe(HELP_PARTS[topic].length + 1);
      expect(page.querySelectorAll('h1').length).toBe(1);
    });
  }
});
