import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import Swal from 'sweetalert2';
import {
  AdminCoupon,
  CouponInput,
  CouponType,
} from '../../models/admin-coupon.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminCouponService } from '../../services/admin-coupon.service';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { Pagination } from '../../ui/pagination/pagination';
import { recordStatusTone } from '../../utils/status-tone';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { FormFocus } from '../../utils/form-focus';
@Component({
  selector: 'app-admin-coupons',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, PluralKeyPipe, ReactiveFormsModule, FORM_ERRORS, CurrencyPipe, LocalDatePipe, TranslocoPipe, Pagination],
  templateUrl: './admin-coupons.html',
})
export class AdminCoupons {
  // The colour of a status chip
  readonly statusTone = recordStatusTone;

  private fb = inject(FormBuilder);
  private couponService = inject(AdminCouponService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  // Used to ignore an old answer when the search changes quickly
  private requestNumber = 0;

  // Signals: the template updates automatically when they change
  coupons = signal<AdminCoupon[]>([]);
  loading = signal(true);
  errorMessage = signal('');
  busy = signal(false); // a switch or delete is being sent

  // Filters and pages
  search = signal('');
  statusFilter = signal('');
  page = signal(1);
  lastPage = signal(1);
  total = signal(0);
  private searchTimer: ReturnType<typeof setTimeout> | undefined;

  // The create / edit form
  formOpen = signal(false);
  editing = signal<AdminCoupon | null>(null); // null = creating a new coupon
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');

  form = this.fb.group({
    code: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(40),
      Validators.pattern(/^[A-Za-z0-9_-]+$/),
    ]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
    type: this.fb.nonNullable.control<CouponType>('percent'),
    value: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0.01),
    ]),
    min_subtotal: new FormControl<number | null>(null, [Validators.min(0)]),
    max_discount: new FormControl<number | null>(null, [Validators.min(0.01)]),
    starts_at: this.fb.nonNullable.control(''), // datetime-local text, e.g. 2026-12-07T09:00
    expires_at: this.fb.nonNullable.control(''),
    usage_limit: new FormControl<number | null>(null, [Validators.min(1)]),
    per_customer_limit: new FormControl<number | null>(null, [
      Validators.min(1),
    ]),
    is_active: this.fb.nonNullable.control(true),
  });

  ngOnInit(): void {
    // The filters and page live in the address (?search=&status=&page=), so Back and a reload keep them
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(valueFromUrl(params, 'search'));
      this.statusFilter.set(valueFromUrl(params, 'status', ['active', 'inactive']));
      this.page.set(pageFromUrl(params));
      this.load();
    });
  }

  load(): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.couponService
      .list({
        search: this.search(),
        status: this.statusFilter(),
        page: this.page(),
      })
      .pipe(finalize(() => requestNumber === this.requestNumber && this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (requestNumber !== this.requestNumber) {
            return; // an older search: a newer one is on its way
          }
          this.coupons.set(response.data);
          this.lastPage.set(response.meta.last_page);
          this.total.set(response.meta.total);
        },
        error: (err) => requestNumber === this.requestNumber && this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // ---- Filters ----

  // Search while typing, but wait until the typing pauses
  onSearchInput(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value.trim());
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.writeUrl(1, true), 350);
  }

  onStatusChange(event: Event): void {
    this.statusFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.writeUrl(page);
  }

  // A filter change only writes the address; ngOnInit's subscription then loads the list
  private writeUrl(page: number, replaceUrl = false): void {
    const reload = () => {
      this.page.set(page);
      this.load();
    };
    writeListUrl(this.router, this.route, { search: this.search(), status: this.statusFilter() }, page, reload, replaceUrl);
  }

  // ---- The form ----

  // Moves the keyboard focus into the form when it opens, and back to its button when it closes
  private formFocus = new FormFocus();

  openForm(coupon?: AdminCoupon): void {
    this.editing.set(coupon ?? null);

    this.form.reset({
      code: coupon?.code ?? '',
      description: coupon?.description ?? '',
      type: coupon?.type ?? 'percent',
      value: coupon?.value ?? null,
      min_subtotal: coupon?.min_subtotal ?? null,
      max_discount: coupon?.max_discount ?? null,
      starts_at: this.toLocalInput(coupon?.starts_at ?? null),
      expires_at: this.toLocalInput(coupon?.expires_at ?? null),
      usage_limit: coupon?.usage_limit ?? null,
      per_customer_limit: coupon?.per_customer_limit ?? null,
      is_active: coupon?.is_active ?? true,
    });

    // The code of an existing coupon cannot be changed
    if (coupon) {
      this.form.controls.code.disable();
    } else {
      this.form.controls.code.enable();
    }

    this.submitted.set(false);
    this.formError.set('');
    this.formOpen.set(true);
    this.formFocus.opened('form h2', '.heading-action'); // "New" is drawn again after closing
  }

  cancelForm(): void {
    this.formOpen.set(false);
    this.formFocus.closed();
  }

  save(): void {
    this.submitted.set(true);
    this.formError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    if (raw.type === 'percent' && (raw.value ?? 0) > 100) {
      this.formError.set(translate('admin.coupons.percentMax'));
      return;
    }

    const startsAt = this.toIso(raw.starts_at);
    const expiresAt = this.toIso(raw.expires_at);

    if (startsAt && expiresAt && new Date(expiresAt) <= new Date(startsAt)) {
      this.formError.set(translate('admin.common.endAfterStart'));
      return;
    }

    const input: CouponInput = {
      description: raw.description.trim() || null,
      type: raw.type,
      value: raw.value as number,
      min_subtotal: raw.min_subtotal,
      // A cap only exists for percent discounts
      max_discount: raw.type === 'percent' ? raw.max_discount : null,
      starts_at: startsAt,
      expires_at: expiresAt,
      usage_limit: raw.usage_limit,
      per_customer_limit: raw.per_customer_limit,
      is_active: raw.is_active,
    };

    const editing = this.editing();
    if (!editing) {
      input.code = raw.code.trim().toUpperCase();
    }

    const request = editing
      ? this.couponService.update(editing.id, input)
      : this.couponService.create(input);

    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast('success', translate(editing ? 'admin.coupons.updated' : 'admin.coupons.created'));
        this.cancelForm(); // closes it and gives the focus back
        this.load();
      },
      error: (err) => this.handleSaveError(err),
    });
  }

  private handleSaveError(err: unknown): void {
    if (
      err instanceof HttpErrorResponse &&
      err.status === 422 &&
      err.error?.errors
    ) {
      // Validation errors from Laravel, for example "This code already exists."
      const messages = (Object.values(err.error.errors) as string[][]).flat();
      this.formError.set(messages.join(' '));
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }

  // The message under a field (our own checks)
  errorFor(name: string): string {
    const control = this.form.get(name);
    const shown = !!control && (control.touched || this.submitted());

    if (!control || !shown || !control.errors) {
      return '';
    }

    const errors = control.errors;
    // The template calls this on every render, so the message follows a language switch
    if (errors['required']) return translate('admin.common.required');
    if (errors['minlength']) return translate('admin.coupons.codeMin');
    if (errors['maxlength']) return translate('admin.common.tooLong');
    if (errors['pattern']) return translate('admin.coupons.codePattern');
    if (errors['min']) return translate('admin.common.tooLow');
    return translate('admin.common.checkValue');
  }

  // ---- Switch and delete ----

  toggleActive(coupon: AdminCoupon): void {
    if (this.busy()) {
      return;
    }

    // The server expects the whole coupon, so send it again with the switch flipped
    const input: CouponInput = {
      description: coupon.description,
      type: coupon.type,
      value: coupon.value,
      min_subtotal: coupon.min_subtotal,
      max_discount: coupon.max_discount,
      starts_at: coupon.starts_at,
      expires_at: coupon.expires_at,
      usage_limit: coupon.usage_limit,
      per_customer_limit: coupon.per_customer_limit,
      is_active: !coupon.is_active,
    };

    this.busy.set(true);
    this.couponService
      .update(coupon.id, input)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => {
          showToast(
            'success',
            translate(coupon.is_active ? 'admin.coupons.deactivated' : 'admin.coupons.activated'),
          );
          this.load();
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  deleteCoupon(coupon: AdminCoupon): void {
    if (this.busy()) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.coupons.deleteTitle', { code: coupon.code }),
      text: translate('admin.coupons.deleteText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busy.set(true);
      this.couponService
        .remove(coupon.id)
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: () => {
            showToast('success', translate('admin.coupons.deleted'));
            this.load();
          },
          // For example the 409: "This coupon was used by orders..."
          error: (err) => showToast('error', apiErrorMessage(err)),
        });
    });
  }

  // ---- Date helpers ----

  // "2026-12-07T09:00" typed in the browser's time zone -> a full ISO time (or null if empty)
  private toIso(value: string): string | null {
    return value ? new Date(value).toISOString() : null;
  }

  // An ISO time from the server -> the text a datetime-local input needs, in local time
  private toLocalInput(iso: string | null): string {
    if (!iso) {
      return '';
    }

    const date = new Date(iso);
    const pad = (number: number) => String(number).padStart(2, '0');

    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
      `T${pad(date.getHours())}:${pad(date.getMinutes())}`
    );
  }
}
