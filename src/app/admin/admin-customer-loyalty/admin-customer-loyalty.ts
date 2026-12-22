import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { LoyaltyTransaction } from '../../models/loyalty.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { loyaltyNoteKey } from '../../utils/loyalty-note';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { Pagination } from '../../ui/pagination/pagination';
import { loyaltyTypeTone } from '../../utils/status-tone';

// The "Loyalty points" card on the admin customer page: balance, history and manual adjustment
@Component({
  selector: 'app-admin-customer-loyalty',
  imports: [LocalDatePipe, RouterLink, ReactiveFormsModule, FORM_ERRORS, FormProblems, Pagination, TranslocoPipe],
  templateUrl: './admin-customer-loyalty.html',
  styleUrl: './admin-customer-loyalty.css',
})
export class AdminCustomerLoyalty implements OnInit {
  // Colour of the point-type chips (earned, redeemed...)
  readonly typeTone = loyaltyTypeTone;

  // The note under a row: a translated text for the shop's own notes (see loyaltyNoteKey)
  readonly noteKey = loyaltyNoteKey;

  private fb = inject(FormBuilder);
  private customerService = inject(AdminCustomerService);
  private auth = inject(AuthService);

  // The customer this card belongs to
  readonly customerId = input.required<number>();
  // Tells the page the new balance after an adjustment
  readonly balanceChanged = output<number>();

  // Only staff with loyalty.adjust see the form (the API checks again)
  readonly canAdjust = computed(() => this.auth.hasPermission('loyalty.adjust'));
  readonly canOpenOrders = computed(() => this.auth.hasPermission('orders.view'));

  balance = signal(0);
  transactions = signal<LoyaltyTransaction[]>([]);
  loading = signal(true);
  errorMessage = signal('');
  page = signal(1);
  lastPage = signal(1);

  // The adjustment form
  formOpen = signal(false);
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');

  form = this.fb.group({
    // + adds points, - removes them. 0 is not allowed.
    points: new FormControl<number | null>(null, [Validators.required, Validators.pattern(/^-?[1-9]\d*$/)]),
    note: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]),
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.customerService
      .getLoyalty(this.customerId(), this.page())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.balance.set(response.balance);
          this.transactions.set(response.data);
          this.lastPage.set(response.meta.last_page);
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.page.set(page);
    this.load();
  }

  openForm(): void {
    this.form.reset({ points: null, note: '' });
    this.submitted.set(false);
    this.formError.set('');
    this.formOpen.set(true);
  }

  cancelForm(): void {
    this.formOpen.set(false);
  }

  save(): void {
    this.submitted.set(true);
    this.formError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { points, note } = this.form.getRawValue();

    this.saving.set(true);
    this.customerService
      .adjustLoyalty(this.customerId(), Number(points), note.trim())
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (result) => {
          showToast('success', translate('admin.loyalty.updated'));
          this.formOpen.set(false);
          this.balanceChanged.emit(result.balance);
          // Show the new row at the top of the history
          this.page.set(1);
          this.load();
        },
        error: (err) => {
          // e.g. "The customer has 30 points. You cannot remove more than that."
          if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
            this.formError.set((Object.values(err.error.errors) as string[][]).flat().join(' '));
          } else {
            this.formError.set(apiErrorMessage(err));
          }
        },
      });
  }

  // The message under a field (our own checks; the server checks again).
  // The template calls it on every render, so it follows a language switch.
  errorFor(name: 'points' | 'note'): string {
    const control = this.form.controls[name];
    if (!control.errors || !(control.touched || this.submitted())) {
      return '';
    }
    if (control.errors['required']) {
      return translate(name === 'note' ? 'admin.loyalty.reasonRequired' : 'admin.loyalty.pointsRequired');
    }
    if (control.errors['pattern']) return translate('admin.loyalty.wholeNumber');
    if (control.errors['minlength']) return translate('admin.loyalty.fewWords');
    return translate('admin.loyalty.tooLong');
  }
}
