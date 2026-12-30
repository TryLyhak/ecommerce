import { Component, ElementRef, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminOrder } from '../../../models/admin-order.model';
import { LocalDatePipe } from '../../../pipes/local-date.pipe';
import { AdminOrderService } from '../../../services/admin-order.service';
import { AuthService } from '../../../services/auth.service';
import { apiErrorMessage } from '../../../utils/api-error';
import { showToast } from '../../../utils/toast';

// The customer asks to send this order back: read why, then approve or refuse.
// An approval moves no money. The refund stays a separate step, after the products are back.
@Component({
  selector: 'app-return-answer',
  imports: [TranslocoPipe, LocalDatePipe],
  templateUrl: './return-answer.html',
  styleUrl: './return-answer.css',
})
export class ReturnAnswer {
  private orderService = inject(AdminOrderService);
  private auth = inject(AuthService);

  readonly order = input.required<AdminOrder>();
  readonly updated = output<AdminOrder>(); // the order as the server returned it
  readonly outdated = output<void>(); // refused by the server: load the order again

  private messageBox = viewChild<ElementRef<HTMLTextAreaElement>>('messageBox');
  private title = viewChild<ElementRef<HTMLElement>>('title');

  message = signal('');
  missing = signal(false); // a button was pressed without a message
  busy = signal(false);

  request = computed(() => this.order().return_request ?? null);

  // The same permission as changing the order's status (the server checks it too)
  canAnswer = computed(
    () =>
      this.request()?.status === 'requested' &&
      this.order().status === 'delivered' &&
      this.auth.hasPermission('orders.update_status'),
  );

  // Approved, and the products are on their way back: what staff do next.
  // Cash that was never recorded cannot be refunded, so it must be recorded first.
  nextStep = computed(() => {
    if (this.request()?.status !== 'approved' || this.order().status !== 'delivered') {
      return '';
    }
    return this.order().payment_status === 'paid' ? 'admin.returns.nextRefund' : 'admin.returns.nextRecordCash';
  });

  onInput(event: Event): void {
    this.message.set((event.target as HTMLTextAreaElement).value);
    if (this.message().trim()) {
      this.missing.set(false);
    }
  }

  answer(decision: 'approved' | 'refused'): void {
    if (this.busy()) {
      return;
    }
    if (!this.message().trim()) {
      this.missing.set(true);
      this.messageBox()?.nativeElement.focus();
      return;
    }

    const approve = decision === 'approved';
    Swal.fire({
      titleText: translate(approve ? 'admin.returns.approveTitle' : 'admin.returns.refuseTitle'),
      text: translate('admin.returns.confirmText', { number: this.order().order_number }),
      icon: 'question',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: approve ? {} : { confirmButton: 'swal2-danger' },
      confirmButtonText: translate(approve ? 'admin.returns.approve' : 'admin.returns.refuse'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.send(decision);
      }
    });
  }

  private send(decision: 'approved' | 'refused'): void {
    this.busy.set(true);
    this.orderService
      .answerReturn(this.order().id, decision, this.message().trim())
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (order) => {
          this.updated.emit(order);
          this.title()?.nativeElement.focus(); // the buttons are gone
          showToast('success', translate('admin.returns.answered'));
        },
        error: (err) => {
          // Show why, then reload: another staff member may have answered first
          showToast('error', apiErrorMessage(err));
          this.outdated.emit();
        },
      });
  }
}
