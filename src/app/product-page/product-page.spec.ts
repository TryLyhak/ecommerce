import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { BehaviorSubject, of } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { Category, Product, ProductFilters } from '../models/product.model';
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
  let navigate: jasmine.Spy;

  // wide = true: a computer screen (filters in the bar); false: a phone (filters in the drawer)
  const render = (params: Record<string, string>, wide = true) => {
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
            getProducts: (filters: ProductFilters) => {
              asked.push(filters);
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
    const fixture = TestBed.createComponent(ProductPage);
    fixture.detectChanges();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  const product = (id: number, name: string) => ({ id, name }) as Product;
  const lastNavigation = () => navigate.calls.mostRecent().args[1].queryParams;

  beforeEach(() => {
    answer = { products: [product(1, 'Lamp'), product(2, 'Mug')], total: 2, lastPage: 1 };
  });

  it('asks the server with the filters from the address, 12 per page', () => {
    render({ search: 'lamp', category: 'shirts', sort: 'price_desc', min_price: '5', max_price: '50', page: '2' });

    expect(asked).toEqual([
      { search: 'lamp', category: 'shirts', sort: 'price_desc', min_price: 5, max_price: 50, page: 2, per_page: 12 },
    ]);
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
    expect(lastNavigation()).toEqual({ page: null, category: null, sort: null, min_price: null, max_price: null });

    answer.products = [];
    fixture.componentInstance.loadProducts();
    fixture.detectChanges();
    (page.querySelector('.list-state .ui-btn') as HTMLButtonElement).click();
    expect(lastNavigation()).toEqual({
      page: null,
      category: null,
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
