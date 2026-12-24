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

  const cartButton = (card: HTMLElement) => card.querySelector<HTMLElement>('.card-buy .ui-square-btn');

  it('has a square cart button named "Add T-shirt to cart" for a product without options', () => {
    const card = render(product());

    const button = cartButton(card)!;
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('aria-label')).toBe('Add T-shirt to cart');
  });

  it('turns the cart button into a "Choose options" link to the product page for a product with options', () => {
    const card = render(product({ has_variants: true }));

    const link = cartButton(card)!;
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('aria-label')).toBe('Choose options for T-shirt');
    expect(link.getAttribute('href')).toBe('/product/t-shirt');
  });

  it('makes the name the link, and keeps the photo link out of the Tab order', () => {
    const card = render(product());

    expect(card.querySelector('.ui-pcard-name a')!.getAttribute('href')).toBe('/product/t-shirt');
    expect(card.querySelector('.card-photo')!.getAttribute('tabindex')).toBe('-1');
  });

  // The server sends the cheapest active option's prices on the product itself
  it('shows "From" the price the server gives for the cheapest option', () => {
    const card = render(product({ has_variants: true, price: 15, current_price: 15, on_sale: false }));

    expect(card.querySelector('.ui-price')?.textContent?.trim()).toBe('From $15.00');
    expect(card.querySelector('.ui-price-old')).toBeNull();
    expect(card.querySelector('.ui-pcard-sale')).toBeNull();
  });

  it('crosses out the normal price and shows the "-27%" pill when the cheapest option is on sale', () => {
    const card = render(product({ has_variants: true, price: 11, sale_price: 8, current_price: 8, on_sale: true }));

    expect(card.querySelector('.ui-price')?.textContent?.trim()).toBe('From $8.00');
    expect(card.querySelector('s.ui-price-old')?.textContent?.trim()).toBe('$11.00');
    expect(card.querySelector('.ui-pcard-sale')?.textContent?.trim()).toBe('-27%');
  });

  it('shows the normal price for a product without options', () => {
    const card = render(product({ current_price: 9.5 }));

    expect(card.querySelector('.ui-price')?.textContent?.trim()).toBe('$9.50');
  });

  it('puts the brand on the category line ("Nova · Phones") only when there is one', () => {
    const phones = { id: 4, name: 'Phones', name_km: null, slug: 'phones' } as Product['category'];
    const line = (card: HTMLElement) => card.querySelector<HTMLElement>('.ui-pcard-category');

    const branded = line(render(product({ brand: 'Nova', category: phones })))!;
    expect(branded.textContent!.replace(/\s+/g, ' ').trim()).toBe('Nova · , Phones'); // "·" hidden from screen readers, ", " only for them
    expect(branded.querySelector('[aria-hidden="true"]')!.textContent).toBe(' · ');
    expect(branded.classList).toContain('ui-pcard-category--brand'); // one line, never wraps
    expect(branded.getAttribute('title')).toBe('Nova · Phones'); // the whole text when it is cut off

    const plain = line(render(product({ category: phones })))!;
    expect(plain.textContent!.trim()).toBe('Phones');
    expect(plain.classList).not.toContain('ui-pcard-category--brand');
  });

  it('shows stars only when the product has reviews', () => {
    expect(render(product()).querySelector('app-star-rating')).toBeNull();
    expect(render(product({ reviews_count: 3, rating_average: 4.5 })).querySelector('app-star-rating')).not.toBeNull();
  });

  it('says "Out of stock" instead of a cart button when nothing is left', () => {
    const card = render(product({ has_variants: true, stock_status: 'out_of_stock' }));

    expect(cartButton(card)).toBeNull();
    expect(card.querySelector('.card-out')?.textContent?.trim()).toBe('Out of stock');
  });
});
