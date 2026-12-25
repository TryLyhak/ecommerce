import { Component, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { Address } from '../models/address.model';
import { AddressService } from '../services/address.service';
import { DeliveryService } from '../services/delivery.service';
import { apiErrorMessage } from '../utils/api-error';
import { showToast } from '../utils/toast';
import { ProvinceNamePipe } from '../pipes/province-name.pipe';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { ErrorSummary, FieldProblem } from '../ui/error-summary/error-summary';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';
import { safeReturnUrl } from '../utils/safe-return-url';
import { FormFocus } from '../utils/form-focus';

// The id of each field on the page, and the message shown under it (for the error summary)
const FIELD_IDS: Record<string, string> = {
  label: 'address-label',
  recipient_name: 'address-recipient',
  phone: 'address-phone',
  province: 'address-province',
  district: 'address-district',
  address_line: 'address-street',
};
const FIELD_MESSAGES: Record<string, string> = {
  label: 'addresses.errors.label',
  recipient_name: 'addresses.errors.recipient',
  phone: 'addresses.errors.phone',
  province: 'addresses.errors.province',
  district: 'addresses.errors.districtTooLong',
  address_line: 'addresses.errors.street',
};

@Component({
  selector: 'app-addresses',
  imports: [ReactiveFormsModule, FORM_ERRORS, TranslocoPipe, ProvinceNamePipe, PageHeader, Breadcrumbs, EmptyState, ErrorSummary, LoadError],
  templateUrl: './addresses.html',
  styleUrl: './addresses.css',
})
export class Addresses {
  private fb = inject(FormBuilder);
  private addressService = inject(AddressService);
  private deliveryService = inject(DeliveryService);
  private location = inject(Location);
  private router = inject(Router);
  // Opened from the checkout ("Add address"): ?returnUrl=/checkout. Checked before it is used.
  private returnUrl = safeReturnUrl(inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl'));

  // The most addresses one customer can save (same limit as the API)
  readonly maxAddresses = 10;

  // Signals: the template updates automatically when they change
  addresses = signal<Address[]>([]);
  provinces = signal<string[]>([]);
  loading = signal(true);
  loadError = signal('');
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)
  showForm = signal(false);
  editingId = signal<number | null>(null); // null = adding a new address
  saving = signal(false);
  formError = signal('');
  serverErrors = signal<Record<string, string[]>>({});

  // The same problems as under the fields, listed above the form (each one links to its field).
  // The keyboard focus still goes to the first wrong field, as before.
  problems = signal<FieldProblem[]>([]);

  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.nonNullable.group({
    label: ['', [Validators.required, Validators.maxLength(50)]],
    recipient_name: ['', [Validators.required, Validators.maxLength(255)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^\+?[0-9 \-]{8,20}$/)],
    ],
    province: ['', [Validators.required]],
    district: ['', [Validators.maxLength(255)]],
    address_line: ['', [Validators.required, Validators.maxLength(255)]], // the API's limit
    is_default: [false],
  });

  ngOnInit(): void {
    this.loadAddresses();

    this.loadProvinces();
  }

  // The provinces we deliver to, for the dropdown. If they do not arrive, the form shows
  // "Try again" in place of an empty dropdown.
  provincesFailed = signal(false);
  provincesRetried = signal(false); // "Try again" was pressed (for the keyboard focus)

  private loadProvinces(): void {
    this.deliveryService.getProvinces().subscribe({
      next: (provinces) => {
        // Keep a province added for an address being edited (see openEdit)
        this.provinces.update((shown) => [...provinces, ...shown.filter((p) => !provinces.includes(p))]);
        this.provincesFailed.set(false);
        if (this.provincesRetried()) {
          setTimeout(() => document.getElementById('address-province')?.focus()); // the button is gone
        }
      },
      error: () => this.provincesFailed.set(true),
    });
  }

  // The message of a field. The address line has two: empty, or too long.
  private messageKeyOf(name: string, control: AbstractControl): string {
    if (name === 'address_line' && control.hasError('maxlength')) {
      return 'addresses.errors.streetTooLong';
    }
    return FIELD_MESSAGES[name];
  }

  // The id the error list links to. With no province list, the dropdown is not on the page:
  // the link goes to the "Try again" block instead.
  private fieldIdOf(name: string): string {
    return name === 'province' && this.provincesFailed() ? 'address-province-retry' : FIELD_IDS[name];
  }

  retryProvinces(): void {
    this.provincesRetried.set(true);
    this.loadProvinces();
  }

  goBack(): void {
    const navigationId = history.state?.navigationId;

    if (typeof navigationId === 'number' && navigationId > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/account');
  }

  loadAddresses(): void {
    this.loading.set(true);
    this.loadError.set('');

    this.addressService
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (addresses) => {
          this.addresses.set(addresses);
          // After a "Try again" that worked, the button is gone: focus the page title
          if (this.retried()) {
            this.retried.set(false);
            focusMainHeading();
          }
        },
        error: (err) => this.loadError.set(apiErrorMessage(err)),
      });
  }

  // "Try again" after the list could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.loadAddresses();
  }

  // Moves the keyboard focus into the form when it opens, and back to its button when it closes
  private formFocus = new FormFocus();

  // Open the empty form
  openAdd(): void {
    this.editingId.set(null);
    this.form.reset({
      label: '',
      recipient_name: '',
      phone: '',
      province: '',
      district: '',
      address_line: '',
      is_default: false,
    });
    this.clearErrors();
    this.showForm.set(true);
    this.formFocus.opened('#address-form-title', 'button[actions]');
  }

  // Open the form filled with an existing address
  openEdit(address: Address): void {
    // An address saved in a province that is switched off for delivery still needs to appear in the list
    if (!this.provinces().includes(address.province)) {
      this.provinces.update((list) => [...list, address.province]);
    }

    this.editingId.set(address.id);
    this.form.reset({
      label: address.label,
      recipient_name: address.recipient_name,
      phone: address.phone,
      province: address.province,
      district: address.district ?? '',
      address_line: address.address_line,
      is_default: address.is_default,
    });
    this.clearErrors();
    this.showForm.set(true);
    this.formFocus.opened('#address-form-title', 'button[actions]');
  }

  closeForm(): void {
    this.showForm.set(false);
    this.formFocus.closed();
    this.editingId.set(null);
    this.clearErrors();
  }

  // True when the form is editing the address that is currently the default
  editingTheDefault(): boolean {
    const id = this.editingId();
    return (
      id !== null && this.addresses().some((a) => a.id === id && a.is_default)
    );
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      this.problems.set(
        Object.entries(this.form.controls)
          .filter(([name, control]) => control.invalid && FIELD_MESSAGES[name])
          .map(([name, control]) => ({ fieldId: this.fieldIdOf(name), message: translate(this.messageKeyOf(name, control)) })),
      );
      return;
    }

    this.saving.set(true);
    this.clearErrors();

    const value = this.form.getRawValue();
    const input = { ...value, district: value.district.trim() || null };
    const id = this.editingId();

    const request =
      id === null
        ? this.addressService.create(input)
        : this.addressService.update(id, input);

    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast('success', translate(id === null ? 'addresses.saved' : 'addresses.updated'));
        // A new address asked for by the checkout: go back there (the choices made there are kept)
        if (id === null && this.returnUrl) {
          this.router.navigateByUrl(this.returnUrl);
          return;
        }
        this.closeForm();
        this.loadAddresses();
      },
      error: (err) => this.handleSaveError(err),
    });
  }

  setDefault(address: Address): void {
    this.addressService.setDefault(address.id).subscribe({
      next: (addresses) => {
        this.addresses.set(addresses);
        showToast('success', translate('addresses.defaultUpdated'));
      },
      error: (err) => showToast('error', apiErrorMessage(err)),
    });
  }

  remove(address: Address): void {
    Swal.fire({
      titleText: translate('addresses.deleteTitle'),
      text: `${address.label}: ${address.address_line}`,
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('addresses.deleteConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.addressService.remove(address.id).subscribe({
        next: () => {
          showToast('success', translate('addresses.deleted'));
          this.loadAddresses(); // the server may have chosen a new default
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
    });
  }

  // First API message for a field, or an empty text
  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }

  private handleSaveError(err: unknown): void {
    if (
      err instanceof HttpErrorResponse &&
      err.status === 422 &&
      err.error?.errors
    ) {
      // Validation errors from Laravel, grouped by field name
      this.serverErrors.set(err.error.errors);
      this.problems.set(
        Object.entries(err.error.errors as Record<string, string[]>)
          .filter(([name]) => FIELD_IDS[name])
          .map(([name, messages]) => ({ fieldId: FIELD_IDS[name], message: messages[0] })),
      );
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }

  private clearErrors(): void {
    this.formError.set('');
    this.serverErrors.set({});
    this.problems.set([]);
  }
}
