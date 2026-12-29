import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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

    async function typeLamp() {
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
      request[0].flush({ data: [lamp], meta: { total: 1, last_page: 1, current_page: 1, per_page: 5 } });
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
