import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, Injector, OnDestroy, afterNextRender, inject, signal, viewChild } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize, forkJoin, of, switchMap } from 'rxjs';
import {
  AdminProduct,
  AdminProductInput,
  PRODUCT_STATUSES,
  ProductStatus,
} from '../../models/admin-product.model';
import { AdminProductService } from '../../services/admin-product.service';
import { AdminStockService } from '../../services/admin-stock.service';
import { AuthService } from '../../services/auth.service';
import { openStockAdjustDialog } from '../stock-adjust-dialog';
import { AdminProductSpecs } from '../admin-product-specs/admin-product-specs';
import { CatalogService } from '../../services/catalog.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import Swal from 'sweetalert2';
import { ProductImage } from '../../models/product.model';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { scrollBehavior } from '../../utils/motion';

// The stock numbers must be whole numbers
function wholeNumber(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  return value === null || value === '' || Number.isInteger(value)
    ? null
    : { whole: true };
}

// The sale price must be lower than the normal price
function salePriceBelowPrice(group: AbstractControl): ValidationErrors | null {
  const price = group.get('price')?.value;
  const sale = group.get('sale_price')?.value;
  return price !== null && sale !== null && sale >= price
    ? { salePriceTooHigh: true }
    : null;
}

@Component({
  selector: 'app-admin-product-form',
  imports: [FormProblems, AdminProductSpecs, ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe],
  templateUrl: './admin-product-form.html',
  styleUrl: './admin-product-form.css',
  host: { class: 'admin-new admin-list' },
})
export class AdminProductForm implements OnDestroy {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(AdminProductService);
  private catalog = inject(CatalogService);
  private stockService = inject(AdminStockService);
  private auth = inject(AuthService);

  // Stock: "Adjust stock" needs inventory.adjust, the history needs inventory.view
  readonly canAdjustStock = this.auth.hasPermission('inventory.adjust');
  readonly canSeeStockHistory = this.auth.hasPermission('inventory.view');

