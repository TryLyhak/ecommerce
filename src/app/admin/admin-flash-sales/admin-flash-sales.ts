import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import Swal from 'sweetalert2';
import {
  AdminFlashSale,
  FlashDiscountType,
  FlashSaleInput,
} from '../../models/admin-flash-sale.model';
import { AdminProduct } from '../../models/admin-product.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminFlashSaleService } from '../../services/admin-flash-sale.service';
import { AdminProductService } from '../../services/admin-product.service';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { LocalizedPipe, localizedField } from '../../pipes/localized.pipe';
import { LanguageService } from '../../services/language.service';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { Pagination } from '../../ui/pagination/pagination';
import { recordStatusTone } from '../../utils/status-tone';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { FormFocus } from '../../utils/form-focus';
// One product line of the form. name, name_km, price and has_variants are only for display.
type ProductLine = FormGroup<{
  product_id: FormControl<number>;
  name: FormControl<string>;
  name_km: FormControl<string>; // '' = no Khmer name (the English one is shown)
  price: FormControl<number>;
  has_variants: FormControl<boolean>;
  discount_type: FormControl<FlashDiscountType>;
  discount_value: FormControl<number | null>;
}>;

@Component({
  selector: 'app-admin-flash-sales',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, PluralKeyPipe, ReactiveFormsModule, FORM_ERRORS, CurrencyPipe, LocalDatePipe, TranslocoPipe, LocalizedPipe, Pagination],
  templateUrl: './admin-flash-sales.html',
  styleUrl: './admin-flash-sales.css',
})
export class AdminFlashSales implements OnInit {
  // The colour of a status chip
  readonly statusTone = recordStatusTone;

  private fb = inject(FormBuilder);
  private flashSaleService = inject(AdminFlashSaleService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  // Used to ignore an old answer when the search changes quickly
  private requestNumber = 0;
  private productService = inject(AdminProductService);
  private language = inject(LanguageService);

  // Signals: the template updates automatically when they change
  sales = signal<AdminFlashSale[]>([]);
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
  formLoading = signal(false); // loading the products of the sale being edited
  formLoadFailed = signal(false); // true: Save stays off (it would remove the sale's products)
  private formRequest = 0; // only the answer for the sale being edited is used
  editing = signal<AdminFlashSale | null>(null); // null = creating a new sale
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');

  // The product picker inside the form
  productSearch = signal('');
  productResults = signal<AdminProduct[]>([]);
  productSearching = signal(false);
  private productTimer: ReturnType<typeof setTimeout> | undefined;

  form = this.fb.group({
    name: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(120),
    ]),
    // The Khmer name is optional and only shown in the admin (the shop shows the English name)
    name_km: this.fb.nonNullable.control('', [Validators.maxLength(120)]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
    starts_at: this.fb.nonNullable.control('', [Validators.required]), // datetime-local text
    ends_at: this.fb.nonNullable.control('', [Validators.required]),
    is_active: this.fb.nonNullable.control(true),
    products: this.fb.array<ProductLine>([]),
  });

  // Shortcut for the template: the product lines
  get lines(): FormArray<ProductLine> {
    return this.form.controls.products;
  }

