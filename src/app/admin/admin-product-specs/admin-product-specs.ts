import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { ProductSpec } from '../../models/product.model';
import { AdminProductService } from '../../services/admin-product.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { FORM_ERRORS } from '../../directives/field-error.directive';

export const MAX_SPECS = 30;

type SpecRow = FormGroup<{
  name: ReturnType<FormBuilder['nonNullable']['control']>;
  name_km: ReturnType<FormBuilder['nonNullable']['control']>;
  value: ReturnType<FormBuilder['nonNullable']['control']>;
  value_km: ReturnType<FormBuilder['nonNullable']['control']>;
}>;

// The specifications editor inside the product form (e.g. "Screen" = "16 inch").
// They are shown side by side on the Compare page. Saved with their own button.
@Component({
  selector: 'app-admin-product-specs',
  imports: [ReactiveFormsModule, FORM_ERRORS, TranslocoPipe],
  templateUrl: './admin-product-specs.html',
  styleUrl: './admin-product-specs.css',
})
export class AdminProductSpecs implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(AdminProductService);

  productId = input.required<number>();
  readonly max = MAX_SPECS;

  rows = this.fb.array<SpecRow>([]);
  loading = signal(true);
  saving = signal(false);
  submitted = signal(false);
  errorMessage = signal('');

  ngOnInit(): void {
    this.productService
      .getSpecs(this.productId())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (specs) => this.setRows(specs),
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  addRow(): void {
    if (this.rows.length < MAX_SPECS) {
      this.rows.push(this.makeRow());
    }
  }

  removeRow(index: number): void {
    this.rows.removeAt(index);
    this.rows.markAsDirty();
  }

  // Swap a row with its neighbour (the order is the order on the Compare page)
  move(index: number, step: -1 | 1): void {
    const target = index + step;
    if (target < 0 || target >= this.rows.length) {
      return;
    }
    const row = this.rows.at(index);
    this.rows.removeAt(index, { emitEvent: false });
    this.rows.insert(target, row);
    this.rows.markAsDirty();
  }

  save(): void {
    this.submitted.set(true);
    this.errorMessage.set('');
    if (this.rows.invalid) {
      this.rows.markAllAsTouched();
      return;
    }

    // Empty Khmer text is sent as null; names are trimmed
    const specs: ProductSpec[] = this.rows.getRawValue().map((row) => ({
      name: String(row.name).trim(),
      name_km: String(row.name_km).trim() || null,
      value: String(row.value).trim(),
      value_km: String(row.value_km).trim() || null,
    }));
    const names = specs.map((spec) => spec.name.toLowerCase());
    if (new Set(names).size !== names.length) {
      this.errorMessage.set(translate('admin.specs.duplicate'));
      return;
    }

    this.saving.set(true);
    this.productService
      .saveSpecs(this.productId(), specs)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (saved) => {
          this.setRows(saved);
          this.submitted.set(false);
          showToast('success', translate('admin.specs.saved'));
        },
        error: (err) => this.errorMessage.set(validationMessages(err)),
      });
  }

  // The message under a field
  errorFor(index: number, field: 'name' | 'value' | 'name_km' | 'value_km'): string {
    const control = this.rows.at(index).controls[field];
    if (!(control.touched || this.submitted()) || !control.errors) {
      return '';
    }
    return translate(control.errors['required'] ? 'admin.common.required' : 'admin.common.tooLong');
  }

  private setRows(specs: ProductSpec[]): void {
    this.rows.clear();
    specs.forEach((spec) => this.rows.push(this.makeRow(spec)));
    this.rows.markAsPristine();
  }

  private makeRow(spec?: ProductSpec): SpecRow {
    return this.fb.group({
      name: this.fb.nonNullable.control<string>(spec?.name ?? '', [Validators.required, Validators.maxLength(100)]),
      name_km: this.fb.nonNullable.control<string>(spec?.name_km ?? '', [Validators.maxLength(100)]),
      value: this.fb.nonNullable.control<string>(spec?.value ?? '', [Validators.required, Validators.maxLength(255)]),
      value_km: this.fb.nonNullable.control<string>(spec?.value_km ?? '', [Validators.maxLength(255)]),
    }) as SpecRow;
  }
}

function validationMessages(err: unknown): string {
  if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
    return [...new Set((Object.values(err.error.errors) as string[][]).flat())].join(' ');
  }
  return apiErrorMessage(err);
}
