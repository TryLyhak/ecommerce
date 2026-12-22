import { translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminPayment, FlagAction } from '../models/admin-payment.model';
import { AdminPaymentService } from '../services/admin-payment.service';
import { apiErrorMessage } from '../utils/api-error';
import { showDialogError } from '../utils/dialog-error';

// "$12.50" for dollars; another currency keeps its code, e.g. "KHR 60,000.00"
export function moneyIn(amount: number, currency: string | null | undefined): string {
  const code = (currency || 'USD').toUpperCase();
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${code}`; // an unknown currency code
  }
}

// The money that ARRIVED (when the provider told us both figures), else what we asked for
export function receivedMoney(payment: AdminPayment): string {
  const flag = payment.flag;
  return flag?.received_amount != null && flag.received_currency
    ? moneyIn(flag.received_amount, flag.received_currency)
    : moneyIn(payment.amount, payment.currency);
}

// Sets the text of an element inside the pop-up (textContent: never read as HTML)
function setText(id: string, value: string): void {
  (document.getElementById(id) as HTMLElement).textContent = value;
}

/**
 * The pop-up for one decision on a flagged payment: mark as reviewed, confirm by hand, or refund.
 * It explains what will happen and asks why (kept in the audit trail).
 * The request runs inside the pop-up, so a server error is shown there.
 * Returns true when the decision was saved.
 */
export async function openFlagDialog(
  action: FlagAction,
  payment: AdminPayment,
  paymentService: AdminPaymentService,
): Promise<boolean> {
  const number = payment.order?.order_number ?? '';
  const asked = moneyIn(payment.amount, payment.currency);
  const arrived = receivedMoney(payment);
  const orderCancelled = payment.order?.status === 'cancelled';

  // The texts of each decision
  const texts: Record<FlagAction, { title: string; what: string; extra: string; label: string; button: string }> = {
    review: {
      title: translate('admin.flag.reviewTitle'),
      what: translate('admin.flag.reviewText'),
      extra: translate(orderCancelled ? 'admin.flag.reviewCancelledHint' : 'admin.flag.reviewWaitingHint'),
      label: translate('admin.flag.noteLabel'),
      button: translate('admin.flag.reviewConfirm'),
    },
    confirm: {
      title: translate('admin.flag.confirmTitle'),
      what: translate('admin.flag.confirmText', { number, money: asked }),
      extra: translate('admin.flag.receivedWas', { money: arrived }),
      label: translate('admin.flag.reasonLabel'),
      button: translate('admin.flag.confirmButton'),
    },
    refund: {
      title: translate('admin.refund.title', { money: arrived }),
      what: translate(orderCancelled ? 'admin.flag.refundStaysCancelled' : 'admin.refund.willCancel', { number }),
      extra: translate('admin.refund.channel.payway_manual', { money: arrived }),
      label: translate('admin.refund.reasonLabel'),
      button: translate('admin.refund.confirm', { money: arrived }),
    },
  };
  const text = texts[action];

  const result = await Swal.fire({
    titleText: text.title,
    html:
      '<p id="flag-what" class="refund-dialog-text"></p>' +
      '<p id="flag-extra" class="refund-dialog-muted"></p>' +
      '<label class="stock-dialog-label" for="flag-note"><span id="flag-note-label"></span></label>' +
      '<textarea id="flag-note" class="swal2-textarea" maxlength="500"></textarea>',
    icon: action === 'review' ? 'question' : 'warning',
    showCancelButton: true,
    focusCancel: true, // Cancel is the safe choice for Enter
    // Money moves (paid or refunded): the button is red
    customClass: action === 'review' ? {} : { confirmButton: 'swal2-danger' },
    confirmButtonText: text.button,
    cancelButtonText: translate('common.cancel'),
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    didOpen: () => {
      setText('flag-what', text.what);
      setText('flag-extra', text.extra);
      setText('flag-note-label', text.label);
    },
    preConfirm: async () => {
      const note = (document.getElementById('flag-note') as HTMLTextAreaElement).value.trim();
      if (note.length < 3) {
        showDialogError(translate('admin.refund.reasonRequired'), 'flag-note');
        return false;
      }

      try {
        const request =
          action === 'review'
            ? paymentService.review(payment.id, note)
            : action === 'confirm'
              ? paymentService.confirm(payment.id, note)
              : paymentService.refund(payment.id, note);
        await firstValueFrom(request);
        return true;
      } catch (err) {
        showDialogError(apiErrorMessage(err));
        return false;
      }
    },
  });

  return result.isConfirmed;
}
