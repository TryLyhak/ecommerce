import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminPayment, AdminPaymentFilters, PaymentFlag } from '../../models/admin-payment.model';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { AuthService } from '../../services/auth.service';
import { AdminPayments } from './admin-payments';

export function payment(overrides: Partial<AdminPayment> = {}): AdminPayment {
  return {
    id: 7,
    method: 'khqr',
    gateway: 'payway',
    status: 'paid',
    amount: 15,
    currency: 'USD',
    is_sandbox: false,
    merchant_reference: 'SS-PAY-AAA',
    provider_reference: 'BANK-123',
    provider_status: 'APPROVED',
    paid_at: '2026-12-13T03:00:00Z',
    checked_at: null,
    confirmed_by: null,
    note: null,
    created_at: '2026-12-13T02:00:00Z',
    order: { id: 12, order_number: 'SS-20261213-AAAAAA', status: 'confirmed', payment_status: 'paid' },
    customer: { id: 3, name: 'Sokha Chan', email: 'sokha@example.com' },
    flag: null,
    flag_actions: [],
    refund_channel: 'payway_manual',
    refund: null,
    ...overrides,
  };
}

describe('AdminPayments page', () => {
  let sentFilters: AdminPaymentFilters[];

  const render = (rows: AdminPayment[], query: Record<string, string> = {}, awaiting = 0, openFlags = 0) => {
    sentFilters = [];
    TestBed.configureTestingModule({
      imports: [AdminPayments, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: new BehaviorSubject(convertToParamMap(query)) },
        },
        {
          provide: AdminPaymentService,
          useValue: {
            list: (filters: AdminPaymentFilters) => {
              sentFilters.push(filters);
              return of({
                data: rows,
                meta: { current_page: 1, last_page: 1, per_page: 25, total: rows.length, awaiting_refunds: awaiting, open_flags: openFlags },
              });
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminPayments);
    fixture.detectChanges();
    return fixture;
  };

  const text = (element: Element) => element.textContent!.replace(/\s+/g, ' ').trim();

  it('shows each payment with its order, customer, method and status', () => {
    const fixture = render([payment()]);
    const cells = [...fixture.nativeElement.querySelectorAll('tbody tr td')].map(text);

    expect(cells[1]).toContain('SS-20261213-AAAAAA');
    expect(cells[2]).toContain('Sokha Chan');
    expect(cells[2]).toContain('sokha@example.com');
    expect(cells[3]).toContain('KHQR');
    expect(cells[3]).toContain('ABA PayWay');
    expect(cells[4]).toContain('Paid');
    expect(cells[5]).toBe('$15.00');
    // The date links to the payment's own page, the order number to the order
    const links = [...fixture.nativeElement.querySelectorAll('tbody a')].map((a) => (a as HTMLAnchorElement).getAttribute('href'));
    expect(links).toEqual(['/admin/payments/7', '/admin/orders/12']);
  });

  it('marks a PayWay refund that was approved but not sent yet', () => {
    const fixture = render([
      payment({
        status: 'refund_pending',
        refund: {
          id: 1, status: 'awaiting_manual', channel: 'payway_manual', amount: 15, reason: 'Broken',
          restocked: true, created_by: 'Scott', created_at: '2026-12-13T04:00:00Z',
          completed_by: null, completed_at: null, portal_reference: null, completion_note: null,
        },
      }),
    ]);

    const status = text(fixture.nativeElement.querySelectorAll('tbody td')[4]);
    expect(status).toContain('Refund pending');
    expect(status).toContain('Refund not sent yet');
  });

  it('reads the filters from the address and sends only the known ones', () => {
    render([], { status: 'paid', method: 'khqr', gateway: 'payway', refund: 'none', sort: 'amount_desc', date_from: '2026-12-01', page: '2' });

    expect(sentFilters[0]).toEqual(
      jasmine.objectContaining({ status: 'paid', method: 'khqr', gateway: 'payway', refund: 'none', sort: 'amount_desc', date_from: '2026-12-01', page: 2 }),
    );

    // Values typed by hand into the address are ignored, not sent to the server
    TestBed.resetTestingModule();
    render([], { status: 'stolen', gateway: 'paypal', date_from: 'yesterday', sort: 'random' });
    expect(sentFilters[0]).toEqual(
      jasmine.objectContaining({ status: '', gateway: '', date_from: '', sort: undefined, page: 1 }),
    );
  });

  it('shows the reminder for refunds still to send, and its button filters the list', () => {
    const fixture = render([payment()], {}, 2);
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate');

    const reminder = fixture.nativeElement.querySelector('.reminder');
    expect(text(reminder)).toContain('2 PayWay refunds are approved but not sent yet.');

    reminder.querySelector('button').click();
    expect(navigate).toHaveBeenCalledWith([], jasmine.objectContaining({
      queryParams: { page: null, refund: 'awaiting_manual', status: null },
      queryParamsHandling: 'merge',
    }));
  });

  it('hides the reminder when there is nothing to send', () => {
    const fixture = render([payment()], {}, 0);

    expect(fixture.nativeElement.querySelector('.reminder')).toBeNull();
  });

  it('says so when no payment matches', () => {
    const fixture = render([], { status: 'failed' });

    expect(text(fixture.nativeElement.querySelector('.state-text'))).toBe('No payments match these filters.');
  });

  it('warns about flagged payments waiting for a decision, and marks their rows', () => {
    const fixture = render([payment({ flag: flagOf({ open: true }), flag_actions: ['review'] })], {}, 0, 1);
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate');

    const warning = fixture.nativeElement.querySelector('.reminder.danger');
    expect(text(warning)).toContain('1 payment arrived but was not accepted. It needs a decision.');
    expect(text(fixture.nativeElement.querySelectorAll('tbody td')[4])).toContain('Needs a decision');

    warning.querySelector('button').click();
    expect(navigate).toHaveBeenCalledWith([], jasmine.objectContaining({
      queryParams: { page: null, flag: 'open', status: null, refund: null },
    }));
  });

  it('sends the flag filter read from the address', () => {
    render([], { flag: 'open' });
    expect(sentFilters[0]).toEqual(jasmine.objectContaining({ flag: 'open' }));
  });
});

// A flag for the tests: money in riel instead of dollars, still waiting for a decision
export function flagOf(overrides: Partial<PaymentFlag> = {}): PaymentFlag {
  return {
    reason: 'wrong_currency',
    open: true,
    flagged_at: '2026-12-13T03:00:00Z',
    message: 'Paid at the provider in "KHR" instead of USD.',
    received_amount: 60000,
    received_currency: 'KHR',
    reviewed_at: null,
    reviewed_by: null,
    review_action: null,
    review_note: null,
    ...overrides,
  };
}

