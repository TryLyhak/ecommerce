import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { BehaviorSubject, Observable, Subject, of, throwError } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';
import km from '../../../public/i18n/km.json';
import { translocoTesting } from '../../testing/transloco-testing';
import { Brand, Category, Product, ProductFilters } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { ProductPage } from './product-page';

// A stand-in for the real product card: these tests look at the page around the cards
@Component({ selector: 'app-product-card', template: '<span class="card">{{ product().name }}</span>' })
class FakeCard {
  product = input.required<Product>();
}

const categories: Category[] = [
  {
    id: 1,
    name: 'Fashion',
    name_km: null,
    slug: 'fashion',
    children: [{ id: 2, name: 'Shirts', name_km: null, slug: 'shirts' } as Category],
  } as Category,
];

describe('Product list page', () => {
  let query: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let asked: ProductFilters[];
  let answer: { products: Product[]; total: number; lastPage: number };
  let refused: number | null; // the list request fails with this status
  let brands: Brand[];
  let navigate: jasmine.Spy;
  let getHome: jasmine.Spy<() => Observable<unknown>>;

  // wide = true: a computer screen (filters in the bar); false: a phone (filters in the drawer)
  const render = (params: Record<string, string | string[]>, wide = true, khmer = false) => {
    query = new BehaviorSubject(convertToParamMap(params));
    asked = [];
    spyOn(window, 'matchMedia').and.returnValue({
      matches: wide,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    } as unknown as MediaQueryList);

    TestBed.configureTestingModule({
      imports: [ProductPage, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { queryParamMap: query } },
        {
          provide: CatalogService,
          useValue: {
            getCategories: () => of(categories),
            getBrands: () => of(brands),
            getHome: () => getHome(),
            getProducts: (filters: ProductFilters) => {
              asked.push(filters);
              if (refused) {
                return throwError(() => new HttpErrorResponse({ status: refused! }));
              }
              return of({
                data: answer.products,
                meta: { total: answer.total, last_page: answer.lastPage, current_page: 1, per_page: 12 },
              });
            },
          },
        },
      ],
    });
    TestBed.overrideComponent(ProductPage, { remove: { imports: [ProductCard] }, add: { imports: [FakeCard] } });
    navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    if (khmer) {
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation(km, 'km');
      transloco.setActiveLang('km');
    }
    const fixture = TestBed.createComponent(ProductPage);
    fixture.detectChanges();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  const product = (id: number, name: string) => ({ id, name }) as Product;
  const lastNavigation = () => navigate.calls.mostRecent().args[1].queryParams;

  const home = (featured: Product[], best_sellers: Product[] = []) => ({ banners: [], featured, new_arrivals: [], best_sellers, categories: [] });

  beforeEach(() => {
    refused = null;
    getHome = jasmine.createSpy('getHome').and.callFake(() => of(home([product(8, 'Kettle')])));
    answer = { products: [product(1, 'Lamp'), product(2, 'Mug')], total: 2, lastPage: 1 };
    brands = [
      { name: 'Lite', count: 1 },
      { name: 'Nova', count: 3 },
    ];
  });

  it('asks the server with the filters from the address, 12 per page', () => {
    render({ search: 'lamp', category: 'shirts', sort: 'price_desc', min_price: '5', max_price: '50', page: '2' });

    expect(asked).toEqual([
      { search: 'lamp', category: 'shirts', sort: 'price_desc', min_price: 5, max_price: 50, page: 2, per_page: 12 },
    ]);
  });

  it('a search shows the best match first, unless the customer chose another sorting', () => {
    const { page } = render({ search: 'lamp' });
    expect(asked[0].sort).toBeUndefined();
    const select = page.querySelector<HTMLSelectElement>('#filter-sort')!;
    expect(select.selectedOptions[0].textContent).toBe('Best match');

    select.value = 'newest';
    select.dispatchEvent(new Event('change'));
    expect(lastNavigation()).toEqual({ sort: 'newest', page: null });
  });

  it('nothing found: offers the categories and popular products', () => {
    answer = { products: [], total: 0, lastPage: 1 };
    const { page, fixture } = render({ search: 'spaceship' });
    fixture.detectChanges();
    expect(page.querySelectorAll('.try-categories a').length).toBe(categories.length);
    expect(page.querySelector('[aria-labelledby="try-popular"] .ui-grid')!.children.length).toBe(1);
  });

  describe('when the products cannot be loaded', () => {
    const heading = (page: HTMLElement) => page.querySelector('app-page-header')!.textContent!;
    const alert = (page: HTMLElement) => page.querySelector('[role="alert"]')?.textContent ?? '';

    it('too many searches (429): says to wait, without "0 products", and Try again works', () => {
      refused = 429;
      const { page, fixture } = render({ search: 'lamp' });
      expect(alert(page)).toContain('Too many attempts. Please wait a minute and try again.');
      expect(heading(page)).toContain('lamp');
      expect(heading(page)).not.toContain('products');
      expect(getHome).not.toHaveBeenCalled(); // blocked is not the same as "nothing found"

      refused = null;
      page.querySelector<HTMLButtonElement>('[role="alert"] button')!.click();
      fixture.detectChanges();
      expect(alert(page)).toBe('');
      expect(heading(page)).toContain('2 products');
    });

    it('429 in Khmer', () => {
      refused = 429;
      const { page } = render({ search: 'lamp' }, true, true);
      expect(alert(page)).toContain('សូមរង់ចាំមួយនាទី');
      expect(heading(page)).not.toContain('ផលិតផល 0');
    });

    it('does not keep the count of the search before', () => {
      const { page, fixture } = render({ search: 'lamp' });
      expect(heading(page)).toContain('2 products');
      refused = 429;
      query.next(convertToParamMap({ search: 'lamps' }));
      fixture.detectChanges();
      expect(heading(page)).not.toContain('2 products');
    });

    it('another error keeps the general message, also without a count', () => {
      refused = 500;
      const { page } = render({ search: 'lamp' });
      expect(alert(page)).toContain('Could not load products. Please try again later.');
      expect(heading(page)).not.toContain('products');
    });

    it('the button in the phone filters does not promise "0 products"', () => {
      refused = 429;
      const { page, fixture } = render({ search: 'lamp' }, false);
      page.querySelector<HTMLButtonElement>('.filters-button')!.click();
      fixture.detectChanges();
      const button = document.querySelector('.drawer-actions button')!;
      expect(button.textContent!.trim()).toBe('Close');
    });
  });

  describe('the popular products when nothing is found (QA review L2)', () => {
    let page: HTMLElement;
    let search: (word: string) => void;
    const popular = () => [...page.querySelectorAll('[aria-labelledby="try-popular"] .card')].map((card) => card.textContent);

    const start = () => {
      answer = { products: [], total: 0, lastPage: 1 };
      const view = render({ search: 'zzz' });
      page = view.page;
      view.fixture.detectChanges();
      search = (word) => {
        query.next(convertToParamMap({ search: word }));
        view.fixture.detectChanges();
      };
      return view.fixture;
    };

    it('quick searches while the answer is on its way ask only once', () => {
      const slow = new Subject<unknown>();
      getHome.and.returnValue(slow);
      const fixture = start();
      search('zzzq');
      search('zzzqq');
      expect(getHome).toHaveBeenCalledTimes(1);

      slow.next(home([product(8, 'Kettle')], [product(9, 'Teapot')]));
      slow.complete();
      fixture.detectChanges();
      expect(popular()).toEqual(['Teapot']); // best sellers go before the featured products
      search('zzzqqq');
      expect(getHome).toHaveBeenCalledTimes(1);
    });

    it('a shop without popular products is asked only once too', () => {
      getHome.and.callFake(() => of(home([])));
      start();
      search('zzzq');
      expect(getHome).toHaveBeenCalledTimes(1);
      expect(page.querySelector('[aria-labelledby="try-popular"]')).toBeNull();
    });

    it('a failed request does not break the page, and the next search without results tries again', () => {
      let failing = new Subject<unknown>();
      getHome.and.callFake(() => failing);
      const fixture = start();
      search('zzzq'); // still waiting: no second request
      expect(getHome).toHaveBeenCalledTimes(1);
      failing.error(new Error('500'));
      fixture.detectChanges();
      expect(page.querySelectorAll('.try-categories a').length).toBe(categories.length);
      expect(popular()).toEqual([]);
      expect(getHome).toHaveBeenCalledTimes(1); // it does not try again by itself

      failing = new Subject();
      search('zzzqq');
      failing.next(home([product(8, 'Kettle')]));
      failing.complete();
      fixture.detectChanges();
      expect(getHome).toHaveBeenCalledTimes(2);
      expect(popular()).toEqual(['Kettle']);
    });

    it('asks again after 5 minutes, so the prices do not get old', () => {
      const now = spyOn(Date, 'now').and.returnValue(1_000_000);
      start();
      now.and.returnValue(1_000_000 + 4 * 60_000);
      search('zzzq');
      expect(getHome).toHaveBeenCalledTimes(1);

      now.and.returnValue(1_000_000 + 5 * 60_000);
      getHome.and.callFake(() => of(home([product(9, 'Teapot')])));
      search('zzzqq');
      expect(getHome).toHaveBeenCalledTimes(2);
      expect(popular()).toEqual(['Teapot']);
    });

    it('is not asked for while there are results', () => {
      render({ search: 'lamp' });
      expect(getHome).not.toHaveBeenCalled();
    });
  });

  it('asks for the brands and "in stock" from the address (?brand=Nova&brand=Lite&in_stock=1)', () => {
    render({ brand: ['Nova', 'Lite', '', 'Nova'], in_stock: '1' });

    expect(asked[0].brand).toEqual(['Nova', 'Lite']); // empty ones and repeats are dropped
    expect(asked[0].in_stock).toBeTrue();
  });

  it('a brand checkbox and "In stock only" change the address', () => {
    const { page, fixture } = render({ brand: 'Nova' });

    const button = page.querySelector<HTMLButtonElement>('#filter-brand')!;
    expect(button.textContent!.trim()).toBe('Nova');
    // Screen readers hear the label and the choice: "Brand, Nova"
    expect(button.getAttribute('aria-labelledby')).toBe('filter-brand-label filter-brand-value');
    expect(page.querySelector('#filter-brand-list')!.getAttribute('aria-labelledby')).toBe('filter-brand-label');
    button.click();
    fixture.detectChanges();
    const boxes = [...page.querySelectorAll<HTMLInputElement>('#filter-brand-list input')];
    // "(3)" is for the eyes; screen readers hear ", 3 products"
    expect(boxes.map((box) => [box.closest('label')!.textContent!.replace(/\s+/g, ' ').trim(), box.checked])).toEqual([
      ['Lite (1), 1 product', false],
      ['Nova (3), 3 products', true],
    ]);
    expect(page.querySelector('.brand-count')!.getAttribute('aria-hidden')).toBe('true');

    boxes[0].click(); // Lite on
    expect(lastNavigation()).toEqual({ page: null, brand: ['Nova', 'Lite'] });
    boxes[1].click(); // Nova off: no brand left
    expect(lastNavigation()).toEqual({ page: null, brand: null });

    page.querySelector<HTMLInputElement>('.filter-stock input')!.click();
    expect(lastNavigation()).toEqual({ page: null, in_stock: '1' });
  });

  it('gives each brand and "In stock only" its own tag, counted on the phone button', () => {
    const { page, fixture } = render({ brand: ['Nova', 'Lite'], in_stock: '1' }, false);

    const tags = [...page.querySelectorAll<HTMLButtonElement>('.active-filters .ui-tag')];
    expect(tags.map((tag) => tag.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      'Remove filter: Nova',
      'Remove filter: Lite',
      'Remove filter: In stock only',
    ]);
    expect(page.querySelector('.filters-count')!.textContent!.trim()).toBe('3');

    tags[0].click();
    expect(lastNavigation()).toEqual({ page: null, brand: ['Lite'] });
    tags[2].click();
    expect(lastNavigation()).toEqual({ page: null, in_stock: null });
    fixture.nativeElement.remove();
  });

  it('after a tag\'s ✕ the focus goes to the tag that takes its place, not to the page', () => {
    const { page, fixture } = render({ brand: ['Nova', 'Lite'] });
    document.body.appendChild(fixture.nativeElement);
    // Like the real router: the new address arrives while the click is still being handled
    const addresses = [{ brand: ['Lite'] }, {}];
    navigate.and.callFake(() => {
      query.next(convertToParamMap(addresses.shift()!));
      return Promise.resolve(true);
    });

    page.querySelector<HTMLButtonElement>('.active-filters .ui-tag')!.click(); // Nova
    fixture.detectChanges();
    expect(document.activeElement!.textContent!.replace(/\s+/g, ' ').trim()).toBe('Remove filter: Lite');

    page.querySelector<HTMLButtonElement>('.active-filters .ui-tag')!.click(); // Lite, the last one
    fixture.detectChanges();
    expect(document.activeElement!.id).toBe('filter-category'); // back to the first filter
    fixture.nativeElement.remove();
  });

  it('the brand dropdown opens with its button and Escape closes it, back on the button', () => {
    const { page, fixture } = render({});
    document.body.appendChild(fixture.nativeElement);

    const button = page.querySelector<HTMLButtonElement>('#filter-brand')!;
    const list = page.querySelector<HTMLElement>('#filter-brand-list')!;
    expect(button.textContent!.trim()).toBe('All brands');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(list.hidden).toBeTrue();

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(list.hidden).toBeFalse();

    const first = list.querySelector<HTMLInputElement>('input')!;
    first.focus();
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(list.hidden).toBeTrue();
    expect(document.activeElement).toBe(button);

    // A click outside closes it too
    button.click();
    fixture.detectChanges();
    document.body.click();
    fixture.detectChanges();
    expect(list.hidden).toBeTrue();
    fixture.nativeElement.remove();
  });

  it('shows the brands as a plain list in the phone drawer', () => {
    const { page } = render({}, false);

    const dialog = page.querySelector('dialog')!;
    const group = [...dialog.querySelectorAll('fieldset.filter-group')].find(
      (set) => set.querySelector('legend')!.textContent!.trim() === 'Brand',
    )!;
    expect(group.querySelectorAll('input[type="checkbox"]').length).toBe(2);
    expect(dialog.querySelector('#filter-brand')).toBeNull(); // no dropdown in the drawer
  });

  it('hides the brand control completely when the shop has no brands', () => {
    brands = [];
    const { page } = render({});

    expect(page.querySelector('#filter-brand')).toBeNull();
    expect(page.querySelector('.brand-list')).toBeNull();
    expect(page.querySelector('.filter-stock input')).not.toBeNull(); // "In stock only" stays
  });

  it('shows the category as the title, the trail and the item count', () => {
    answer.total = 3;
    const { page } = render({ category: 'shirts' });

    expect(page.querySelector('h1')!.textContent!.trim()).toBe('Shirts');
    expect(page.querySelector('.page-head-subtitle')!.textContent!.trim()).toBe('3 products');
    const links = [...page.querySelectorAll<HTMLAnchorElement>('app-breadcrumbs a')];
    expect(links.map((a) => [a.textContent!.trim(), a.getAttribute('href')])).toEqual([
      ['Home', '/'],
      ['Products', '/product-page'],
      ['Fashion', '/product-page?category=fashion'],
    ]);
    expect(page.querySelector('[aria-current="page"]')!.textContent!.trim()).toBe('Shirts');
    expect(page.querySelectorAll('.card').length).toBe(2);
  });

  it('shows "Results for" a search word', () => {
    const { page } = render({ search: 'lamp' });

    expect(page.querySelector('h1')!.textContent!.trim()).toBe('Results for “lamp”');
  });

  it('shows each filter that is on as a tag that removes only itself', () => {
    const { page } = render({ search: 'lamp', category: 'shirts', min_price: '5', max_price: '50' });

    const tags = [...page.querySelectorAll<HTMLButtonElement>('.active-filters .ui-tag')];
    expect(tags.map((tag) => tag.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      'Remove filter: Shirts',
      'Remove filter: $5.00 to $50.00',
    ]);

    tags[0].click();
    expect(lastNavigation()).toEqual({ page: null, category: null });

    tags[1].click();
    expect(lastNavigation()).toEqual({ page: null, min_price: null, max_price: null });
  });

  it('"Clear filters" keeps the search word; on the empty screen it clears the search too', () => {
    const { page, fixture } = render({ search: 'lamp', category: 'shirts' });

    const clear = [...page.querySelectorAll<HTMLButtonElement>('.active-filters button')].at(-1)!;
    expect(clear.textContent!.trim()).toBe('Clear filters');
    clear.click();
    expect(lastNavigation()).toEqual({
      page: null,
      category: null,
      brand: null,
      in_stock: null,
      sort: null,
      min_price: null,
      max_price: null,
    });

    answer.products = [];
    fixture.componentInstance.loadProducts();
    fixture.detectChanges();
    (page.querySelector('.list-state .ui-btn') as HTMLButtonElement).click();
    expect(lastNavigation()).toEqual({
      page: null,
      category: null,
      brand: null,
      in_stock: null,
      sort: null,
      min_price: null,
      max_price: null,
      search: null,
    });
  });

  it('refuses a minimum above the maximum and marks both boxes', () => {
    const { page, fixture } = render({});
    const min = page.querySelector<HTMLInputElement>('#filter-min')!;
    const max = page.querySelector<HTMLInputElement>('#filter-max')!;
    min.value = '80';
    max.value = '10';
    page.querySelector<HTMLButtonElement>('.apply-price')!.click();
    fixture.detectChanges();

    expect(navigate).not.toHaveBeenCalled();
    expect(page.querySelector('#filter-price-error')!.textContent).toContain('cannot be higher');
    expect(min.getAttribute('aria-invalid')).toBe('true');
    expect(max.getAttribute('aria-describedby')).toBe('filter-price-error');
  });

  it('on a computer shows the filters in the bar, with no "Filters" button', () => {
    const { page } = render({});

    expect(page.querySelector('.filter-bar #filter-category')).not.toBeNull();
    expect(page.querySelector('.filters-button')).toBeNull();
    expect(page.querySelector('app-drawer')).toBeNull();
  });

  it('on a phone puts the filters in a drawer opened by "Filters", with the count of filters on', () => {
    const { page, fixture } = render({ category: 'shirts', min_price: '5' }, false);

    const button = page.querySelector<HTMLButtonElement>('.filters-button')!;
    expect(button.querySelector('.filters-count')!.textContent!.trim()).toBe('2');
    expect(button.querySelector('.visually-hidden')!.textContent!.trim()).toBe('2 filters on');
    expect(page.querySelector('.filter-bar #filter-category')).toBeNull();
    // the sort stays next to the button
    expect(page.querySelector('.filter-bar #filter-sort')).not.toBeNull();

    const dialog = page.querySelector('dialog')!;
    expect(dialog.open).toBeFalse();
    button.click();
    fixture.detectChanges();
    expect(dialog.open).toBeTrue();
    expect(dialog.querySelector('#filter-category')).not.toBeNull();
    expect(dialog.querySelector('.drawer-actions .ui-btn')!.textContent!.trim()).toBe('Show 2 products');
    dialog.close();
  });

  it('moves to another page through the address', () => {
    answer.total = 30;
    answer.lastPage = 3;
    const { page } = render({});

    const two = [...page.querySelectorAll<HTMLButtonElement>('app-pagination button')].find(
      (b) => b.textContent!.trim() === '2',
    )!;
    two.click();
    expect(lastNavigation()).toEqual({ page: 2 });
  });
});
