import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { asapScheduler, observeOn, of } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { Product } from '../models/product.model';
import { CatalogService } from '../services/catalog.service';
import { CompareStore } from '../services/compare-store.service';
import { Compare } from './compare';

const laptop = {
  id: 1,
  name: 'Asus G16',
  slug: 'asus-g16',
  price: 1299,
  current_price: 1299,
  on_sale: false,
  stock_status: 'in_stock',
  has_variants: true,
  brand: 'Asus',
  main_image: null,
  category: { id: 1, name: 'Laptops', name_km: 'កុំព្យូទ័រ' },
  options: [{ id: 1, name: 'Storage', name_km: null, slug: 'storage', values: [{ id: 1, value: '512 GB', value_km: null }, { id: 2, value: '1 TB', value_km: null }] }],
  specs: [
    { name: 'Screen', name_km: 'អេក្រង់', value: '16 inch', value_km: null },
    { name: 'Weight', name_km: null, value: '2.5 kg', value_km: null },
  ],
} as unknown as Product;

const ultrabook = {
  ...laptop,
  id: 2,
  name: 'UltraBook Air 14',
  slug: 'ultrabook-air-14',
  current_price: 999,
  has_variants: false,
  stock_status: 'out_of_stock',
  options: [],
  specs: [{ name: 'screen', name_km: null, value: '14 inch', value_km: null }, { name: 'Weight', name_km: null, value: '2.5 kg', value_km: null }],
} as unknown as Product;

describe('Compare page', () => {
  const ids = signal<number[]>([1, 2]);
  let removed: number[] = [];

  const render = async (products: Product[], missing: number[] = []) => {
    removed = [];
    ids.set(products.map((p) => p.id).concat(missing));
    TestBed.configureTestingModule({
      imports: [Compare, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CatalogService,
          useValue: {
            // Like the server: only the ids asked for, in that order
            compareProducts: (asked: number[]) =>
              of({
                data: asked.map((id) => products.find((p) => p.id === id)).filter((p) => !!p),
                missing: asked.filter((id) => missing.includes(id)),
              }).pipe(observeOn(asapScheduler)), // answers a moment later, like a real request
          },
        },
        {
          provide: CompareStore,
          useValue: {
            ids,
            forget: jasmine
              .createSpy('forget')
              .and.callFake((gone: number[]) => gone.length > 0 && ids.update((list) => list.filter((x) => !gone.includes(x)))),
            remove: (id: number) => {
              removed.push(id);
              ids.update((list) => list.filter((x) => x !== id));
              return of(null);
            },
            clear: () => of(null),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(Compare);
    fixture.detectChanges();
    await settle(fixture);
    return fixture;
  };

  // Waits for the fake answer, then lets Angular update the page
  const settle = async (fixture: { detectChanges: () => void; whenStable: () => Promise<unknown> }) => {
    for (let i = 0; i < 2; i++) {
      fixture.detectChanges();
      await fixture.whenStable();
    }
    fixture.detectChanges();
  };

  // [label, cells...] for every row
  const table = (page: HTMLElement) => {
    // Each table row (display: contents) holds its row name and its values
    const items = [...page.querySelectorAll('.compare-grid > .compare-row > .row-label, .compare-grid > .compare-row > .cell:not(.head)')];
    const rows: string[][] = [];
    for (const item of items) {
      if (item.classList.contains('row-label')) {
        rows.push([item.textContent!.trim()]);
      } else {
        rows[rows.length - 1].push(item.textContent!.trim());
      }
    }
    return rows;
  };

  it('shows the products side by side, with the same specs on one row and "—" when missing', async () => {
    const fixture = await render([laptop, ultrabook]);
    const page = fixture.nativeElement as HTMLElement;

    expect([...page.querySelectorAll('.head-name')].map((a) => a.textContent!.trim())).toEqual(['Asus G16', 'UltraBook Air 14']);
    expect(page.querySelectorAll('.stock-badge.out').length).toBe(1); // out of stock: shown with its label
    expect(page.querySelector('.head-price')?.textContent).toContain('From $1,299.00');

    expect(table(page)).toEqual([
      ['Category', 'Laptops', 'Laptops'],
      ['Brand', 'Asus', 'Asus'],
      ['Storage', '512 GB, 1 TB', '—'],
      ['Screen', '16 inch', '14 inch'],
      ['Weight', '2.5 kg', '2.5 kg'],
    ]);
    // Rows whose values differ are marked
    const labels = [...page.querySelectorAll('.row-label')];
    expect(labels.filter((l) => l.classList.contains('differs')).map((l) => l.textContent!.trim())).toEqual(['Storage', 'Screen']);
  });

  it('removes a product from the table and forgets products no longer for sale', async () => {
    const fixture = await render([laptop, ultrabook], [7]);
    const page = fixture.nativeElement as HTMLElement;
    expect(TestBed.inject(CompareStore).forget).toHaveBeenCalledWith([7]);

    (page.querySelector('[aria-label="Remove Asus G16 from the comparison"]') as HTMLButtonElement).click();
    await settle(fixture);
    expect(removed).toEqual([1]);
    expect([...page.querySelectorAll('.head-name')].map((a) => a.textContent!.trim())).toEqual(['UltraBook Air 14']);
    expect(page.textContent).toContain('Add another product');
  });

  it('shows how to start when the list is empty', async () => {
    const page = (await render([])).nativeElement as HTMLElement;
    expect(page.querySelector('.empty-box')?.textContent).toContain('Nothing to compare yet. Add up to 4 products');
  });
});
