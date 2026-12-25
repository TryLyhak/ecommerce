import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { STOCK_REASONS, StockFilters, StockMovement } from '../../models/stock.model';
import { AdminStockService } from '../../services/admin-stock.service';
import { AuthService } from '../../services/auth.service';
import { AdminStock } from './admin-stock';

function movement(overrides: Partial<StockMovement>): StockMovement {
  return {
    id: 1,
    product: { id: 4, name: 'Wireless Earbuds', name_km: null, sku: 'WE-01' },
    variant_id: null,
    variant_label: null,
    change: -2,
    quantity_before: 10,
    quantity_after: 8,
    reason: 'order_placed',
    note: null,
    order: { id: 12, order_number: 'SS-20261213-AAAAAA' },
    staff: null,
    created_at: '2026-12-13T03:00:00Z',
    ...overrides,
  };
}

describe('AdminStock page', () => {
  let sentFilters: StockFilters[];

  const render = (rows: StockMovement[], query: Record<string, string> = {}) => {
    sentFilters = [];
    TestBed.configureTestingModule({
      imports: [AdminStock, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: new BehaviorSubject(convertToParamMap(query)) },
        },
        {
          provide: AdminStockService,
          useValue: {
            list: (filters: StockFilters) => {
              sentFilters.push(filters);
              return of({ data: rows, meta: { current_page: 1, last_page: 1, per_page: 25, total: rows.length } });
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminStock);
    fixture.detectChanges();
    return fixture;
  };

  const cells = (fixture: { nativeElement: HTMLElement }, row: number) =>
    [...fixture.nativeElement.querySelectorAll('tbody tr')[row].querySelectorAll('td')].map((cell) =>
      cell.textContent!.replace(/\s+/g, ' ').trim(),
    );

  it('shows each change with its sign, before and after, the reason and who did it', () => {
    const fixture = render([
      movement({ id: 1 }),
      movement({
        id: 2,
        change: 5,
        quantity_before: 8,
        quantity_after: 13,
        reason: 'manual_adjust',
        note: 'Delivery from the supplier',
        order: null,
        staff: { id: 3, name: 'Dara' },
        variant_label: 'M / Black',
      }),
    ]);

    const first = cells(fixture, 0);
    expect(first[2]).toBe('-2');
    expect(first[3]).toBe('10 →, 8'); // the comma is for screen readers only
    expect(first[4]).toContain('Order placed');
    expect(first[4]).toContain('SS-20261213-AAAAAA');
    expect(first[5]).toBe('Order');

    const second = cells(fixture, 1);
    expect(second[1]).toContain('M / Black');
    expect(second[2]).toBe('+5');
    expect(second[4]).toContain('Changed by hand');
    expect(second[4]).toContain('Delivery from the supplier');
    expect(second[5]).toBe('Dara');

    const change = fixture.nativeElement.querySelectorAll('.change');
    expect(change[0].classList).toContain('down');
    expect(change[1].classList).toContain('up');
    expect(fixture.nativeElement.querySelector('.count-text').textContent.trim()).toBe('2 changes');
  });

  it('knows the reasons for a returned order and a deleted option', () => {
    // The API (StockService::REASONS) can send these two since Batch 2
    expect([...STOCK_REASONS] as string[]).toEqual(jasmine.arrayContaining(['order_returned', 'variant_deleted']));
  });

  it('has a label for every reason', () => {
    const fixture = render([]);
    const options = [...fixture.nativeElement.querySelectorAll('select option')].map((option: Element) =>
      option.textContent!.trim(),
    );
    expect(options.length).toBe(STOCK_REASONS.length + 1);
    for (const text of options) {
      expect(text).not.toContain('admin.stock');
    }
  });

  it('reads the filters from the address and sends them to the API', () => {
    render([], { reason: 'manual_adjust', product_id: '4', date_from: '2026-12-01', search: ' ear ', page: '2' });
    expect(sentFilters[0]).toEqual(
      jasmine.objectContaining({
        reason: 'manual_adjust',
        product_id: '4',
        date_from: '2026-12-01',
        search: 'ear',
        page: 2,
      }),
    );
  });

  it('ignores filter values typed wrongly in the address', () => {
    render([], { reason: 'stolen', product_id: 'abc', date_from: '12/01/2026' });
    expect(sentFilters[0]).toEqual(jasmine.objectContaining({ reason: '', product_id: '', date_from: '' }));
  });

  it('shows the product filter with the product name and a way to remove it', () => {
    const fixture = render([movement({})], { product_id: '4' });
    const chip = fixture.nativeElement.querySelector('.product-chip');
    expect(chip.textContent).toContain('Product: Wireless Earbuds');
    expect(chip.querySelector('button').getAttribute('aria-label')).toBe('Show all products');
  });
});
