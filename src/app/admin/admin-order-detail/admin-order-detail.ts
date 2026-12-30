import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminOrder, AdminOrderPayment } from '../../models/admin-order.model';
import { OrderStatus } from '../../models/order.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminOrderService } from '../../services/admin-order.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { TranslatedTitleStrategy } from '../../i18n/translated-title.strategy';
import { ReturnAnswer } from './return-answer/return-answer';
import { openCompleteRefundDialog, openRefundDialog } from '../refund-dialog';
import { ProvinceNamePipe } from '../../pipes/province-name.pipe';
import { LocalizedPipe } from '../../pipes/localized.pipe';
import { orderStatusTone, paymentStatusTone } from '../../utils/status-tone';

@Component({
  selector: 'app-admin-order-detail',
  host: { class: 'admin-new admin-list admin-detail' },
  imports: [CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, ProvinceNamePipe, LocalizedPipe, ReturnAnswer],
  templateUrl: './admin-order-detail.html',
  styleUrl: './admin-order-detail.css',
})
export class AdminOrderDetail {
  // Colour of the status chips (text always says the status too)
  readonly statusTone = orderStatusTone;
  readonly payTone = paymentStatusTone;

  private route = inject(ActivatedRoute);
  private orderService = inject(AdminOrderService);
  private auth = inject(AuthService);

  // Signals: the template updates automatically when they change
  order = signal<AdminOrder | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');
  busy = signal(false); // true while a change is being sent
  note = signal(''); // an optional note saved with a status change
  cashAmount = signal(''); // the cash amount typed in the form

  // Can this person change statuses at all? (Customer Support, for example, can only look.)
  canChangeStatus = computed(() =>
    this.auth.hasPermission('orders.update_status'),
  );

  // An online order that has not been paid cannot move forward (the server enforces this too).
  // Only a pending order can be waiting: a cancelled or refunded one is not waiting for anything.
  waitingForPayment = computed(() => {
    const order = this.order();
    return (
      !!order &&
      order.status === 'pending' &&
      order.payment_method !== 'cod' &&
      order.payment_status !== 'paid'
    );
  });

  // The forward buttons: the statuses the server allows, without "cancelled"
  forwardStatuses = computed<OrderStatus[]>(() => {
    const order = this.order();
    if (!order || !this.canChangeStatus() || this.waitingForPayment()) {
      return [];
    }
    return order.allowed_next_statuses.filter(
      (status) => status !== 'cancelled',
    );
  });

  // Cancelling needs its own permission, and a paid order needs a refund first
  canCancel = computed(() => {
    const order = this.order();
    return (
      !!order &&
      this.canChangeStatus() &&
      this.auth.hasPermission('orders.cancel') &&
      order.allowed_next_statuses.includes('cancelled') &&
      order.payment_status !== 'paid'
    );
  });

  // A payment that arrived but was not accepted, still waiting for a staff decision
  flaggedPayment = computed(() => this.order()?.payments?.find((payment) => payment.flag?.open) ?? null);

  paidNeedsRefund = computed(() => {
    const order = this.order();
    return (
      !!order &&
      order.allowed_next_statuses.includes('cancelled') &&
      order.payment_status === 'paid'
    );
  });

  // Refunds need payments.refund (Super Admin and Store Manager by default)
  canRefund = computed(() => this.auth.hasPermission('payments.refund'));

  // The paid payment a refund would give back (null = nothing to refund)
  refundablePayment = computed<AdminOrderPayment | null>(
    () => this.order()?.payments?.find((payment) => payment.can_refund) ?? null,
  );

  canRefundNow = computed(() => this.canRefund() && this.refundablePayment() !== null);

  canRecordCash = computed(
    () =>
      !!this.order()?.can_record_cod_payment &&
      this.auth.hasPermission('payments.verify'),
  );

