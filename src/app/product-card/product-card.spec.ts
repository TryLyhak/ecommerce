import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Product } from '../models/product.model';
import { translocoTesting } from '../../testing/transloco-testing';
import { ProductCard } from './product-card';

function product(overrides: Partial<Product> = {}): Product {
  return {
    id: 3,
    name: 'T-shirt',
    name_km: null,
    slug: 't-shirt',
    description: null,
    description_km: null,
    brand: null,
    price: 12,
    sale_price: null,
    current_price: 12,
    on_sale: false,
    stock_status: 'in_stock',
    is_featured: false,
    main_image: null,
    ...overrides,
  };
}

describe('ProductCard', () => {
  // Draws the card for one product and returns its HTML element
  const render = (item: Product): HTMLElement => {
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', item);
    fixture.detectChanges();
    return fixture.nativeElement;
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductCard, translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('shows "Add to cart" for a product without options', () => {
    const card = render(product());

    expect(card.querySelector('button.add-button')?.textContent).toContain('Add to cart');
    expect(card.querySelector('a.add-button')).toBeNull();
  });

  it('links to the product page for a product with options', () => {
    const card = render(product({ has_variants: true }));
    const link = card.querySelector<HTMLAnchorElement>('a.add-button');

    expect(link?.textContent).toContain('Choose your options');
    expect(link?.getAttribute('href')).toBe('/product/t-shirt');
    expect(card.querySelector('button.add-button')).toBeNull();
  });

  it('shows "From" the cheapest active option, without a crossed-out price', () => {
    const option = (id: number, current_price: number, is_active = true) => ({
      id,
      sku: `TS-${id}`,
      price: current_price,
      sale_price: null,
      current_price,
      on_sale: false,
      stock_status: 'in_stock' as const,
      is_active,
      options: [],
    });
    const card = render(
      product({
        has_variants: true,
        price: 12,
        on_sale: true, // even then: no old price next to "From"
        variants: [option(1, 20), option(2, 15), option(3, 5, false)], // the $5 one is switched off
      }),
    );

    expect(card.querySelector('.price')?.textContent?.trim()).toBe('From $15.00');
    expect(card.querySelector('.old-price')).toBeNull();
  });

  it('shows the normal price for a product without options', () => {
    const card = render(product({ current_price: 9.5 }));

    expect(card.querySelector('.price')?.textContent?.trim()).toBe('$9.50');
  });

  it('still says "Out of stock" when no option is left', () => {
    const card = render(product({ has_variants: true, stock_status: 'out_of_stock' }));

    expect(card.querySelector('button.add-button')?.hasAttribute('disabled')).toBeTrue();
    expect(card.querySelector('a.add-button')).toBeNull();
  });
});