  // The status menu (its names come from admin.products.status.*)
  readonly statuses = PRODUCT_STATUSES;

  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.group(
    {
      name: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(255),
      ]),
      name_km: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
      slug: this.fb.nonNullable.control('', [
        Validators.maxLength(255),
        Validators.pattern(/^[A-Za-z0-9_-]*$/),
      ]),
      category_id: new FormControl<number | null>(null, [Validators.required]),
      brand: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
      sku: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
      description: this.fb.nonNullable.control(''),
      description_km: this.fb.nonNullable.control(''),
      price: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(0),
        Validators.max(99999999.99),
      ]),
      sale_price: new FormControl<number | null>(null, [Validators.min(0)]),
      stock_quantity: new FormControl<number | null>(0, [
        Validators.required,
        Validators.min(0),
        wholeNumber,
      ]),
      low_stock_threshold: new FormControl<number | null>(5, [
        Validators.required,
        Validators.min(0),
        wholeNumber,
      ]),
      is_featured: this.fb.nonNullable.control(false),
      status: this.fb.nonNullable.control<ProductStatus>('draft'),
    },
    { validators: salePriceBelowPrice },
  );

  // Signals: the template updates automatically when they change
  productId = signal<number | null>(null); // null = a new product
  product = signal<AdminProduct | null>(null); // the product being edited
  categoryOptions = signal<{ id: number; label: string }[]>([]);
  loading = signal(true);
  notFound = signal(false);
  loadError = signal('');
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');
  serverErrors = signal<Record<string, string[]>>({});
  // The pictures, and the limits (the same as the API's)
  readonly maxImageBytes = 4 * 1024 * 1024; // 4 MB
  readonly maxFilesPerUpload = 10;
  readonly allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];

  images = signal<ProductImage[]>([]);
  altText = signal(''); // a description applied to the pictures of one upload
  imageBusy = signal(false); // true while a picture change is being sent
  imageError = signal('');

  // Used by unsavedChangesGuard: leaving with changes that are not saved asks first
  // (the specifications have their own Save button, so they are checked too)
  hasUnsavedChanges(): boolean {
    return this.form.dirty || !!this.specs()?.rows.dirty;
  }

  private specs = viewChild(AdminProductSpecs);

  // "Create and add pictures" opens the edit page, so it needs the right to edit too
  readonly canAddPictures = this.auth.hasPermission('products.update');
  private thenPictures = false; // open the pictures after creating?

  // The normal button (and the Enter key): back to the list after saving. A method, not
  // (click)="thenPictures = false": a handler that gives false would cancel the click.
  goToListNext(): void {
    this.thenPictures = false;
  }

  createWithPictures(form: HTMLFormElement): void {
    this.thenPictures = true;
    form.requestSubmit(); // the same as pressing "Create product"
  }

  private addPicturesButton = viewChild<ElementRef<HTMLButtonElement>>('addPicturesButton');
  private injector = inject(Injector);

  // Set when this page was opened by "Create and add pictures"
  private readonly opened = this.router.currentNavigation()?.extras.state as { pictures?: boolean; listUrl?: string } | undefined;

  // Where to go after saving: the products list, with the filters and page it had before
  private readonly listUrl = this.listWeCameFrom();
  private closed = false;

  ngOnDestroy(): void {
    this.closed = true;
  }

  private listWeCameFrom(): string {
    const before =
      this.opened?.listUrl ?? this.router.currentNavigation()?.previousNavigation?.finalUrl?.toString() ?? '';
    return /^\/admin\/products(\?|$)/.test(before) ? before : '/admin/products';
  }

  private async leave(message: string, picturesFor: number | null): Promise<void> {
    // The staff member already left while it was saving: do not pull them back
    if (!this.closed) {
      await (picturesFor === null
        ? this.router.navigateByUrl(this.listUrl)
        : // replaceUrl: Back then goes to the list, not to an empty "new product" form
          this.router.navigate(['/admin/products', picturesFor, 'edit'], {
            state: { pictures: true, listUrl: this.listUrl },
            replaceUrl: true,
          }));
    }
    // Only now: leaving may ask about the specifications, and a message would replace that question
    showToast('success', message);
  }

  ngOnInit(): void {
    // Runs on first load, and again if the address changes to another product
    this.route.paramMap.subscribe((params) => {
      const idText = params.get('id');
      const id = idText === null ? null : Number(idText);

      if (id !== null && (!Number.isInteger(id) || id < 1)) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.init(id);
    });
  }

  private init(id: number | null): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.loadError.set('');
    this.productId.set(id);
    this.product.set(null);
    this.images.set([]);
    this.imageError.set('');
    this.clearErrors();

    forkJoin({
      categories: this.catalog.getCategories(),
      product: id === null ? of(null) : this.productService.get(id),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ categories, product }) => {
          // The category menu: a parent, then its children indented
          const options: { id: number; label: string }[] = [];
          for (const category of categories) {
            options.push({ id: category.id, label: category.name });
            for (const child of category.children ?? []) {
              options.push({ id: child.id, label: `— ${child.name}` });
            }
          }

          // A product in a category that is hidden from the shop must still show its category
          if (
            product?.category &&
            !options.some((option) => option.id === product.category_id)
          ) {
            options.push({
              id: product.category_id,
              label: product.category.name,
            });
          }
          this.categoryOptions.set(options);

          if (product) {
            this.product.set(product);
            this.images.set(product.images ?? []);
            this.fillForm(product);
            if (this.opened?.pictures) {
              this.showPictures();
            }
          } else {
            this.resetForm();
          }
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

  // After "Create and add pictures": straight to the "Add pictures" button
  private showPictures(): void {
    afterNextRender(
      () => {
        const button = this.addPicturesButton()?.nativeElement;
        button?.scrollIntoView({ block: 'center' });
        button?.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }

  // The empty form for a new product
  private resetForm(): void {
    this.form.reset({
      name: '',
      name_km: '',
      slug: '',
      category_id: null,
      brand: '',
      sku: '',
      description: '',
      description_km: '',
      price: null,
      sale_price: null,
      stock_quantity: 0,
      low_stock_threshold: 5,
      is_featured: false,
      status: 'draft',
    });
    this.submitted.set(false);
  }

  // The form filled with a product's current values
  private fillForm(product: AdminProduct): void {
    this.form.reset({
      name: product.name,
      name_km: product.name_km ?? '',
      slug: product.slug,
      category_id: product.category_id,
      brand: product.brand ?? '',
      sku: product.sku ?? '',
      description: product.description ?? '',
      description_km: product.description_km ?? '',
      price: product.price,
      sale_price: product.sale_price,
      stock_quantity: product.stock_quantity,
      low_stock_threshold: product.low_stock_threshold,
      is_featured: product.is_featured,
      status: product.status,
    });
    this.submitted.set(false);
  }

  // What is sent to the API
  private buildPayload(): AdminProductInput {
    const value = this.form.getRawValue();
    const text = (input: string) => input.trim() || null;
    const slug = value.slug.trim();

    return {
      category_id: value.category_id as number,
      name: value.name.trim(),
      name_km: text(value.name_km),
      // An empty slug is left out: the server keeps or builds it
      ...(slug ? { slug } : {}),
      description: text(value.description),
      description_km: text(value.description_km),
      brand: text(value.brand),
      price: value.price as number,
      sale_price: value.sale_price,
      sku: text(value.sku),
      // The starting stock only: after that, stock changes through "Adjust stock"
      ...(this.productId() === null ? { stock_quantity: value.stock_quantity as number } : {}),
      low_stock_threshold: value.low_stock_threshold as number,
      is_featured: value.is_featured,
      status: value.status,
    };
  }

  // "Adjust stock": a change and a reason. The field then shows the new stock.
  async adjustStock(item: AdminProduct): Promise<void> {
    const movement = await openStockAdjustDialog(
      {
        productId: item.id,
        productName: item.name,
        variantId: null,
        optionLabel: null,
        current: item.stock_quantity,
      },
      this.stockService,
    );
    if (!movement) {
      return;
    }
    const stock = movement.quantity_after;
    this.product.set({ ...item, stock_quantity: stock, total_stock: stock });
    this.form.controls.stock_quantity.setValue(stock);
    this.form.controls.stock_quantity.markAsPristine();
  }

  save(): void {
    this.submitted.set(true);
    this.clearErrors();

    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      return;
    }

    this.saving.set(true);

    const id = this.productId();
    const payload = this.buildPayload();
    const request =
      id === null
        ? this.productService.create(payload)
        : this.productService.update(id, payload);

    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (saved) => {
        if (id === null) {
          this.form.markAsPristine(); // saved: leaving asks nothing
        } else {
          this.product.set(saved);
          this.fillForm(saved);
        }
        this.leave(
          translate(id === null ? 'admin.productForm.created' : 'admin.productForm.updated'),
          id === null && this.thenPictures ? saved.id : null,
        );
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
      // Validation errors from Laravel, grouped by field name
      this.serverErrors.set(err.error.errors);
      this.formError.set(translate('admin.common.checkFields'));
    } else {
      this.formError.set(apiErrorMessage(err));
    }
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  private clearErrors(): void {
    this.formError.set('');
    this.serverErrors.set({});
  }

  // The message to show under a field (the server's message first, then our own checks)
  errorFor(name: string): string {
    const server = this.serverErrors()[name]?.[0];
    if (server) {
      return server;
    }

    const control = this.form.get(name);
    const shown = !!control && (control.touched || this.submitted());

    if (
      name === 'sale_price' &&
      shown &&
      this.form.hasError('salePriceTooHigh')
    ) {
      return translate('admin.productForm.saleTooHigh');
    }
    if (!control || !shown || !control.errors) {
      return '';
    }

    // The template calls this on every render, so the message follows a language switch
    const errors = control.errors;
    if (errors['required']) return translate('admin.common.required');
    if (errors['whole']) return translate('admin.common.wholeNumber');
    if (errors['min']) return translate('admin.common.negative');
    if (errors['max']) return translate('admin.common.tooHigh');
    if (errors['maxlength']) return translate('admin.common.tooLong');
    if (errors['pattern']) return translate('admin.common.slugPattern');
    return translate('admin.common.checkValue');
  }

  onAltInput(event: Event): void {
    this.altText.set((event.target as HTMLInputElement).value);
  }

  // The staff member chose one or more files
  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = ''; // so the same file can be chosen again later

    const id = this.productId();
    if (id === null || files.length === 0) {
      return;
    }

    // Check the files here first, so a bad file never leaves the browser
    if (files.length > this.maxFilesPerUpload) {
      this.imageError.set(
        translate('admin.productForm.tooManyFiles', { count: this.maxFilesPerUpload }),
      );
      return;
    }

    const problems: string[] = [];
    for (const file of files) {
      if (!this.allowedImageTypes.includes(file.type)) {
        problems.push(translate('admin.productForm.badType', { name: file.name }));
      } else if (file.size > this.maxImageBytes) {
        problems.push(translate('admin.productForm.tooBig', { name: file.name }));
      }
    }
    if (problems.length > 0) {
      this.imageError.set(problems.join(' '));
      return;
    }

    this.imageError.set('');
    this.imageBusy.set(true);

    this.productService
      .uploadImages(id, files, this.altText().trim())
      .pipe(
        // Reload the product, so the pictures come back in the server's order
        switchMap(() => this.productService.get(id)),
        finalize(() => this.imageBusy.set(false)),
      )
      .subscribe({
        next: (product) => {
          this.images.set(product.images ?? []);
          this.altText.set('');
          showToast(
            'success',
            translate(files.length === 1 ? 'admin.productForm.pictureAdded' : 'admin.productForm.picturesAdded'),
          );
        },
        error: (err) => this.imageError.set(apiErrorMessage(err)),
      });
  }

  setMainImage(image: ProductImage): void {
    const id = this.productId();
    if (id === null || this.imageBusy()) {
      return;
    }

    this.imageBusy.set(true);
    this.imageError.set('');

    this.productService
      .setMainImage(id, image.id)
      .pipe(finalize(() => this.imageBusy.set(false)))
      .subscribe({
        next: (images) => {
          this.images.set(images);
          showToast('success', translate('admin.productForm.mainUpdated'));
        },
        error: (err) => this.imageError.set(apiErrorMessage(err)),
      });
  }

  deleteImage(image: ProductImage): void {
    const id = this.productId();
    if (id === null || this.imageBusy()) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.productForm.deletePictureTitle'),
      text: translate('admin.productForm.deletePictureText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('admin.common.keepIt'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.imageBusy.set(true);
      this.imageError.set('');

      this.productService
        .deleteImage(id, image.id)
        .pipe(
          // Reload: if the main picture was deleted, the server promoted another one
          switchMap(() => this.productService.get(id)),
          finalize(() => this.imageBusy.set(false)),
        )
        .subscribe({
          next: (product) => {
            this.images.set(product.images ?? []);
            showToast('success', translate('admin.productForm.pictureDeleted'));
          },
          error: (err) => this.imageError.set(apiErrorMessage(err)),
        });
    });
  }
}