  constructor() {
    // Tab title: the order number, e.g. "Order SS-20261213-EQ6P5P | Scott Shop"
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const order = this.order();
      return order ? () => translate('admin.titles.orderNumber', { number: order.order_number }) : null;
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.load(id, true);
    });
  }

  load(id: number, showLoading: boolean): void {
    if (showLoading) {
      this.loading.set(true);
    }
    this.notFound.set(false);
    this.errorMessage.set('');

    this.orderService
      .get(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => this.applyOrder(order),
        error: (err) => {
          if (err instanceof HttpErrorResponse && err.status === 404) {
            this.notFound.set(true);
          } else {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // Shows a new version of the order, with the cash amount prefilled with the total
  applyOrder(order: AdminOrder): void {
    this.order.set(order);
    this.cashAmount.set(
      order.can_record_cod_payment ? order.total.toFixed(2) : '',
    );
  }

  onNoteInput(event: Event): void {
    this.note.set((event.target as HTMLTextAreaElement).value);
  }

  onCashInput(event: Event): void {
    this.cashAmount.set((event.target as HTMLInputElement).value);
  }

  // Move the order forward
  changeStatus(status: OrderStatus): void {
    const order = this.order();
    if (!order || this.busy()) {
      return;
    }

    // A paid order coming back: offer to refund it as well (a plain return still works as before)
    if (status === 'returned' && order.payment_status === 'paid' && this.canRefundNow()) {
      this.returnPaidOrder(order);
      return;
    }

    // The status name in the chosen language, e.g. "Shipped" or "បានបញ្ជូនចេញ"
    const statusName = translate(`orders.status.${status}`);

    Swal.fire({
      titleText: translate('admin.order.statusTitle', { status: statusName }),
      text: translate('admin.order.statusText', { number: order.order_number, status: statusName }),
      icon: 'question',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      confirmButtonText: translate('admin.order.statusConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendStatus(order, status, translate('admin.order.statusUpdated'));
      }
    });
  }

  cancelOrder(): void {
    const order = this.order();
    if (!order || this.busy()) {
      return;
    }

    Swal.fire({
      titleText: translate('orders.cancelTitle'),
      text: translate('admin.order.cancelText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.order.cancelConfirm'),
      cancelButtonText: translate('admin.order.keepIt'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendStatus(order, 'cancelled', translate('orders.cancelledDone'));
      }
    });
  }

  private sendStatus(
    order: AdminOrder,
    status: OrderStatus,
    successMessage: string,
  ): void {
    this.busy.set(true);

    this.orderService
      .updateStatus(order.id, status, this.note().trim())
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (updated) => {
          this.applyOrder(updated);
          this.note.set('');
          showToast('success', successMessage);
        },
        error: (err) => {
          // Show why, then reload: someone else may have changed the order
          showToast('error', apiErrorMessage(err));
          this.load(order.id, false);
        },
      });
  }

  // Record the cash the courier collected
  recordCash(): void {
    const order = this.order();
    if (!order || this.busy()) {
      return;
    }

    const amount = Number(this.cashAmount());
    if (!this.cashAmount().trim() || isNaN(amount) || amount <= 0) {
      showToast('error', translate('admin.order.cashRequired'));
      return;
    }

    // Prices keep the $12.50 format in both languages
    const money = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);

    Swal.fire({
      titleText: translate('admin.order.cashTitle', { money }),
      text: translate('admin.order.cashText', { number: order.order_number }),
      icon: 'question',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      confirmButtonText: translate('admin.order.cashConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busy.set(true);

      this.orderService
        .recordCodPayment(order.id, amount, this.note().trim())
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: (updated) => {
            this.applyOrder(updated);
            this.note.set('');
            showToast('success', translate('admin.order.cashRecorded'));
          },
          error: (err) => {
            // For example, the amount is not exactly the order total
            showToast('error', apiErrorMessage(err));
            this.load(order.id, false);
          },
        });
    });
  }

  // "Returned" on a paid order: refund and return together, or only mark it returned
  private returnPaidOrder(order: AdminOrder): void {
    Swal.fire({
      titleText: translate('admin.refund.returnTitle'),
      text: translate('admin.refund.returnText', { number: order.order_number }),
      icon: 'question',
      showCancelButton: true,
      showDenyButton: true,
      focusCancel: true,
      confirmButtonText: translate('admin.refund.returnAndRefund'),
      denyButtonText: translate('admin.refund.returnOnly'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.refund();
      } else if (result.isDenied) {
        this.sendStatus(order, 'returned', translate('admin.order.statusUpdated'));
      }
    });
  }

  // Refund the paid payment in full (the pop-up sends the request and shows any error)
  async refund(): Promise<void> {
    const order = this.order();
    const payment = this.refundablePayment();
    if (!order || !payment || this.busy()) {
      return;
    }

    const updated = await openRefundDialog(order, payment, this.orderService);
    if (updated) {
      this.applyOrder(updated);
      const refund = updated.payments?.find((row) => row.id === payment.id)?.refund;
      showToast(
        'success',
        translate(refund?.status === 'awaiting_manual' ? 'admin.refund.approvedToast' : 'admin.refund.doneToast'),
      );
    }
  }

  // A PayWay refund was sent by hand in the portal
  async completeRefund(payment: AdminOrderPayment): Promise<void> {
    if (this.busy()) {
      return;
    }
    const updated = await openCompleteRefundDialog(payment, this.orderService);
    if (updated) {
      this.applyOrder(updated);
      showToast('success', translate('admin.refund.completedToast'));
    }
  }
}
