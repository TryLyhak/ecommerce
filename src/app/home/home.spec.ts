import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Observable, of, throwError } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { environment } from '../../environments/environment';
import { HomeSections, Product } from '../models/product.model';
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

  const titles = (page: HTMLElement) => [...page.querySelectorAll('.section-title')].map((h) => h.textContent!.trim());

  it('shows Featured, Categories, New arrivals and Best sellers in that order, and hides an empty one', () => {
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

    expect(titles(page)).toEqual(['Featured products', 'Shop by category', 'New arrivals']);
    expect(page.querySelectorAll('section[aria-labelledby="home-newArrivals"] .card').length).toBe(2);

    const links = [...page.querySelectorAll<HTMLAnchorElement>('.category-link')];
    expect(links.map((a) => a.textContent!.replace(/\s+/g, ' ').trim())).toEqual(['Phones 3 products', 'Cases 1 product']);
    expect(links[0].getAttribute('href')).toBe('/product-page?category=phones');
  });

  it('shows the "nothing yet" message when no section has a product', () => {
    answer = () => of({ banners: [], featured: [], new_arrivals: [], best_sellers: [], categories: [] });
    const page = render();

    expect(page.querySelector('.home-state h2')?.textContent).toContain('New finds are on the way');
    expect(titles(page)).toEqual([]);
  });

  it('shows an error with "Try again", which asks again', () => {
    answer = () => throwError(() => new Error('offline'));
    const page = render();

    expect(page.querySelector('[role=alert]')?.textContent).toContain("We couldn't load the products");
    answer = () => of({ banners: [], featured: [product(1, 'Lamp')], new_arrivals: [], best_sellers: [], categories: [] });
    (page.querySelector('.state-button') as HTMLButtonElement).click();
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

    const titles = [...page.querySelectorAll('.section-title')].map((h) => h.textContent!.trim());
    expect(titles[titles.length - 1]).toBe('Recently viewed');
    const section = page.querySelector('section[aria-labelledby="home-recentlyViewed"]')!;
    expect([...section.querySelectorAll('.card')].map((c) => c.textContent)).toEqual(['Viewed 3', 'Viewed 1']);

    (section.querySelector('.clear-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(page.querySelector('section[aria-labelledby="home-recentlyViewed"]')).toBeNull();
    expect(localStorage.getItem(key)).toBeNull();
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
