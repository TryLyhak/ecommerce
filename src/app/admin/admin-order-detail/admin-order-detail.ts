import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminOrder } from '../../models/admin-order.model';
import {
  ORDER_STATUS_LABELS,
  OrderStatus,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../../models/order.model';
import { AdminOrderService } from '../../services/admin-order.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';

@Component({
  selector: 'app-admin-order-detail',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './admin-order-detail.html',
  styleUrl: './admin-order-detail.css',
})
export class AdminOrderDetail {
  private route = inject(ActivatedRoute);
  private orderService = inject(AdminOrderService);
  private auth = inject(AuthService);

  // Friendly texts for the screen
  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly paymentLabels = PAYMENT_STATUS_LABELS;
  readonly methodLabels = PAYMENT_METHOD_LABELS;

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

  // An online order that has not been paid cannot move forward (the server enforces this too)
  waitingForPayment = computed(() => {
    const order = this.order();
    return (
      !!order &&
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

  paidNeedsRefund = computed(() => {
    const order = this.order();
    return (
      !!order &&
      order.allowed_next_statuses.includes('cancelled') &&
      order.payment_status === 'paid'
    );
  });

  canRecordCash = computed(
    () =>
      !!this.order()?.can_record_cod_payment &&
      this.auth.hasPermission('payments.verify'),
  );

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

  private load(id: number, showLoading: boolean): void {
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
  private applyOrder(order: AdminOrder): void {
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

    Swal.fire({
      title: `Mark as ${this.statusLabels[status]}?`,
      text: `Order ${order.order_number} will change to "${this.statusLabels[status]}".`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, change it',
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendStatus(order, status, 'Status updated');
      }
    });
  }

  cancelOrder(): void {
    const order = this.order();
    if (!order || this.busy()) {
      return;
    }

    Swal.fire({
      title: 'Cancel this order?',
      text: 'The stock will be put back. This cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, cancel the order',
      cancelButtonText: 'Keep it',
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendStatus(order, 'cancelled', 'Order cancelled');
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
      showToast('error', 'Please enter the amount of cash collected.');
      return;
    }

    const money = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);

    Swal.fire({
      title: `Record ${money} as collected?`,
      text: `Order ${order.order_number} will be marked as paid.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, record it',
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
            showToast('success', 'Cash payment recorded');
          },
          error: (err) => {
            // For example, the amount is not exactly the order total
            showToast('error', apiErrorMessage(err));
            this.load(order.id, false);
          },
        });
    });
  }
}
