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
});
