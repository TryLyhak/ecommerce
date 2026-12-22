import { translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminOrder, AdminOrderPayment } from '../models/admin-order.model';
import { AdminOrderService } from '../services/admin-order.service';
import { apiErrorMessage } from '../utils/api-error';
import { showDialogError } from '../utils/dialog-error';

// Prices keep the $12.50 format in both languages
function money(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

// Sets the text of an element inside the pop-up (textContent: never read as HTML)
function setText(id: string, value: string): void {
  (document.getElementById(id) as HTMLElement).textContent = value;
}

/**
 * The "Refund" pop-up: always the full payment. It explains what will happen to the order,
 * the stock and the money, asks for a reason (and, after shipping, whether to restock).
 * The request runs inside the pop-up, so a server error is shown there.
 * Returns the updated order, or null when cancelled.
 */
export async function openRefundDialog(
  order: AdminOrder,
  payment: AdminOrderPayment,
  orderService: AdminOrderService,
): Promise<AdminOrder | null> {
  const plan = order.refund_plan;
  if (!plan) {
    return null;
  }
  const amount = money(payment.amount);

  const result = await Swal.fire({
    titleText: translate('admin.refund.title', { money: amount }),
    html:
      '<p id="refund-order" class="refund-dialog-text"></p>' +
      '<p id="refund-money" class="refund-dialog-text"></p>' +
      '<p id="refund-extras" class="refund-dialog-muted"></p>' +
      (plan.restock === 'choice'
        ? '<label class="refund-dialog-check"><input id="refund-restock" type="checkbox"> <span id="refund-restock-label"></span></label>'
        : '') +
      '<label class="stock-dialog-label" for="refund-reason"><span id="refund-reason-label"></span></label>' +
      '<textarea id="refund-reason" class="swal2-textarea" maxlength="500"></textarea>',
    icon: 'warning',
    showCancelButton: true,
    focusCancel: true, // Cancel is the safe choice for Enter
    customClass: { confirmButton: 'swal2-danger' },
    confirmButtonText: translate('admin.refund.confirm', { money: amount }),
    cancelButtonText: translate('common.cancel'),
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    didOpen: () => {
      // What happens to the order and its stock
      setText(
        'refund-order',
        translate(plan.order_becomes === 'cancelled' ? 'admin.refund.willCancel' : 'admin.refund.willReturn', {
          number: order.order_number,
        }),
      );
      // How the money goes back (a PayWay refund is NOT sent by itself)
      setText('refund-money', translate(`admin.refund.channel.${payment.refund_channel}`, { money: amount }));
      setText('refund-extras', translate('admin.refund.extras'));
      setText('refund-reason-label', translate('admin.refund.reasonLabel'));

      const restockBox = document.getElementById('refund-restock') as HTMLInputElement | null;
      if (restockBox) {
        restockBox.checked = plan.restock_default;
        setText('refund-restock-label', translate('admin.refund.restock'));
      }
      (document.getElementById('refund-reason') as HTMLTextAreaElement).placeholder = translate(
        'admin.refund.reasonPlaceholder',
      );
    },
    preConfirm: async () => {
      const reason = (document.getElementById('refund-reason') as HTMLTextAreaElement).value.trim();
      if (reason.length < 3) {
        showDialogError(translate('admin.refund.reasonRequired'), 'refund-reason');
        return false;
      }
      const restockBox = document.getElementById('refund-restock') as HTMLInputElement | null;

      try {
        return await firstValueFrom(
          // Before shipping nothing is sent: the server always restocks then
          orderService.refundPayment(payment.id, reason, restockBox ? restockBox.checked : undefined),
        );
      } catch (err) {
        showDialogError(apiErrorMessage(err));
        return false;
      }
    },
  });

  return result.isConfirmed ? (result.value as AdminOrder) : null;
}

/**
 * "Mark as sent": staff confirm they sent a PayWay refund by hand in the portal.
 * Returns the updated order, or null when cancelled.
 */
export async function openCompleteRefundDialog(
  payment: AdminOrderPayment,
  orderService: AdminOrderService,
): Promise<AdminOrder | null> {
  const amount = money(payment.refund?.amount ?? payment.amount);

  const result = await Swal.fire({
    titleText: translate('admin.refund.completeTitle'),
    html:
      '<p id="complete-text" class="refund-dialog-text"></p>' +
      '<label class="stock-dialog-label" for="complete-reference" id="complete-reference-label"></label>' +
      '<input id="complete-reference" class="swal2-input" maxlength="100">' +
      '<label class="stock-dialog-label" for="complete-note" id="complete-note-label"></label>' +
      '<textarea id="complete-note" class="swal2-textarea" maxlength="500"></textarea>',
    icon: 'question',
    showCancelButton: true,
    focusCancel: true,
    confirmButtonText: translate('admin.refund.completeConfirm'),
    cancelButtonText: translate('common.cancel'),
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    didOpen: () => {
      setText('complete-text', translate('admin.refund.completeText', { money: amount }));
      setText('complete-reference-label', translate('admin.refund.portalReference'));
      setText('complete-note-label', translate('admin.refund.completeNote'));
    },
    preConfirm: async () => {
      const reference = (document.getElementById('complete-reference') as HTMLInputElement).value.trim();
      const note = (document.getElementById('complete-note') as HTMLTextAreaElement).value.trim();

      try {
        return await firstValueFrom(orderService.completeRefund(payment.id, reference, note));
      } catch (err) {
        showDialogError(apiErrorMessage(err));
        return false;
      }
    },
  });

  return result.isConfirmed ? (result.value as AdminOrder) : null;
}
