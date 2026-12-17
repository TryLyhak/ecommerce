import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import Swal from 'sweetalert2';
import { waitUntil } from '../../../testing/popup-testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminOrder, AdminOrderPayment, AdminRefund } from '../../models/admin-order.model';
import { AdminOrderService } from '../../services/admin-order.service';
import { AuthService } from '../../services/auth.service';
import { AdminOrderDetail } from './admin-order-detail';

function paidPayment(overrides: Partial<AdminOrderPayment> = {}): AdminOrderPayment {
  return {
    id: 7,
    method: 'khqr',
    status: 'paid',
    amount: 21.5,
    is_sandbox: true,
    provider_reference: 'SBX-1',
    paid_at: '2026-12-13T03:00:00Z',
    confirmed_by: null,
    note: null,
    gateway: 'simulated',
    refund_channel: 'simulated',
    flag: null,
    can_refund: true,
    refund: null,
    ...overrides,
  };
}

function makeOrder(overrides: Partial<AdminOrder> = {}): AdminOrder {
  return {
    id: 3,
    order_number: 'SS-20261213-AAAAAA',
    status: 'shipped',
    payment_method: 'khqr',
    payment_status: 'paid',
    subtotal: 20,
    delivery_fee: 1.5,
    discount_total: 0,
    coupon_code: null,
    loyalty_points_used: 0,
    loyalty_discount: 0,
    total: 21.5,
    allowed_next_statuses: ['delivered', 'returned'],
    can_record_cod_payment: false,
    refund_plan: { order_becomes: 'returned', restock: 'choice', restock_default: true },
    shipping: { name: 'QA', phone: '012', province: 'Phnom Penh', district: null, address_line: 'St 1', zone: null },
    customer_note: null,
    created_at: '2026-12-13T03:00:00Z',
    items: [],
    status_history: [],
    payments: [paidPayment()],
    ...overrides,
  } as AdminOrder;
}

describe('AdminOrderDetail refunds', () => {
  const render = (order: AdminOrder, permissions: string[]) => {
    TestBed.configureTestingModule({
      imports: [AdminOrderDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id: '3' })) } },
        { provide: AdminOrderService, useValue: { get: () => of(order) } },
        {
          provide: AuthService,
          useValue: { hasPermission: (name: string) => permissions.includes(name), user: signal(null) },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminOrderDetail);
    fixture.detectChanges();
    return fixture;
  };

  afterEach(() => Swal.close());

  const refundButton = (fixture: { nativeElement: HTMLElement }) =>
    fixture.nativeElement.querySelector('.refund-button') as HTMLButtonElement | null;

  it('shows "Refund $21.50" to staff with the refund permission', () => {
    const fixture = render(makeOrder(), ['orders.update_status', 'payments.refund']);
    expect(refundButton(fixture)?.textContent).toContain('Refund $21.50');
  });

  it('hides the refund button without the permission', () => {
    const fixture = render(makeOrder(), ['orders.update_status']);
    expect(refundButton(fixture)).toBeNull();
  });

  it('shows an approved PayWay refund as NOT sent yet, with "Mark as sent"', () => {
    const refund: AdminRefund = {
      id: 1,
      status: 'awaiting_manual',
      channel: 'payway_manual',
      amount: 21.5,
      reason: 'Damaged item',
      restocked: true,
      created_by: 'Scott',
      created_at: '2026-12-13T04:00:00Z',
      completed_by: null,
      completed_at: null,
      portal_reference: null,
      completion_note: null,
    };
    const fixture = render(
      makeOrder({
        status: 'returned',
        payment_status: 'refund_pending',
        refund_plan: null,
        allowed_next_statuses: [],
        payments: [paidPayment({ status: 'refund_pending', can_refund: false, refund })],
      }),
      ['orders.update_status', 'payments.refund'],
    );

    const box: HTMLElement = fixture.nativeElement.querySelector('.refund-box');
    expect(box.classList).toContain('waiting');
    expect(box.textContent).toContain('Refund of $21.50 approved: not sent yet');
    expect(box.textContent).toContain('Reason: Damaged item');
    expect(box.querySelector('.small-action')?.textContent).toContain('Mark as sent');
    expect(refundButton(fixture)).toBeNull();
  });

  it('"Returned" on a paid order offers to refund as well', async () => {
    const fixture = render(makeOrder(), ['orders.update_status', 'payments.refund']);

    fixture.componentInstance.changeStatus('returned');
    await waitUntil(() => Swal.isVisible() && !!Swal.getDenyButton()?.textContent, 'the "This order was paid" pop-up');

    expect(Swal.getTitle()?.textContent).toBe('This order was paid');
    expect(Swal.getConfirmButton()?.textContent).toBe('Refund and return');
    expect(Swal.getDenyButton()?.textContent).toBe('Return only');
  });
});

