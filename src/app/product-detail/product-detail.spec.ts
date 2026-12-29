import { Component, input, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { Product, ProductVariant } from '../models/product.model';
import { DeliveryZone } from '../models/address.model';
import { ProductCard } from '../product-card/product-card';
import { ProductReviews } from '../product-reviews/product-reviews';
import { CatalogService } from '../services/catalog.service';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { AuthService } from '../services/auth.service';
import { RecentlyViewedStore } from '../services/recently-viewed-store.service';
import { CompareStore } from '../services/compare-store.service';
import { DeliveryService } from '../services/delivery.service';
import { ProductDetail } from './product-detail';

// Stand-ins: these tests look at the product page, not at the cards or the review list
@Component({ selector: 'app-product-card', template: '<span class="card">{{ product().name }}</span>' })
class FakeCard {
  product = input.required<Product>();
}

@Component({ selector: 'app-product-reviews', template: '<section id="reviews" tabindex="-1">Reviews</section>' })
class FakeReviews {
  product = input.required<Product>();
  showTitle = input(true);
}

// One option of a variant
const size = (id: number, value: string) => ({
  attribute_id: 1, attribute: 'Size', attribute_km: null, value_id: id, value, value_km: null,
});
const colour = (id: number, value: string) => ({
  attribute_id: 2, attribute: 'Color', attribute_km: null, value_id: id, value, value_km: null,
});

// Like the "Asus G16" test product: M Black, L Black (on sale), M Red (sold out). L Red does not exist.
const variants: ProductVariant[] = [
  { id: 1, sku: 'M-BLK', price: null, sale_price: null, current_price: 1299, on_sale: false, stock_status: 'low_stock', options: [size(11, 'M'), colour(21, 'Black')] },
  { id: 2, sku: 'L-BLK', price: null, sale_price: 1039, current_price: 1039, on_sale: true, stock_status: 'in_stock', options: [size(12, 'L'), colour(21, 'Black')] },
  { id: 3, sku: 'M-RED', price: null, sale_price: null, current_price: 1299, on_sale: false, stock_status: 'out_of_stock', options: [size(11, 'M'), colour(22, 'Red')] },
];

const laptop = {
  id: 12,
  name: 'Asus G16',
  name_km: null,
  slug: 'asus-g16',
  description: 'A fast laptop.',
  description_km: null,
  brand: 'Asus',
  price: 1299,
  sale_price: null,
  current_price: 1299,
  on_sale: false,
  stock_status: 'in_stock',
  is_featured: false,
  has_variants: true,
  variants,
  main_image: null,
  category: { id: 3, parent_id: 1, name: 'Laptops', name_km: null, slug: 'laptops', description: null, image: null },
} as Product;

const zones: DeliveryZone[] = [
  { id: 1, name: 'Phnom Penh', name_km: null, fee: 1.5, free_delivery_min: 50, is_active: true, provinces: ['Phnom Penh'] },
  { id: 2, name: 'Provinces', name_km: null, fee: 3, free_delivery_min: null, is_active: true, provinces: ['Kandal', 'Takeo'] },
];

describe('Product page', () => {
  let fixture: ComponentFixture<ProductDetail>;
  let page: HTMLElement;
  let add: jasmine.Spy;

  const render = (product: Product = laptop) => {
    add = jasmine.createSpy('add').and.returnValue(of(null));
    TestBed.configureTestingModule({
      imports: [ProductDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ slug: product.slug })) } },
        {
          provide: CatalogService,
          useValue: {
            getProduct: () => of({ data: product, related: [] }),
            compareProducts: () =>
              of({ data: [{ ...product, specs: [{ name: 'Screen', name_km: null, value: '16 inch', value_km: null }] }] }),
          },
        },
        { provide: CartStore, useValue: { add, errorMessage: () => 'error' } },
        { provide: WishlistStore, useValue: { has: () => false } },
        { provide: AuthService, useValue: { isLoggedIn: () => false, user: () => null } },
        { provide: RecentlyViewedStore, useValue: { products: signal([]), record: () => undefined, load: () => of([]) } },
        { provide: CompareStore, useValue: { ids: signal([]) } },
        { provide: DeliveryService, useValue: { getZones: () => of(zones) } },
      ],
    });
    TestBed.overrideComponent(ProductDetail, {
      remove: { imports: [ProductCard, ProductReviews] },
      add: { imports: [FakeCard, FakeReviews] },
    });
    spyOn(window, 'scrollTo');
    fixture = TestBed.createComponent(ProductDetail);
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
  };

  const text = (selector: string) => page.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  // The radio button of one option ("M", "Red"...)
  const option = (label: string) =>
    Array.from(page.querySelectorAll<HTMLInputElement>('.option-pickers input[type=radio]')).find(
      (radio) => radio.closest('label')?.textContent?.includes(label),
    )!;
  const pick = (label: string) => {
    option(label).click();
    fixture.detectChanges();
  };
  const addButton = () => page.querySelector<HTMLButtonElement>('.add-btn')!;

  afterEach(() => document.documentElement.classList.remove('has-buy-bar'));

  it('shows the trail, the name, the price and one radio group per option', () => {
    render();

    expect(text('app-breadcrumbs')).toContain('Laptops');
    expect(text('h1')).toBe('Asus G16');
    expect(text('.detail-price .ui-price')).toBe('$1,299.00');

    const legends = Array.from(page.querySelectorAll('.option-pickers legend')).map((legend) => legend.textContent ?? '');
    expect(legends[0]).toContain('Size');
    expect(legends[1]).toContain('Color');
    expect(page.querySelectorAll('.option-pickers .colour-swatch').length).toBe(2); // Color gets swatches

    // Nothing chosen yet: the button says what is missing and jumps to it
    expect(addButton().textContent).toContain('Please choose: Size, Color');
    pick('L');
    expect(addButton().textContent).toContain('Please choose: Color');
    document.body.appendChild(page);
    addButton().click();
    expect((document.activeElement as HTMLInputElement).closest('fieldset')?.textContent).toContain('Color');
    page.remove();
  });

  it('shows the chosen variant price, the old price and the "-20%" pill', () => {
    render();
    pick('L');
    pick('Black');

    expect(text('.detail-price .ui-price')).toBe('$1,039.00');
    expect(text('.detail-price .ui-price-old')).toBe('$1,299.00');
    expect(text('.detail-price .ui-badge--sale')).toBe('-20%');
    expect(text('.detail-stock')).toContain('In stock');
  });

  it('adds the chosen variant with the chosen quantity', () => {
    render();
    pick('M');
    pick('Black');
    expect(text('.detail-stock')).toContain('Only a few left');

    const plus = page.querySelectorAll<HTMLButtonElement>('.qty-btn')[1];
    plus.click();
    plus.click();
    fixture.detectChanges();
    expect(text('.qty-value')).toBe('3');

    addButton().click();
    expect(add).toHaveBeenCalledWith(laptop, 3, variants[0]);
  });

  it('marks a sold-out choice but still lets it be picked, then says "Out of stock"', () => {
    render();
    pick('M');

    // M Red is out of stock: the swatch says so and can still be chosen (as before the redesign)
    expect(option('Red').disabled).toBeFalse();
    expect(option('Red').closest('label')?.textContent).toContain('Out of stock');

    pick('Red');
    expect(addButton().disabled).toBeTrue();
    expect(addButton().textContent).toContain('Out of stock');
  });

  it('keeps the old rules: a second click takes a choice away, an impossible pair keeps the new choice', () => {
    render();
    pick('L');
    pick('L'); // again: no size chosen any more
    expect(option('L').checked).toBeFalse();
    expect(fixture.componentInstance.selectedOptions()).toEqual({});

    pick('L');
    pick('Red'); // L Red does not exist: only Red stays
    expect(fixture.componentInstance.selectedOptions()).toEqual({ 2: 22 });
    expect(option('L').checked).toBeFalse();
    expect(option('Red').checked).toBeTrue();
  });

  it('opens Description first and fills Specifications and Delivery from the real data', () => {
    render();
    const sections = Array.from(page.querySelectorAll<HTMLDetailsElement>('.detail-sections details'));
    const titles = sections.map((section) => section.querySelector('summary')?.textContent?.trim());

    expect(titles).toEqual(['Description', 'Specifications', 'Delivery', 'Reviews']);
    expect(sections.map((section) => section.open)).toEqual([true, false, false, false]);
    expect(sections[1].textContent).toContain('16 inch');

    const delivery = sections[2].textContent?.replace(/\s+/g, ' ') ?? '';
    expect(delivery).toContain('We deliver to 3 provinces.');
    expect(delivery).toContain('Phnom Penh: $1.50, free on orders of $50.00 or more');
    expect(delivery).toContain('Provinces: $3.00');
    expect(delivery).not.toContain('Provinces: $3.00, free');
  });

  it('the rating link opens the Reviews section and moves focus there', () => {
    render({ ...laptop, reviews_count: 2, rating_average: 4.5 });
    const link = page.querySelector<HTMLAnchorElement>('.rating-link')!;
    link.click();

    const reviews = page.querySelector<HTMLElement>('#reviews')!;
    expect(reviews.closest('details')?.open).toBeTrue();
    expect(document.activeElement).toBe(reviews);
  });

  it('shows the phone buy bar only while the real button is out of sight, and makes room for it', () => {
    render();
    expect(page.querySelector('.buy-bar')).toBeNull();

    fixture.componentInstance.buyBarVisible.set(true);
    fixture.detectChanges();
    expect(text('.buy-bar .ui-price')).toBe('$1,299.00');
    expect(text('.buy-bar button')).toBe('Please choose: Size, Color');
    expect(document.documentElement.classList).toContain('has-buy-bar');

    fixture.destroy();
    expect(document.documentElement.classList).not.toContain('has-buy-bar');
  });

  it('a product whose options are all switched off: "Out of stock", never an empty "Please choose:"', () => {
    render({ ...laptop, variants: [] });
    expect(addButton().textContent?.trim()).toBe('Out of stock');
    expect(addButton().disabled).toBeTrue();
    expect(text('.detail-stock')).toContain('Out of stock');
    fixture.componentInstance.buyBarVisible.set(true);
    fixture.detectChanges();
    expect(text('.buy-bar button')).toBe('Out of stock');
  });

  it('small phones: a long "Please choose" stays inside the bar and never covers the price', () => {
    const long = (value: ProductVariant) => ({
      ...value,
      options: value.options.map((option) => ({ ...option, attribute: `${option.attribute} and connection type` })),
    });
    render({ ...laptop, variants: variants.map(long) });
    fixture.componentInstance.buyBarVisible.set(true);
    fixture.detectChanges();
    document.body.appendChild(page);
    const bar = page.querySelector<HTMLElement>('.buy-bar')!;
    Object.assign(bar.style, { display: 'flex', width: '320px', right: 'auto', boxSizing: 'border-box' });
    const button = bar.querySelector('button')!;
    const price = bar.querySelector('.ui-price')!.getBoundingClientRect();
    expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(bar.getBoundingClientRect().right);
    expect(button.getBoundingClientRect().left).toBeGreaterThanOrEqual(price.right);
    page.remove();
  });

  describe('the flash sale ends, but the new price cannot load', () => {
    const end = (status: number) => {
      render();
      spyOn(TestBed.inject(CatalogService), 'getProduct').and.returnValue(throwError(() => new HttpErrorResponse({ status })));
      fixture.componentInstance.refreshPrices();
      fixture.detectChanges();
    };

    for (const status of [0, 500]) {
      it(`answer ${status}: warns beside the price that it may be old, until "Try again" works`, () => {
        end(status);
        expect(text('.price-warning')).toContain('The price shown may be old');
        expect(text('.detail-name')).toBe('Asus G16');
        fixture.componentInstance.buyBarVisible.set(true);
        fixture.detectChanges();
        expect(page.querySelector('.buy-bar .ui-price')).toBeNull(); // no old price without its warning

        const answer = { data: { ...laptop, current_price: 1499 }, related: [] };
        (TestBed.inject(CatalogService).getProduct as jasmine.Spy).and.returnValue(of(answer));
        page.querySelector<HTMLButtonElement>('.price-retry')!.click();
        fixture.detectChanges();
        expect(page.querySelector('.price-warning')).toBeNull();
        expect(text('.buy-bar .ui-price')).toBe('$1,499.00');
      });
    }

    it('the product was hidden meanwhile: shows "not found"', () => {
      end(404);
      expect(page.querySelector('.detail-name')).toBeNull();
      expect(page.querySelector('app-empty-state')).not.toBeNull();
    });
  });
});