  ngOnInit(): void {
    // The filters and page live in the address (?search=&status=&page=), so Back and a reload keep them
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(valueFromUrl(params, 'search'));
      this.statusFilter.set(valueFromUrl(params, 'status', ['live', 'scheduled', 'ended', 'inactive']));
      this.page.set(pageFromUrl(params));
      this.load();
    });
  }

  load(): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.flashSaleService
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
          this.sales.set(response.data);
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

  openForm(sale?: AdminFlashSale): void {
    this.editing.set(sale ?? null);
    this.lines.clear();
    this.productSearch.set('');
    this.productResults.set([]);
    this.submitted.set(false);
    this.formError.set('');
    this.formLoadFailed.set(false);
    this.formLoading.set(false); // a load still running for another sale no longer counts
    const formRequest = ++this.formRequest;

    this.form.reset({
      name: sale?.name ?? '',
      name_km: sale?.name_km ?? '',
      description: sale?.description ?? '',
      starts_at: this.toLocalInput(sale?.starts_at ?? null),
      ends_at: this.toLocalInput(sale?.ends_at ?? null),
      is_active: sale?.is_active ?? true,
    });

    this.formOpen.set(true);
    this.formFocus.opened('form h2', '.heading-action'); // "New" is drawn again after closing

    if (!sale) {
      return;
    }

    // The list has no products, so ask the server for this sale's products
    this.formLoading.set(true);
    this.flashSaleService
      .get(sale.id)
      .pipe(finalize(() => formRequest === this.formRequest && this.formLoading.set(false)))
      .subscribe({
        next: (full) => {
          // A late answer for a sale that is no longer being edited: ignore it
          if (formRequest !== this.formRequest) {
            return;
          }
          this.lines.clear();
          for (const product of full.products ?? []) {
            this.lines.push(
              this.makeLine(
                product.product_id,
                product.name,
                product.name_km,
                product.price,
                product.has_variants,
                product.discount_type,
                product.discount_value,
              ),
            );
          }
        },
        error: (err) => {
          if (formRequest === this.formRequest) {
            this.formError.set(apiErrorMessage(err));
            this.formLoadFailed.set(true);
          }
        },
      });
  }

  cancelForm(): void {
    this.formOpen.set(false);
    this.formFocus.closed();
  }

  save(): void {
    // The sale's products could not be loaded: saving now would remove them
    if (this.formLoadFailed()) {
      return;
    }
    this.submitted.set(true);
    this.formError.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.lines.length === 0) {
      this.formError.set(translate('admin.flash.addOne'));
      return;
    }

    const raw = this.form.getRawValue();

    // Quick checks here for a fast answer. The server checks everything again.
    // 100% would make the product free, so it is refused too.
    const badPercent = raw.products.find(
      (line) => line.discount_type === 'percent' && (line.discount_value ?? 0) >= 100,
    );
    if (badPercent) {
      this.formError.set(translate('admin.flash.percentMax', { name: this.lineName(badPercent) }));
      return;
    }

    const startsAt = this.toIso(raw.starts_at);
    const endsAt = this.toIso(raw.ends_at);

    if (new Date(endsAt) <= new Date(startsAt)) {
      this.formError.set(translate('admin.flash.endAfterStart'));
      return;
    }

    const input: FlashSaleInput = {
      name: raw.name.trim(),
      name_km: raw.name_km.trim() || null,
      description: raw.description.trim() || null,
      starts_at: startsAt,
      ends_at: endsAt,
      is_active: raw.is_active,
      // Only the ids and discounts are sent. Names and prices stay on the server.
      products: raw.products.map((line) => ({
        product_id: line.product_id,
        discount_type: line.discount_type,
        discount_value: line.discount_value as number,
      })),
    };

    const editing = this.editing();
    const request = editing
      ? this.flashSaleService.update(editing.id, input)
      : this.flashSaleService.create(input);

    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast('success', translate(editing ? 'admin.flash.updated' : 'admin.flash.created'));
        this.cancelForm(); // closes it and gives the focus back
        this.load();
      },
      error: (err) => this.handleSaveError(err),
    });
  }

  private handleSaveError(err: unknown): void {
    if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
      // e.g. 'Blue Shirt is already in the flash sale "12.12" (2026-12-12 00:00 to ...).'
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
    if (errors['maxlength']) return translate('admin.common.tooLong');
    if (errors['min']) return translate('admin.flash.moreThanZero');
    return translate('admin.common.checkValue');
  }

  // The error of one product line's discount input
  lineError(index: number): string {
    const control = this.lines.at(index).controls.discount_value;
    const shown = control.touched || this.submitted();

    if (!shown || !control.errors) {
      return '';
    }
    return translate(control.errors['required'] ? 'admin.flash.enterDiscount' : 'admin.flash.mustBeMore');
  }

  // ---- The product picker ----

  onProductSearch(event: Event): void {
    const text = (event.target as HTMLInputElement).value.trim();
    this.productSearch.set(text);
    clearTimeout(this.productTimer);

    if (text.length < 2) {
      this.productResults.set([]);
      return;
    }

    this.productTimer = setTimeout(() => {
      this.productSearching.set(true);
      this.productService
        .list({ search: text, status: 'active', per_page: 8 })
        .pipe(finalize(() => this.productSearching.set(false)))
        .subscribe({
          next: (response) => this.productResults.set(response.data),
          error: () => this.productResults.set([]),
        });
    }, 350);
  }

  // True when the product is already one of the lines
  isAdded(productId: number): boolean {
    return this.lines.controls.some((line) => line.controls.product_id.value === productId);
  }

  addProduct(product: AdminProduct): void {
    if (this.isAdded(product.id)) {
      return;
    }
    this.lines.push(
      this.makeLine(product.id, product.name, product.name_km, Number(product.price), product.has_variants, 'percent', null),
    );
  }

  removeLine(index: number): void {
    this.lines.removeAt(index);
  }

  // A PREVIEW of the price after the discount, for the admin only.
  // The real price is always worked out by the server.
  previewPrice(index: number): number | null {
    const line = this.lines.at(index).getRawValue();
    const value = line.discount_value;

    if (value === null || value <= 0) {
      return null;
    }

    const discount = line.discount_type === 'percent' ? (line.price * value) / 100 : value;

    return Math.max(0, Math.round((line.price - discount) * 100) / 100);
  }

  // A line's product name in the admin's language (Khmer falls back to English)
  lineName(line: { name: string; name_km: string }): string {
    return localizedField(line, 'name', this.language.lang());
  }

  private makeLine(
    productId: number,
    name: string,
    nameKm: string | null,
    price: number,
    hasVariants: boolean,
    type: FlashDiscountType,
    value: number | null,
  ): ProductLine {
    return this.fb.nonNullable.group({
      product_id: productId,
      name,
      name_km: nameKm ?? '',
      price,
      has_variants: hasVariants,
      discount_type: this.fb.nonNullable.control<FlashDiscountType>(type),
      discount_value: new FormControl<number | null>(value, [
        Validators.required,
        Validators.min(0.01),
      ]),
    });
  }

  // ---- Switch and delete ----

  toggleActive(sale: AdminFlashSale): void {
    if (this.busy()) {
      return;
    }

    // The server accepts only the field that changes. Switching on is checked for clashes.
    this.busy.set(true);
    this.flashSaleService
      .update(sale.id, { is_active: !sale.is_active })
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => {
          showToast('success', translate(sale.is_active ? 'admin.flash.switchedOffToast' : 'admin.flash.switchedOnToast'));
          this.load();
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  deleteSale(sale: AdminFlashSale): void {
    if (this.busy()) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.flash.deleteTitle', { name: localizedField(sale, 'name', this.language.lang()) }),
      text: translate('admin.flash.deleteText'),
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
      this.flashSaleService
        .remove(sale.id)
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: () => {
            showToast('success', translate('admin.flash.deleted'));
            this.load();
          },
          // For example the 409: "Orders were placed at this flash sale's prices..."
          error: (err) => showToast('error', apiErrorMessage(err)),
        });
    });
  }

  // ---- Date helpers ----

  // "2026-12-12T20:00" typed in the browser's time zone -> a full ISO time in UTC
  private toIso(value: string): string {
    return new Date(value).toISOString();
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
