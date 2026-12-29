import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Observable, Subject, of, throwError } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { environment } from '../../environments/environment';
import { FlashSale, HomeSections, Product } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { Home } from './home';

// A stand-in for the real product card: these tests only look at the sections
@Component({ selector: 'app-product-card', template: '<span class="card">{{ product().name }}</span>' })
class FakeCard {
  product = input.required<Product>();
}

const product = (id: number, name: string) => ({ id, name }) as Product;

describe('Home sections', () => {
  let answer: () => Observable<HomeSections>;
  let calls: number;

  let recent: Product[] = [];

  const render = () => {
    calls = 0;
    TestBed.configureTestingModule({
      imports: [Home, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(), // the language service behind the Khmer names needs it
        provideHttpClientTesting(),
        {
          provide: CatalogService,
          useValue: {
            getHome: () => (calls++, answer()),
            getActiveFlashSales: () => of([]),
            lookupProducts: () => of({ data: recent, missing: [] }),
          },
        },
      ],
    });
    TestBed.overrideComponent(Home, { remove: { imports: [ProductCard] }, add: { imports: [FakeCard] } });
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  const titles = (page: HTMLElement) => [...page.querySelectorAll('.ui-section-head h2')].map((h) => h.textContent!.trim());

  it('shows Categories, Recommended (featured) and New arrivals in that order, and hides an empty one', () => {
    answer = () =>
      of({
        banners: [],
        featured: [product(1, 'Lamp')],
        new_arrivals: [product(2, 'Mug'), product(1, 'Lamp')],
        best_sellers: [],
        categories: [
          { id: 5, name: 'Phones', name_km: 'ទូរស័ព្ទ', slug: 'phones', product_count: 3 },
          { id: 6, name: 'Cases', name_km: null, slug: 'cases', product_count: 1 },
        ],
      });
    const page = render();

    // Best sellers ("Trending now") is empty, so it is hidden
    expect(titles(page)).toEqual(['Shop by category', 'Recommended for you', 'New arrivals']);
    expect(page.querySelectorAll('section#home-newArrivals .card').length).toBe(2);
    // Every section has "View all"
    expect(page.querySelectorAll('.ui-section-head .view-all').length).toBe(3);

    const links = [...page.querySelectorAll<HTMLAnchorElement>('.category-link')];
    expect(links.map((a) => a.textContent!.replace(/\s+/g, ' ').trim())).toEqual(['Phones 3 products', 'Cases 1 product']);
    expect(links[0].getAttribute('href')).toBe('/product-page?category=phones');
  });

  it('shows one full row of 5, and New arrivals does not repeat a product shown above it', () => {
    const many = (...ids: number[]) => ids.map((id) => product(id, `P${id}`));
    const names = (page: HTMLElement, id: string) =>
      [...page.querySelectorAll(`section#${id} .card`)].map((card) => card.textContent!.trim());
    answer = () =>
      of({ banners: [], featured: many(1, 2, 3, 4, 5, 6), new_arrivals: many(1, 7, 2, 8, 9, 10, 11), best_sellers: [], categories: [] });
    const page = render();

    expect(names(page, 'home-featured')).toEqual(['P1', 'P2', 'P3', 'P4', 'P5']);
    expect(names(page, 'home-newArrivals')).toEqual(['P7', 'P8', 'P9', 'P10', 'P11']);
  });

  it('a small shop: repeats a product rather than leaving New arrivals nearly empty', () => {
    answer = () =>
      of({ banners: [], featured: [product(1, 'Lamp')], new_arrivals: [product(1, 'Lamp')], best_sellers: [], categories: [] });
    expect(render().querySelectorAll('section#home-newArrivals .card').length).toBe(1);
  });

  it('hides the "Fresh in the shop" tile when it would be alone in the row', () => {
    answer = () => of({ banners: [], featured: [], new_arrivals: [product(2, 'Mug')], best_sellers: [], categories: [] });
    expect(render().querySelector('.tile')).toBeNull();
  });

  it('builds the promo tiles from real data only: no flash tile without a running sale', () => {
    answer = () =>
      of({ banners: [], featured: [], new_arrivals: [product(2, 'Mug')], best_sellers: [product(1, 'Lamp')], categories: [] });
    const page = render();

    const tiles = [...page.querySelectorAll('.tile')];
    expect(tiles.map((tile) => tile.querySelector('.tile-title')!.textContent!.trim())).toEqual([
      'Fresh in the shop',
      "Our customers' favourites",
    ]);
    // "Best sellers" in the header jumps to the Trending now section
    expect(page.querySelector('section#home-bestSellers h2')!.textContent!.trim()).toBe('Trending now');
  });

  it('shows "Up to -X%" on the flash tile, worked out from the sale\'s own products', () => {
    const sale = {
      id: 4,
      name: 'Rain sale',
      description: null,
      starts_at: '',
      ends_at: new Date(Date.now() + 3_600_000).toISOString(),
      products: [
        { ...product(1, 'Lamp'), price: 20, current_price: 15 }, // -25%
        { ...product(2, 'Mug'), price: 10, current_price: 6 }, // -40%
      ],
    };
    answer = () => of({ banners: [], featured: [product(1, 'Lamp')], new_arrivals: [], best_sellers: [], categories: [] });
    TestBed.configureTestingModule({});
    TestBed.overrideProvider(CatalogService, {
      useValue: { getHome: () => answer(), getActiveFlashSales: () => of([sale]), lookupProducts: () => of({ data: [], missing: [] }) },
    });
    const page = render();

    expect(page.querySelector('.tile--flash .tile-title')!.textContent!.trim()).toBe('Up to -40%');
  });

  it('shows the "nothing yet" message when no section has a product', () => {
    answer = () => of({ banners: [], featured: [], new_arrivals: [], best_sellers: [], categories: [] });
    const page = render();

    expect(page.querySelector('.empty-title')?.textContent).toContain('New finds are on the way');
    expect(titles(page)).toEqual([]);
  });

  it('shows an error with "Try again", which asks again', () => {
    answer = () => throwError(() => new Error('offline'));
    const page = render();

    expect(page.querySelector('[role=alert]')?.textContent).toContain("We couldn't load the products");
    answer = () => of({ banners: [], featured: [product(1, 'Lamp')], new_arrivals: [], best_sellers: [], categories: [] });
    (page.querySelector('[role=alert] .ui-btn') as HTMLButtonElement).click();
    expect(calls).toBe(2);
  });
});

describe('Home: recently viewed', () => {
  const key = 'scott_recently_viewed';
  afterEach(() => localStorage.removeItem(key));

  it('shows the visitor\'s recently viewed products last, and Clear hides them', () => {
    const time = new Date().toISOString();
    localStorage.setItem(key, JSON.stringify([{ id: 3, viewed_at: time }, { id: 1, viewed_at: time }]));
    TestBed.configureTestingModule({
      imports: [Home, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CatalogService,
          useValue: {
            getHome: () => of({ banners: [], featured: [product(1, 'Lamp')], new_arrivals: [], best_sellers: [], categories: [] }),
            getActiveFlashSales: () => of([]),
            lookupProducts: (ids: number[]) => of({ data: ids.map((id) => product(id, `Viewed ${id}`)), missing: [] }),
          },
        },
      ],
    });
    TestBed.overrideComponent(Home, { remove: { imports: [ProductCard] }, add: { imports: [FakeCard] } });
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const titles = [...page.querySelectorAll('.ui-section-head h2')].map((h) => h.textContent!.trim());
    expect(titles[titles.length - 1]).toBe('Recently viewed');
    const section = page.querySelector('section[aria-labelledby="home-recentlyViewed"]')!;
    expect([...section.querySelectorAll('.card')].map((c) => c.textContent)).toEqual(['Viewed 3', 'Viewed 1']);

    (section.querySelector('.ui-section-head button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(page.querySelector('section[aria-labelledby="home-recentlyViewed"]')).toBeNull();
    expect(localStorage.getItem(key)).toBeNull();
  });
});

describe('Home: a flash sale ends while someone is reading', () => {
  const sections = (name: string): HomeSections => ({ banners: [], featured: [product(1, name)], new_arrivals: [], best_sellers: [], categories: [] });

  const setup = () => {
    const homes: Subject<HomeSections>[] = [];
    let salesCalls = 0;
    TestBed.configureTestingModule({
      imports: [Home, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CatalogService,
          useValue: {
            getHome: () => homes[homes.push(new Subject<HomeSections>()) - 1],
            getActiveFlashSales: () => (salesCalls++, of([])),
            lookupProducts: () => of({ data: [], missing: [] }),
          },
        },
      ],
    });
    TestBed.overrideComponent(Home, { remove: { imports: [ProductCard] }, add: { imports: [FakeCard] } });
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    homes[0].next(sections('$5 lamp'));
    fixture.detectChanges();
    return { fixture, homes, page: fixture.nativeElement as HTMLElement, salesCalls: () => salesCalls };
  };

  it('keeps the page on screen while the new prices load, then shows them', () => {
    const { fixture, homes, page } = setup();
    fixture.componentInstance.onFlashSaleEnded();
    fixture.detectChanges();
    expect(page.querySelector('.card')?.textContent).toBe('$5 lamp');
    expect(page.querySelector('.skeleton-card')).toBeNull();
    homes[1].next(sections('$9 lamp'));
    fixture.detectChanges();
    expect(page.querySelector('.card')?.textContent).toBe('$9 lamp');
  });

  it('loads once for countdowns that end together, and again for a sale that ends later', async () => {
    const { fixture, homes, salesCalls } = setup();
    fixture.componentInstance.onFlashSaleEnded();
    fixture.componentInstance.onFlashSaleEnded();
    fixture.componentInstance.onFlashSaleEnded();
    expect([homes.length, salesCalls()]).toEqual([2, 2]); // the first load + one reload
    await new Promise((resolve) => setTimeout(resolve, 5));
    fixture.componentInstance.onFlashSaleEnded(); // another sale, while the first answer is still on its way
    expect(homes.length).toBe(3);
  });

  it('never keeps the old sale prices when the new ones cannot load: it offers Try again', () => {
    const { fixture, homes, page } = setup();
    fixture.componentInstance.onFlashSaleEnded();
    homes[1].error(new Error('offline'));
    fixture.detectChanges();
    expect(page.querySelector('.card')).toBeNull();
    expect(page.querySelector('[role=alert] .ui-btn')).not.toBeNull();
  });
});

// "Top deals" (/#deals) and "Best sellers" (/#home-bestSellers) in the header and the footer
describe('Home opened with a link to one of its sections', () => {
  const setup = (fragment: string | null, scrolled = 0) => {
    const home = new Subject<HomeSections>();
    const sales = new Subject<FlashSale[]>();
    TestBed.configureTestingModule({
      imports: [Home, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { fragment } } },
        {
          provide: CatalogService,
          useValue: { getHome: () => home, getActiveFlashSales: () => sales, lookupProducts: () => of({ data: [], missing: [] }) },
        },
      ],
    });
    TestBed.overrideComponent(Home, { remove: { imports: [ProductCard] }, add: { imports: [FakeCard] } });
    const scroller = TestBed.inject(ViewportScroller);
    const jump = spyOn(scroller, 'scrollToAnchor');
    spyOn(scroller, 'getScrollPosition').and.returnValue([0, scrolled]);
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const answerHome = () => {
      home.next({ banners: [], featured: [], new_arrivals: [], best_sellers: [product(1, 'Lamp')], categories: [] });
      fixture.detectChanges();
    };
    const answerSales = () => {
      sales.next([]);
      fixture.detectChanges();
    };
    return { fixture, jump, sales, answerHome, answerSales };
  };

  it('jumps there once, after the sections AND the flash sales are on the page', () => {
    const { jump, answerHome, answerSales } = setup('home-bestSellers');
    answerHome();
    expect(jump).not.toHaveBeenCalled(); // the flash sales can still move everything down
    answerSales();
    expect(jump.calls.allArgs()).toEqual([['home-bestSellers']]);

    answerHome(); // a later reload does not pull the visitor back
    expect(jump).toHaveBeenCalledTimes(1);
  });

  it('also jumps when the flash sales cannot be loaded', () => {
    const { fixture, jump, sales, answerHome } = setup('home-bestSellers');
    answerHome();
    sales.error(new Error('500'));
    fixture.detectChanges();
    expect(jump).toHaveBeenCalledTimes(1);
  });

  it('stays where it is without a section in the address, or when the visitor already scrolled', () => {
    const plain = setup(null);
    plain.answerHome();
    plain.answerSales();
    expect(plain.jump).not.toHaveBeenCalled();

    TestBed.resetTestingModule();
    const { jump, answerHome, answerSales } = setup('deals', 300);
    answerHome();
    answerSales();
    expect(jump).not.toHaveBeenCalled();
  });
});

describe('CatalogService lookup and home', () => {
  it('asks for the products by id, joined with commas, and for the home sections', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const http = TestBed.inject(HttpTestingController);
    const catalog = TestBed.inject(CatalogService);

    let missing: number[] = [];
    catalog.lookupProducts([8, 3, 5]).subscribe((response) => (missing = response.missing));
    http.expectOne(`${environment.apiUrl}/products/lookup?ids=8,3,5`).flush({ data: [], missing: [5] });
    expect(missing).toEqual([5]);

    let featured = 0;
    catalog.getHome().subscribe((home) => (featured = home.featured.length));
    http.expectOne(`${environment.apiUrl}/home`).flush({ data: { banners: [], featured: [{ id: 1 }], new_arrivals: [], best_sellers: [], categories: [] } });
    expect(featured).toBe(1);
    http.verify();
  });
});
