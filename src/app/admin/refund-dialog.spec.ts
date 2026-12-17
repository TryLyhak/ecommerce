import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { confirmAndWait, popupOpen, startTranslations } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { AdminOrder, AdminOrderPayment, RefundPlan } from '../models/admin-order.model';
import { AdminOrderService } from '../services/admin-order.service';
import { openCompleteRefundDialog, openRefundDialog } from './refund-dialog';

function payment(overrides: Partial<AdminOrderPayment> = {}): AdminOrderPayment {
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

function order(plan: RefundPlan): AdminOrder {
  return { id: 3, order_number: 'SS-20261213-AAAAAA', refund_plan: plan } as AdminOrder;
}

describe('Refund dialogs', () => {
  let refunds: { paymentId: number; reason: string; restock?: boolean }[];
  let completes: { paymentId: number; reference: string; note: string }[];
  let answer: () => ReturnType<AdminOrderService['refundPayment']>;
  const updated = { id: 3, payments: [] } as unknown as AdminOrder;
  const service = {
    refundPayment: (paymentId: number, reason: string, restock?: boolean) => {
      refunds.push({ paymentId, reason, restock });
      return answer();
    },
    completeRefund: (paymentId: number, reference: string, note: string) => {
      completes.push({ paymentId, reference, note });
      return of(updated);
    },
  } as unknown as AdminOrderService;

  const beforeShipping: RefundPlan = { order_becomes: 'cancelled', restock: 'automatic', restock_default: true };
  const delivered: RefundPlan = { order_becomes: 'returned', restock: 'choice', restock_default: false };

  beforeEach(() => {
    refunds = [];
    completes = [];
    answer = () => of(updated);
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations(); // translate() needs a running TranslocoService
  });

  afterEach(() => Swal.close());

  const text = (id: string) => document.getElementById(id)?.textContent ?? '';
  const message = () => document.querySelector('.swal2-validation-message')?.textContent ?? '';

  it('before shipping: says the order is cancelled and restocked, with no restock choice', async () => {
    const result = openRefundDialog(order(beforeShipping), payment(), service);
    await popupOpen('refund-money');

    expect(Swal.getTitle()?.textContent).toBe('Refund $21.50?');
    expect(text('refund-order')).toContain('will be cancelled, and its items go back in stock');
    expect(text('refund-money')).toContain('sandbox bank gives back $21.50');
    expect(document.getElementById('refund-restock')).toBeNull();
    // A refund is a strong action: Cancel is focused, the confirm button is red
    expect(document.activeElement).toBe(Swal.getCancelButton());
    expect(Swal.getConfirmButton()?.classList).toContain('swal2-danger');

    (document.getElementById('refund-reason') as HTMLTextAreaElement).value = ' Damaged item ';
    await confirmAndWait();

    expect(refunds).toEqual([{ paymentId: 7, reason: 'Damaged item', restock: undefined }]);
    expect(await result).toBe(updated);
  });

  it('after delivery: offers the restock choice with the server default, and sends the choice', async () => {
    const result = openRefundDialog(order(delivered), payment(), service);
    await popupOpen('refund-money');

    const box = document.getElementById('refund-restock') as HTMLInputElement;
    expect(box.checked).toBeFalse();
    box.checked = true;
    (document.getElementById('refund-reason') as HTMLTextAreaElement).value = 'Returned by the customer';
    await confirmAndWait();

    expect(refunds[0].restock).toBeTrue();
    await result;
  });

  it('PayWay: says clearly that the money is NOT sent by this button', async () => {
    const result = openRefundDialog(order(delivered), payment({ gateway: 'payway', refund_channel: 'payway_manual' }), service);
    await popupOpen('refund-money');

    expect(text('refund-money')).toContain('does NOT send the money');
    expect(text('refund-money')).toContain('PayWay portal');
    Swal.close();
    expect(await result).toBeNull();
  });

  it('needs a reason, and keeps the pop-up open with the server error', async () => {
    const result = openRefundDialog(order(beforeShipping), payment(), service);
    await popupOpen('refund-money');

    (document.getElementById('refund-reason') as HTMLTextAreaElement).value = 'ab';
    await confirmAndWait();
    expect(message()).toContain('at least 3 characters');
    expect(refunds).toEqual([]);

    answer = () =>
      throwError(
        () => new HttpErrorResponse({ status: 422, error: { errors: { payment: ['This payment was already refunded.'] } } }),
      );
    (document.getElementById('refund-reason') as HTMLTextAreaElement).value = 'Damaged item';
    await confirmAndWait();
    expect(message()).toContain('already refunded');
    expect(Swal.isVisible()).toBeTrue();

    Swal.close();
    expect(await result).toBeNull();
  });

  it('"Mark as sent" sends the PayWay number and the note', async () => {
    const result = openCompleteRefundDialog(
      payment({ status: 'refund_pending', refund_channel: 'payway_manual' }),
      service,
    );
    await popupOpen('complete-text');

    expect(text('complete-text')).toContain('after you have sent $21.50 in the PayWay portal');
    (document.getElementById('complete-reference') as HTMLInputElement).value = ' PW-123 ';
    (document.getElementById('complete-note') as HTMLTextAreaElement).value = '';
    await confirmAndWait();

    expect(completes).toEqual([{ paymentId: 7, reference: 'PW-123', note: '' }]);
    expect(await result).toBe(updated);
  });
});
