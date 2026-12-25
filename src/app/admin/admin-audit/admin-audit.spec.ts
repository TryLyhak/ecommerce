import { formatDate } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AuditEntry, AuditFilters } from '../../models/admin-audit.model';
import { AdminAuditService } from '../../services/admin-audit.service';
import { AdminStaffService } from '../../services/admin-staff.service';
import { AuthService } from '../../services/auth.service';
import { AdminAudit } from './admin-audit';

function entry(overrides: Partial<AuditEntry>): AuditEntry {
  return {
    id: 1,
    action: 'loyalty.adjusted',
    description: 'Gave 100 points to qa1@example.com.',
    subject_type: null,
    subject_id: null,
    metadata: null,
    ip_address: '127.0.0.1',
    created_at: '2026-12-12T08:00:00Z',
    actor: { id: 8, name: 'Scott', email: 'admin@example.com' },
    ...overrides,
  };
}

describe('AdminAudit page', () => {
  let sentFilters: AuditFilters[];

  const render = (entries: AuditEntry[]) => {
    sentFilters = [];
    TestBed.configureTestingModule({
      imports: [AdminAudit, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: AdminAuditService,
          useValue: {
            list: (filters: AuditFilters) => {
              sentFilters.push(filters);
              return of({ data: entries, meta: { current_page: 1, last_page: 1, per_page: 25, total: entries.length } });
            },
          },
        },
        { provide: AdminStaffService, useValue: { list: () => of({ data: [], meta: {} }) } },
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminAudit);
    fixture.detectChanges();
    return fixture;
  };

  it('shows readable labels instead of raw keys like LOYALTY.ADJUSTED', () => {
    const fixture = render([
      entry({ id: 1, action: 'loyalty.adjusted' }),
      entry({ id: 2, action: 'order.status_changed' }),
      entry({ id: 3, action: 'product_image.main_set' }),
    ]);

    const badges = [...fixture.nativeElement.querySelectorAll('td .ui-status')].map((badge: Element) =>
      badge.textContent!.trim(),
    );
    expect(badges).toEqual(['Points adjusted', 'Order status changed', 'Main image changed']);
  });

  it('a line written by a command says "System"; a deleted account still says "Deleted account"', () => {
    const fixture = render([
      entry({ id: 1, action: 'system.catalog_reset', actor: null, by_system: true }),
      entry({ id: 2, action: 'product.created', actor: null, by_system: false }),
    ]);
    const who = [...fixture.nativeElement.querySelectorAll('tbody tr')].map((row: Element) =>
      row.querySelectorAll('td')[1].textContent!.trim(),
    );

    expect(who).toEqual(['System', 'Deleted account']);
    expect(fixture.componentInstance.actions()).toContain('system.catalog_reset');
    expect(fixture.componentInstance.actionLabel('system.catalog_reset')).toBe('Catalog reset');
  });

  it('has a label for every action in the filter menu', () => {
    const fixture = render([]);
    const page = fixture.componentInstance;

    for (const action of page.actions()) {
      expect(page.actionLabel(action)).withContext(action).not.toBe(action);
    }
    for (const area of page.areas) {
      expect(page.areaLabel(area)).withContext(area).not.toBe(area);
    }
  });

  it('filters by area, and then offers only the actions of that area', async () => {
    const fixture = render([]);
    const page = fixture.componentInstance;
    const areaSelect: HTMLSelectElement = fixture.nativeElement.querySelector('select');

    areaSelect.value = 'product';
    areaSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable(); // the filter goes through the address, which then loads the list
    fixture.detectChanges();

    expect(sentFilters.at(-1)?.area).toBe('product');
    expect(page.actions()).toContain('product_variant.updated');
    expect(page.actions()).toContain('product_image.uploaded');
    expect(page.actions()).not.toContain('coupon.created');
  });

  it('explains an order status change and a cash payment in the details', () => {
    const fixture = render([]);
    const page = fixture.componentInstance;

    expect(
      page.detailLines(
        entry({
          action: 'order.status_changed',
          metadata: { order_number: 'SS-20261212-ABC123', from: 'processing', to: 'shipped', note: 'Sent with J&T' },
        }),
      ),
    ).toEqual(['Order: SS-20261212-ABC123', 'Status: Processing → Shipped', 'Note: Sent with J&T']);

    expect(
      page.detailLines(entry({ action: 'order.cod_recorded', metadata: { order_number: 'SS-1', amount: 51 } })),
    ).toEqual(['Order: SS-1', 'Amount: $51.00']);
  });

  it('shows old and new prices, and names long fields that changed', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({
        action: 'product.updated',
        metadata: { fields: ['price', 'description'], changes: { price: { from: '11.00', to: 12 } } },
      }),
    );

    expect(lines).toEqual(['Price: $11.00 → $12.00', 'Changed: Price, Description']);
  });

  // ---- Batch 8: attribute actions, coupon and flash sale values ----

  // A date as the details show it: Phnom Penh time (UTC+7), in the app's "medium" style
  const shopDate = (iso: string) => formatDate(iso, 'medium', 'en', '+0700');

  it('offers the option type and option value actions under Products, with labels', () => {
    const fixture = render([]);
    const page = fixture.componentInstance;

    page.areaFilter.set('product');
    for (const action of [
      'attribute.created', 'attribute.updated', 'attribute.deleted',
      'attribute_value.created', 'attribute_value.updated', 'attribute_value.deleted',
    ]) {
      expect(page.actions()).withContext(action).toContain(action);
    }
    expect(page.actionLabel('attribute.created')).toBe('Option type created');
    expect(page.actionLabel('attribute_value.deleted')).toBe('Option value deleted');
  });

  it('shows a coupon edit with readable types, money, dates and counts', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({
        action: 'coupon.updated',
        metadata: {
          fields: ['discount_type', 'value', 'min_subtotal', 'max_discount', 'expires_at', 'usage_limit', 'per_customer_limit', 'description'],
          changes: {
            discount_type: { from: 'fixed', to: 'percent' },
            value: { from: 5, to: 10 },
            min_subtotal: { from: null, to: 20 },
            max_discount: { from: null, to: 7.5 },
            expires_at: { from: null, to: '2026-12-31T17:00:00+00:00' },
            usage_limit: { from: 100, to: 50 },
            per_customer_limit: { from: 1, to: 2 },
          },
        },
      }),
    );

    expect(lines).toEqual([
      'Discount type: Fixed amount ($) → Percent (%)',
      'Discount value: $5.00 → 10%',
      'Minimum purchase: empty → $20.00',
      'Maximum discount: empty → $7.50',
      `Ends: empty → ${shopDate('2026-12-31T17:00:00+00:00')}`,
      'Total uses: 100 → 50',
      'Uses per customer: 1 → 2',
      // The description is only named, never shown
      'Changed: Discount type, Discount value, Minimum purchase, Maximum discount, Ends, Total uses, Uses per customer, Description',
    ]);
    expect(lines.join(' ')).not.toContain('T17:00');
  });

  it('shows a coupon value as a plain number when the entry does not say percent or dollars', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({ action: 'coupon.updated', metadata: { fields: ['value'], changes: { value: { from: 5, to: 8 } } } }),
    );

    expect(lines).toEqual(['Discount value: 5 → 8']);
  });

  it('says "none" under a product heading when that side had no products', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({
        action: 'flash_sale.updated',
        metadata: {
          fields: ['products'],
          changes: {},
          products: { from: [], to: [{ product_id: 12, discount_type: 'percent', discount_value: 20 }] },
        },
      }),
    );

    expect(lines).toEqual(['Products before:', 'none', 'Products after:', 'Product number 12: 20% off']);
  });

  it('lists each flash sale product with its discount before and after an edit', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({
        action: 'flash_sale.updated',
        metadata: {
          fields: ['ends_at', 'products'],
          changes: { ends_at: { from: '2026-12-13T00:00:00+00:00', to: '2026-12-14T00:00:00+00:00' } },
          products: {
            from: [{ product_id: 12, discount_type: 'percent', discount_value: 20 }],
            to: [
              { product_id: 12, discount_type: 'percent', discount_value: 30 },
              { product_id: 15, discount_type: 'fixed', discount_value: 2 },
            ],
          },
        },
      }),
    );

    expect(lines).toEqual([
      `Ends: ${shopDate('2026-12-13T00:00:00+00:00')} → ${shopDate('2026-12-14T00:00:00+00:00')}`,
      'Products before:',
      'Product number 12: 20% off',
      'Products after:',
      'Product number 12: 30% off',
      'Product number 15: $2.00 off',
    ]);
    expect(lines.join(' ')).not.toContain('Changed:'); // every change is already shown
  });

  it('lists the dates and products of a new flash sale', () => {
    const fixture = render([]);
    const lines = fixture.componentInstance.detailLines(
      entry({
        action: 'flash_sale.created',
        metadata: {
          starts_at: '2026-12-12T00:00:00+00:00',
          ends_at: '2026-12-13T00:00:00+00:00',
          products: [{ product_id: 7, discount_type: 'percent', discount_value: 25 }],
        },
      }),
    );

    expect(lines).toEqual([
      `Starts: ${shopDate('2026-12-12T00:00:00+00:00')}`,
      `Ends: ${shopDate('2026-12-13T00:00:00+00:00')}`,
      'Products:',
      'Product number 7: 25% off',
    ]);
  });

  it('shows the option type and value of attribute entries', () => {
    const fixture = render([]);
    const page = fixture.componentInstance;

    expect(page.detailLines(entry({ action: 'attribute.created', metadata: { name: 'Material' } }))).toEqual([
      'Option type: Material',
    ]);
    expect(
      page.detailLines(entry({ action: 'attribute_value.deleted', metadata: { attribute: 'Size', value: 'XL' } })),
    ).toEqual(['Option type: Size', 'Value: XL']);
    expect(
      page.detailLines(
        entry({
          action: 'attribute_value.updated',
          metadata: { changes: { value: { from: 'XL', to: 'XXL' }, value_km: { from: null, to: 'ធំ' } } },
        }),
      ),
    ).toEqual(['Value: XL → XXL', 'Value in Khmer: empty → ធំ']);
  });
});