describe('AdminOrderDetail after a refund', () => {
  it('says "No further actions" on a refunded, cancelled online order', () => {
    TestBed.configureTestingModule({
      imports: [AdminOrderDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id: '3' })) } },
        {
          provide: AdminOrderService,
          useValue: {
            get: () =>
              of(
                makeOrder({
                  status: 'cancelled',
                  payment_status: 'refunded',
                  allowed_next_statuses: [],
                  refund_plan: null,
                  payments: [paidPayment({ status: 'refunded', can_refund: false })],
                }),
              ),
          },
        },
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminOrderDetail);
    fixture.detectChanges();

    const hints = [...fixture.nativeElement.querySelectorAll('.hint')].map((hint: Element) => hint.textContent!.trim());
    expect(hints).toContain('No further actions for this order.');
  });
});

describe('AdminOrderDetail flagged payment', () => {
  const render = (order: AdminOrder, permissions: string[]) => {
    TestBed.configureTestingModule({
      imports: [AdminOrderDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id: '3' })) } },
        { provide: AdminOrderService, useValue: { get: () => of(order) } },
        { provide: AuthService, useValue: { hasPermission: (name: string) => permissions.includes(name), user: signal(null) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminOrderDetail);
    fixture.detectChanges();
    return fixture;
  };

  const cancelledWithMoney = makeOrder({
    status: 'cancelled',
    payment_status: 'cancelled',
    allowed_next_statuses: [],
    refund_plan: null,
    payments: [
      paidPayment({ status: 'cancelled', can_refund: false, flag: { reason: 'paid_after_cancel', open: true, review_action: null } }),
    ],
  });

  it('shows the open flag under the payment and in Actions, with links to the payment page', () => {
    const fixture = render(cancelledWithMoney, ['orders.view', 'payments.view']);
    const page: HTMLElement = fixture.nativeElement;

    const line = page.querySelector('.flag-line')!;
    expect(line.classList).toContain('open');
    expect(line.textContent).toContain('Paid after the order was cancelled');
    expect(line.querySelector('a')!.getAttribute('href')).toBe('/admin/payments/7');

    const hint = page.querySelector('.flag-hint')!;
    expect(hint.textContent).toContain('arrived but was not accepted');
    expect(hint.querySelector('a')!.getAttribute('href')).toBe('/admin/payments/7');
    // Not "No further actions": something still has to be decided
    expect(page.textContent).not.toContain('No further actions for this order.');
  });

  it('shows a decided flag in grey, without the Actions hint', () => {
    const fixture = render(
      makeOrder({
        ...cancelledWithMoney,
        payments: [paidPayment({ status: 'refund_pending', can_refund: false, flag: { reason: 'paid_after_cancel', open: false, review_action: 'refunded' } })],
      }),
      ['orders.view', 'payments.view'],
    );
    const line = fixture.nativeElement.querySelector('.flag-line');

    expect(line.classList).not.toContain('open');
    expect(line.textContent).toContain('(Refunded)');
    expect(fixture.nativeElement.querySelector('.flag-hint')).toBeNull();
  });
});
