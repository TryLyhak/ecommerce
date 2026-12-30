import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { Order, RETURN_REASONS, ReturnReason } from '../../models/order.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { OrderService } from '../../services/order.service';
import { apiErrorMessage } from '../../utils/api-error';
import { FormFocus } from '../../utils/form-focus';
import { showToast } from '../../utils/toast';

// The "Return this order" card on a delivered order: ask, or see what was asked.
// It only ASKS. The server checks the rules, and staff decide before any money moves.
@Component({
  selector: 'app-return-request',
  imports: [ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe, LocalDatePipe],
  templateUrl: './return-request.html',
  styleUrl: './return-request.css',
})
export class ReturnRequestCard {
  private fb = inject(FormBuilder);
  private orderService = inject(OrderService);
  private formFocus = new FormFocus();

  readonly order = input.required<Order>();
  readonly updated = output<Order>(); // the order as the server returned it
  readonly outdated = output<void>(); // the order changed meanwhile: load it again

  readonly reasons = RETURN_REASONS;
  readonly request = computed(() => this.order().return_request ?? null);

  open = signal(false);
  saving = signal(false);
  // Errors show only after "Send" was pressed. Shown when a box loses the focus, a new error would
  // push the button down under the mouse, and the click on it would be lost.
  tried = signal(false);

  form = this.fb.nonNullable.group({
    reason: ['' as ReturnReason | '', Validators.required],
    note: ['', Validators.maxLength(1000)],
  });

  // Staff must know what is wrong. "I changed my mind" needs no explanation (same rule on the server).
  get noteNeeded(): boolean {
    const { reason, note } = this.form.getRawValue();
    return reason !== '' && reason !== 'changed_mind' && note.trim() === '';
  }

  openForm(): void {
    this.form.reset();
    this.tried.set(false);
    this.open.set(true);
    this.formFocus.opened('#return-reason', '#return-title');
  }

  closeForm(): void {
    this.open.set(false);
    this.formFocus.closed();
  }

  submit(): void {
    if (this.saving()) {
      return;
    }

    this.tried.set(true);
    const { reason, note } = this.form.getRawValue();
    if (reason === '' || this.form.invalid || this.noteNeeded) {
      return;
    }

    this.saving.set(true);
    this.orderService
      .requestReturn(this.order().id, reason, note.trim())
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (order) => {
          this.updated.emit(order);
          this.closeForm();
          showToast('success', translate('orders.return.sent'));
        },
        error: (err) => {
          showToast('error', apiErrorMessage(err));
          // Refused because of the order itself (too late, already asked): show how it is now.
          // Any other problem (no internet...) keeps the form, so nothing typed is lost.
          if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors?.order) {
            this.outdated.emit();
          }
        },
      });
  }
}
