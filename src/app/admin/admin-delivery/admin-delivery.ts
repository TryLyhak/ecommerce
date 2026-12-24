import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { DeliveryZone } from '../../models/address.model';
import { AdminDeliveryService } from '../../services/admin-delivery.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { ProvinceNamePipe } from '../../pipes/province-name.pipe';
import { LocalizedPipe } from '../../pipes/localized.pipe';
import { LanguageService } from '../../services/language.service';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { FormProblems } from '../../ui/form-problems/form-problems';

// The form of one zone
type ZoneForm = FormGroup<{
  fee: FormControl<number | null>;
  free_delivery_min: FormControl<number | null>;
  is_active: FormControl<boolean>;
}>;

@Component({
  selector: 'app-admin-delivery',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, ReactiveFormsModule, FORM_ERRORS, TranslocoPipe, ProvinceNamePipe, LocalizedPipe],
  templateUrl: './admin-delivery.html',
  styleUrl: './admin-delivery.css',
})
export class AdminDelivery {
  private deliveryService = inject(AdminDeliveryService);
  private language = inject(LanguageService);

  // True when the admin is shown in Khmer (the zone card then puts the Khmer name first)
  isKhmer = computed(() => this.language.lang() === 'km');

  // Signals: the template updates automatically when they change
  zones = signal<DeliveryZone[]>([]);
  forms = signal<Record<number, ZoneForm>>({});
  loading = signal(true);
  errorMessage = signal('');
  savingId = signal<number | null>(null);
  serverErrors = signal<Record<number, Record<string, string[]>>>({});

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.deliveryService
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (zones) => {
          this.zones.set(zones);

          // One form for each zone, filled with its current values
          const forms: Record<number, ZoneForm> = {};
          for (const zone of zones) {
            forms[zone.id] = this.buildForm(zone);
          }
          this.forms.set(forms);
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  private buildForm(zone: DeliveryZone): ZoneForm {
    return new FormGroup({
      fee: new FormControl<number | null>(zone.fee, [
        Validators.required,
        Validators.min(0),
        Validators.max(9999),
      ]),
      // Empty means "delivery is never free"
      free_delivery_min: new FormControl<number | null>(
        zone.free_delivery_min,
        [Validators.min(0), Validators.max(99999999)],
      ),
      is_active: new FormControl<boolean>(zone.is_active, {
        nonNullable: true,
      }),
    });
  }

  // The message to show under a field of a zone (the server's first, then our own checks)
  errorFor(zone: DeliveryZone, field: 'fee' | 'free_delivery_min'): string {
    const server = this.serverErrors()[zone.id]?.[field]?.[0];
    if (server) {
      return server;
    }

    const control = this.forms()[zone.id].controls[field];
    if (!control.touched || !control.errors) {
      return '';
    }

    // The template calls this on every render, so the message follows a language switch
    if (control.errors['required']) return translate('admin.delivery.enterFee');
    if (control.errors['min']) return translate('admin.common.negative');
    if (control.errors['max']) return translate('admin.common.tooHigh');
    return translate('admin.common.checkValue');
  }

  // Put the zone's saved values back into its form
  reset(zone: DeliveryZone): void {
    this.forms()[zone.id].reset({
      fee: zone.fee,
      free_delivery_min: zone.free_delivery_min,
      is_active: zone.is_active,
    });
    this.serverErrors.update((errors) => ({ ...errors, [zone.id]: {} }));
  }

  save(zone: DeliveryZone): void {
    const form = this.forms()[zone.id];

    if (form.invalid) {
      form.markAllAsTouched(); // show every field error at once
      return;
    }

    const value = form.getRawValue();

    // Switching a zone off stops checkout for its provinces, so ask first
    if (zone.is_active && !value.is_active) {
      Swal.fire({
        titleText: translate('admin.categories.switchOffTitle', { name: zone.name }),
        text: translate('admin.delivery.switchOffText'),
        icon: 'warning',
        showCancelButton: true,
        focusCancel: true, // Cancel is the safe choice for Enter
        customClass: { confirmButton: 'swal2-danger' },
        confirmButtonText: translate('admin.categories.switchOffConfirm'),
        cancelButtonText: translate('common.cancel'),
      }).then((result) => {
        if (result.isConfirmed) {
          this.send(zone);
        }
      });
      return;
    }

    this.send(zone);
  }

  private send(zone: DeliveryZone): void {
    const form = this.forms()[zone.id];
    const value = form.getRawValue();

    this.savingId.set(zone.id);
    this.serverErrors.update((errors) => ({ ...errors, [zone.id]: {} }));

    this.deliveryService
      .update(zone.id, {
        fee: value.fee as number,
        free_delivery_min: value.free_delivery_min,
        is_active: value.is_active,
      })
      .pipe(finalize(() => this.savingId.set(null)))
      .subscribe({
        next: (updated) => {
          // Show the saved zone, and make its form match it
          this.zones.update((zones) =>
            zones.map((item) => (item.id === updated.id ? updated : item)),
          );
          this.reset(updated);
          showToast('success', translate('admin.delivery.saved', { name: updated.name }));
        },
        error: (err) => {
          if (
            err instanceof HttpErrorResponse &&
            err.status === 422 &&
            err.error?.errors
          ) {
            this.serverErrors.update((errors) => ({
              ...errors,
              [zone.id]: err.error.errors,
            }));
          } else {
            showToast('error', apiErrorMessage(err));
          }
        },
      });
  }
}
