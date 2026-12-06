import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  AbstractControl,
  FormControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize, forkJoin, map, of, switchMap } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminProduct } from '../../models/admin-product.model';
import {
  AdminVariant,
  AdminVariantInput,
  ProductAttribute,
} from '../../models/admin-variant.model';
import { AdminProductService } from '../../services/admin-product.service';
import { AdminVariantService } from '../../services/admin-variant.service';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

// The stock must be a whole number
function wholeNumber(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  return value === null || value === '' || Number.isInteger(value)
    ? null
    : { whole: true };
}

@Component({
  selector: 'app-admin-product-variants',
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './admin-product-variants.html',
  styleUrl: './admin-product-variants.css',
})
export class AdminProductVariants {
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private productService = inject(AdminProductService);
  private variantService = inject(AdminVariantService);

  // Signals: the template updates automatically when they change
  productId = signal(0);
  product = signal<AdminProduct | null>(null);
  attributes = signal<ProductAttribute[]>([]); // the option library
  variants = signal<AdminVariant[]>([]);
  loading = signal(true);
  notFound = signal(false);
  loadError = signal('');
  busy = signal(false); // a switch or delete is being sent

  // The add / edit form
  formOpen = signal(false);
  editingId = signal<number | null>(null); // null = adding a new variant
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');
  selected = signal<Record<number, number | null>>({}); // option type id -> chosen value id

  form = this.fb.group({
    sku: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(255),
    ]),
    price: new FormControl<number | null>(null, [
      Validators.min(0),
      Validators.max(99999999.99),
    ]),
    sale_price: new FormControl<number | null>(null, [
      Validators.min(0),
      Validators.max(99999999.99),
    ]),
    stock_quantity: new FormControl<number | null>(0, [
      Validators.required,
      Validators.min(0),
      wholeNumber,
    ]),
    is_active: this.fb.nonNullable.control(true),
  });

  // Which option pickers the form shows.
  // Once the product has other variants, a new variant must use the same option types as they do.
  pickers = computed(() => {
    const others = this.variants().filter(
      (variant) => variant.id !== this.editingId(),
    );

    if (others.length === 0) {
      return { required: false, list: this.attributes() };
    }

    const usedIds = others[0].options.map((option) => option.attribute_id);
    return {
      required: true,
      list: this.attributes().filter((attribute) =>
        usedIds.includes(attribute.id),
      ),
    };
  });

  ngOnInit(): void {
    // Runs on first load, and again if the address changes to another product
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.productId.set(id);
      this.load(id);
    });
  }

  private load(id: number): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.loadError.set('');
    this.formOpen.set(false);

    forkJoin({
      product: this.productService.get(id),
      attributes: this.variantService.listAttributes(),
    })
      .pipe(
        // Variants only exist for products that have them switched on
        switchMap(({ product, attributes }) =>
          (product.has_variants
            ? this.variantService.listVariants(id)
            : of([] as AdminVariant[])
          ).pipe(map((variants) => ({ product, attributes, variants }))),
        ),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: ({ product, attributes, variants }) => {
          this.product.set(product);
          this.attributes.set(attributes);
          this.variants.set(variants);
        },
        error: (err) => {
          if (err instanceof HttpErrorResponse && err.status === 404) {
            this.notFound.set(true);
          } else {
            this.loadError.set(apiErrorMessage(err));
          }
        },
      });
  }

  // Reload only the product and its variants (after a change)
  private reload(): void {
    this.load(this.productId());
  }

  // ---- The "has variants" switch ----

  setHasVariants(value: boolean): void {
    if (this.busy()) {
      return;
    }

    this.busy.set(true);
    this.productService
      .update(this.productId(), { has_variants: value })
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (product) => {
          this.product.set(product);
          showToast('success', value ? 'Variants are on' : 'Variants are off');
        },
        // For example: the API refuses to turn it off while variants exist
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  // ---- The form ----

  openForm(variant?: AdminVariant): void {
    this.editingId.set(variant?.id ?? null);

    // The chosen options: option type id -> value id
    const chosen: Record<number, number | null> = {};
    for (const option of variant?.options ?? []) {
      chosen[option.attribute_id] = option.value_id;
    }
    this.selected.set(chosen);

    this.form.reset({
      sku: variant?.sku ?? '',
      price: variant?.price ?? null,
      sale_price: variant?.sale_price ?? null,
      stock_quantity: variant?.stock_quantity ?? 0,
      is_active: variant?.is_active ?? true,
    });

    this.submitted.set(false);
    this.formError.set('');
    this.formOpen.set(true);
  }

  cancelForm(): void {
    this.formOpen.set(false);
  }

  setOption(attributeId: number, event: Event): void {
    const valueId = Number((event.target as HTMLSelectElement).value) || null;
    this.selected.update((chosen) => ({ ...chosen, [attributeId]: valueId }));
  }

  save(): void {
    this.submitted.set(true);
    this.formError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // The chosen option values
    const { required, list } = this.pickers();
    const chosenIds = list
      .map((attribute) => this.selected()[attribute.id])
      .filter((id): id is number => typeof id === 'number');

    if (chosenIds.length === 0) {
      this.formError.set(
        'Choose at least one option, for example a Size or a Color.',
      );
      return;
    }
    if (required && chosenIds.length !== list.length) {
      this.formError.set(
        `Choose a value for every option: ${list.map((attribute) => attribute.name).join(', ')}.`,
      );
      return;
    }

    const value = this.form.getRawValue();

    // A sale price must be lower than the price that applies (the variant's or the product's)
    const basePrice = value.price ?? this.product()?.price ?? 0;
    if (value.sale_price !== null && value.sale_price >= basePrice) {
      this.formError.set('The sale price must be lower than the price.');
      return;
    }

    const payload: AdminVariantInput = {
      sku: value.sku.trim(),
      price: value.price,
      sale_price: value.sale_price,
      stock_quantity: value.stock_quantity as number,
      is_active: value.is_active,
      attribute_value_ids: chosenIds,
    };

    const editingId = this.editingId();
    const request =
      editingId === null
        ? this.variantService.createVariant(this.productId(), payload)
        : this.variantService.updateVariant(
            this.productId(),
            editingId,
            payload,
          );

    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast(
          'success',
          editingId === null ? 'Variant added' : 'Variant updated',
        );
        this.reload();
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
      // Validation errors from Laravel: show them all, for example "This combination already exists."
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
    if (errors['required']) return 'This field is required.';
    if (errors['whole']) return 'Please enter a whole number.';
    if (errors['min']) return 'The value cannot be negative.';
    if (errors['max']) return 'The value is too high.';
    if (errors['maxlength']) return 'This text is too long.';
    return 'Please check this value.';
  }

  // ---- Deleting ----

  deleteVariant(variant: AdminVariant): void {
    if (this.busy()) {
      return;
    }

    Swal.fire({
      title: 'Delete this variant?',
      text: `"${this.optionsText(variant)}" (${variant.sku}) will be removed. This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Keep it',
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busy.set(true);
      this.variantService
        .deleteVariant(this.productId(), variant.id)
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: (response) => {
            // After the last variant the product is a simple product again
            showToast(
              'success',
              response.has_variants
                ? 'Variant deleted'
                : 'Last variant deleted. Variants are off.',
            );
            this.reload();
          },
          error: (err) => showToast('error', apiErrorMessage(err)),
        });
    });
  }

  // "Size: M · Color: Black"
  optionsText(variant: AdminVariant): string {
    return variant.options
      .map((option) => `${option.attribute}: ${option.value}`)
      .join(' · ');
  }
}
