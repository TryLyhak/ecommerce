import {
  AdminProductService,
  PRODUCT_STATUS_LABELS,
  init_admin_product_model,
  init_admin_product_service
} from "./chunk-TXSHGABK.js";
import {
  CatalogService,
  init_catalog_service
} from "./chunk-23YBCQAR.js";
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-LKI2KIQF.js";
import {
  init_toast,
  require_sweetalert2_all,
  showToast
} from "./chunk-A2JB6WHQ.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-EVNE7OCY.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  init_router
} from "./chunk-B46AYEFA.js";
import {
  HttpErrorResponse,
  init_http
} from "./chunk-CJNXAFKA.js";
import "./chunk-PO3EUTTP.js";
import {
  Component,
  __decorate,
  finalize,
  forkJoin,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  of,
  signal,
  switchMap
} from "./chunk-MNWI47MZ.js";
import {
  __esm,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-product-form\admin-product-form.html
var admin_product_form_default;
var init_admin_product_form = __esm({
  "angular:jit:template:src\\app\\admin\\admin-product-form\\admin-product-form.html"() {
    admin_product_form_default = `<a routerLink="/admin/products" class="back-link"><i class="bi bi-arrow-left"></i> All products</a>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading...</p>\r
} @else if (notFound()) {\r
  <section class="card text-center">\r
    <h2>Product not found</h2>\r
  </section>\r
} @else if (loadError()) {\r
  <p class="state-text error">{{ loadError() }}</p>\r
} @else {\r
  <div class="form-heading">\r
    <h1>{{ productId() === null ? 'New product' : 'Edit product' }}</h1>\r
    @if (product(); as p) {\r
      @if (p.status === 'active') {\r
        <a [routerLink]="['/product', p.slug]" target="_blank" class="shop-link">\r
          View in the shop <i class="bi bi-box-arrow-up-right"></i>\r
        </a>\r
      }\r
    }\r
  </div>\r
\r
  @if (formError()) {\r
    <div class="error-box" role="alert">{{ formError() }}</div>\r
  }\r
\r
  <form [formGroup]="form" (ngSubmit)="save()" novalidate>\r
    <section class="card">\r
      <h2>Basic information</h2>\r
      <div class="form-grid">\r
        <label class="full-row">\r
          <span>Name</span>\r
          <input type="text" formControlName="name" />\r
          @if (errorFor('name')) { <small class="field-error">{{ errorFor('name') }}</small> }\r
        </label>\r
\r
        <label class="full-row">\r
          <span>Name in Khmer (optional)</span>\r
          <input type="text" formControlName="name_km" />\r
          @if (errorFor('name_km')) { <small class="field-error">{{ errorFor('name_km') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Category</span>\r
          <select formControlName="category_id">\r
            <option [ngValue]="null" disabled>Choose a category</option>\r
            @for (option of categoryOptions(); track option.id) {\r
              <option [ngValue]="option.id">{{ option.label }}</option>\r
            }\r
          </select>\r
          @if (errorFor('category_id')) { <small class="field-error">{{ errorFor('category_id') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Brand (optional)</span>\r
          <input type="text" formControlName="brand" />\r
          @if (errorFor('brand')) { <small class="field-error">{{ errorFor('brand') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>SKU (optional)</span>\r
          <input type="text" formControlName="sku" placeholder="For example PH-NOVA-001" />\r
          @if (errorFor('sku')) { <small class="field-error">{{ errorFor('sku') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Shop address (slug)</span>\r
          <input type="text" formControlName="slug" placeholder="Made from the name if left empty" />\r
          @if (productId() !== null) {\r
            <small class="hint">Changing it breaks old links to this product.</small>\r
          }\r
          @if (errorFor('slug')) { <small class="field-error">{{ errorFor('slug') }}</small> }\r
        </label>\r
\r
        <label class="full-row">\r
          <span>Description (optional)</span>\r
          <textarea rows="4" formControlName="description"></textarea>\r
          @if (errorFor('description')) { <small class="field-error">{{ errorFor('description') }}</small> }\r
        </label>\r
\r
        <label class="full-row">\r
          <span>Description in Khmer (optional)</span>\r
          <textarea rows="4" formControlName="description_km"></textarea>\r
          @if (errorFor('description_km')) { <small class="field-error">{{ errorFor('description_km') }}</small> }\r
        </label>\r
      </div>\r
    </section>\r
\r
    <section class="card">\r
      <h2>Price and stock</h2>\r
      <div class="form-grid">\r
        <label>\r
          <span>Price ($)</span>\r
          <input type="number" min="0" step="0.01" formControlName="price" />\r
          @if (errorFor('price')) { <small class="field-error">{{ errorFor('price') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Sale price ($, optional)</span>\r
          <input type="number" min="0" step="0.01" formControlName="sale_price" />\r
          @if (errorFor('sale_price')) { <small class="field-error">{{ errorFor('sale_price') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Stock quantity</span>\r
          <input type="number" min="0" step="1" formControlName="stock_quantity" />\r
          @if (errorFor('stock_quantity')) { <small class="field-error">{{ errorFor('stock_quantity') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Low stock warning at</span>\r
          <input type="number" min="0" step="1" formControlName="low_stock_threshold" />\r
          @if (errorFor('low_stock_threshold')) { <small class="field-error">{{ errorFor('low_stock_threshold') }}</small> }\r
        </label>\r
      </div>\r
    </section>\r
\r
    <section class="card">\r
      <h2>Visibility</h2>\r
      <div class="form-grid">\r
        <label>\r
          <span>Status</span>\r
          <select formControlName="status">\r
            @for (value of statuses; track value) {\r
              <option [value]="value">{{ statusLabels[value] }}</option>\r
            }\r
          </select>\r
          <small class="hint">Only active products appear in the shop.</small>\r
          @if (errorFor('status')) { <small class="field-error">{{ errorFor('status') }}</small> }\r
        </label>\r
\r
        <label class="check-row">\r
          <input type="checkbox" formControlName="is_featured" />\r
          <span>Featured product</span>\r
        </label>\r
      </div>\r
    </section>\r
\r
        <section class="card">\r
      <h2>Pictures</h2>\r
\r
      @if (productId() === null) {\r
        <p class="hint">Save the product first, then add its pictures here.</p>\r
      } @else {\r
        <p class="hint">\r
          Pictures are saved as soon as you add, change or remove them. JPG, PNG or WebP, up to 4 MB each.\r
          The main picture is the one shown on product cards.\r
        </p>\r
\r
        @if (images().length > 0) {\r
          <div class="image-grid">\r
            @for (image of images(); track image.id) {\r
              <figure class="image-tile" [class.is-main]="image.is_main">\r
                <img [src]="image.url" [alt]="image.alt_text || 'Product picture'" />\r
                @if (image.is_main) {\r
                  <span class="main-badge">Main</span>\r
                }\r
                <figcaption>\r
                  @if (!image.is_main) {\r
                    <button type="button" class="tile-button" (click)="setMainImage(image)" [disabled]="imageBusy()">\r
                      Make main\r
                    </button>\r
                  }\r
                  <button type="button" class="tile-button danger" (click)="deleteImage(image)" [disabled]="imageBusy()">\r
                    Delete\r
                  </button>\r
                </figcaption>\r
              </figure>\r
            }\r
          </div>\r
        } @else {\r
          <p class="hint">No pictures yet.</p>\r
        }\r
\r
        <div class="upload-box">\r
          <label class="alt-input">\r
            <span>Description of the pictures (optional)</span>\r
            <input type="text" maxlength="255" [value]="altText()" (input)="onAltInput($event)" />\r
          </label>\r
\r
          <label class="upload-button" [class.disabled]="imageBusy()">\r
            {{ imageBusy() ? 'Working...' : 'Add pictures' }}\r
            <input\r
              type="file"\r
              accept="image/jpeg,image/png,image/webp"\r
              multiple\r
              hidden\r
              [disabled]="imageBusy()"\r
              (change)="onFilesSelected($event)"\r
            />\r
          </label>\r
        </div>\r
\r
        @if (imageError()) {\r
          <p class="field-error image-error">{{ imageError() }}</p>\r
        }\r
      }\r
    </section>\r
\r
    <div class="form-actions">\r
      <button type="submit" class="save-button" [disabled]="saving()">\r
        {{ saving() ? 'Saving...' : productId() === null ? 'Create product' : 'Save changes' }}\r
      </button>\r
      <a routerLink="/admin/products" class="cancel-link">Cancel</a>\r
    </div>\r
  </form>\r
}`;
  }
});

// angular:jit:style:src\app\admin\admin-product-form\admin-product-form.css
var admin_product_form_default2;
var init_admin_product_form2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-product-form\\admin-product-form.css"() {
    admin_product_form_default2 = "/* src/app/admin/admin-product-form/admin-product-form.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.form-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.form-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.shop-link {\n  color: var(--accent);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.error-box {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1.25rem;\n  padding: 0.85rem 1rem;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.full-row {\n  grid-column: 1 / -1;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input[type=text],\n.form-grid input[type=number],\n.form-grid select,\n.form-grid textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus,\n.form-grid select:focus,\n.form-grid textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  padding-top: 1.4rem;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.images-note {\n  margin: 0 0 1rem;\n}\n.form-actions {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 700;\n  padding: 0.75rem 1.4rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.cancel-link {\n  color: var(--muted);\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.image-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  margin: 1rem 0;\n}\n.image-tile {\n  background: #f4f1eb;\n  border: 2px solid transparent;\n  border-radius: 12px;\n  margin: 0;\n  overflow: hidden;\n  position: relative;\n}\n.image-tile.is-main {\n  border-color: var(--accent);\n}\n.image-tile img {\n  aspect-ratio: 1 / 1;\n  display: block;\n  object-fit: cover;\n  width: 100%;\n}\n.main-badge {\n  background: var(--accent);\n  border-radius: 999px;\n  color: white;\n  font-size: 0.62rem;\n  font-weight: 700;\n  left: 8px;\n  letter-spacing: 0.05em;\n  padding: 0.2rem 0.55rem;\n  position: absolute;\n  text-transform: uppercase;\n  top: 8px;\n}\n.image-tile figcaption {\n  background: var(--surface);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: space-between;\n  padding: 0.5rem 0.6rem;\n}\n.tile-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0;\n}\n.tile-button.danger {\n  color: #c0392b;\n  margin-left: auto;\n}\n.tile-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.upload-box {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-top: 0.5rem;\n}\n.alt-input {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 0.3rem;\n  min-width: 220px;\n}\n.alt-input span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.alt-input input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.upload-button {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.2rem;\n}\n.upload-button:hover:not(.disabled) {\n  background: var(--accent);\n}\n.upload-button.disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.image-error {\n  margin: 0.75rem 0 0;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-product-form.css.map */\n";
  }
});

// src/app/admin/admin-product-form/admin-product-form.ts
function wholeNumber(control) {
  const value = control.value;
  return value === null || value === "" || Number.isInteger(value) ? null : { whole: true };
}
function salePriceBelowPrice(group) {
  const price = group.get("price")?.value;
  const sale = group.get("sale_price")?.value;
  return price !== null && sale !== null && sale >= price ? { salePriceTooHigh: true } : null;
}
var import_sweetalert2, AdminProductForm;
var init_admin_product_form3 = __esm({
  "src/app/admin/admin-product-form/admin-product-form.ts"() {
    init_tslib_es6();
    init_admin_product_form();
    init_admin_product_form2();
    init_http();
    init_core();
    init_forms();
    init_router();
    init_esm();
    init_admin_product_model();
    init_admin_product_service();
    init_catalog_service();
    init_api_error();
    init_toast();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    AdminProductForm = class AdminProductForm2 {
      fb = inject(FormBuilder);
      route = inject(ActivatedRoute);
      router = inject(Router);
      productService = inject(AdminProductService);
      catalog = inject(CatalogService);
      statusLabels = PRODUCT_STATUS_LABELS;
      statuses = Object.keys(PRODUCT_STATUS_LABELS);
      // The form and its rules (checked in the browser before anything is sent)
      form = this.fb.group({
        name: this.fb.nonNullable.control("", [
          Validators.required,
          Validators.maxLength(255)
        ]),
        name_km: this.fb.nonNullable.control("", [Validators.maxLength(255)]),
        slug: this.fb.nonNullable.control("", [
          Validators.maxLength(255),
          Validators.pattern(/^[A-Za-z0-9_-]*$/)
        ]),
        category_id: new FormControl(null, [Validators.required]),
        brand: this.fb.nonNullable.control("", [Validators.maxLength(255)]),
        sku: this.fb.nonNullable.control("", [Validators.maxLength(255)]),
        description: this.fb.nonNullable.control(""),
        description_km: this.fb.nonNullable.control(""),
        price: new FormControl(null, [
          Validators.required,
          Validators.min(0),
          Validators.max(9999999999e-2)
        ]),
        sale_price: new FormControl(null, [Validators.min(0)]),
        stock_quantity: new FormControl(0, [
          Validators.required,
          Validators.min(0),
          wholeNumber
        ]),
        low_stock_threshold: new FormControl(5, [
          Validators.required,
          Validators.min(0),
          wholeNumber
        ]),
        is_featured: this.fb.nonNullable.control(false),
        status: this.fb.nonNullable.control("draft")
      }, { validators: salePriceBelowPrice });
      // Signals: the template updates automatically when they change
      productId = signal(null);
      // null = a new product
      product = signal(null);
      // the product being edited
      categoryOptions = signal([]);
      loading = signal(true);
      notFound = signal(false);
      loadError = signal("");
      saving = signal(false);
      submitted = signal(false);
      formError = signal("");
      serverErrors = signal({});
      // The pictures, and the limits (the same as the API's)
      maxImageBytes = 4 * 1024 * 1024;
      // 4 MB
      maxFilesPerUpload = 10;
      allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
      images = signal([]);
      altText = signal("");
      // a description applied to the pictures of one upload
      imageBusy = signal(false);
      // true while a picture change is being sent
      imageError = signal("");
      ngOnInit() {
        this.route.paramMap.subscribe((params) => {
          const idText = params.get("id");
          const id = idText === null ? null : Number(idText);
          if (id !== null && (!Number.isInteger(id) || id < 1)) {
            this.notFound.set(true);
            this.loading.set(false);
            return;
          }
          this.init(id);
        });
      }
      init(id) {
        this.loading.set(true);
        this.notFound.set(false);
        this.loadError.set("");
        this.productId.set(id);
        this.product.set(null);
        this.images.set([]);
        this.imageError.set("");
        this.clearErrors();
        forkJoin({
          categories: this.catalog.getCategories(),
          product: id === null ? of(null) : this.productService.get(id)
        }).pipe(finalize(() => this.loading.set(false))).subscribe({
          next: ({ categories, product }) => {
            const options = [];
            for (const category of categories) {
              options.push({ id: category.id, label: category.name });
              for (const child of category.children ?? []) {
                options.push({ id: child.id, label: `\u2014 ${child.name}` });
              }
            }
            if (product?.category && !options.some((option) => option.id === product.category_id)) {
              options.push({
                id: product.category_id,
                label: product.category.name
              });
            }
            this.categoryOptions.set(options);
            if (product) {
              this.product.set(product);
              this.images.set(product.images ?? []);
              this.fillForm(product);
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
          }
        });
      }
      // The empty form for a new product
      resetForm() {
        this.form.reset({
          name: "",
          name_km: "",
          slug: "",
          category_id: null,
          brand: "",
          sku: "",
          description: "",
          description_km: "",
          price: null,
          sale_price: null,
          stock_quantity: 0,
          low_stock_threshold: 5,
          is_featured: false,
          status: "draft"
        });
        this.submitted.set(false);
      }
      // The form filled with a product's current values
      fillForm(product) {
        this.form.reset({
          name: product.name,
          name_km: product.name_km ?? "",
          slug: product.slug,
          category_id: product.category_id,
          brand: product.brand ?? "",
          sku: product.sku ?? "",
          description: product.description ?? "",
          description_km: product.description_km ?? "",
          price: product.price,
          sale_price: product.sale_price,
          stock_quantity: product.stock_quantity,
          low_stock_threshold: product.low_stock_threshold,
          is_featured: product.is_featured,
          status: product.status
        });
        this.submitted.set(false);
      }
      // What is sent to the API
      buildPayload() {
        const value = this.form.getRawValue();
        const text = (input) => input.trim() || null;
        const slug = value.slug.trim();
        return __spreadProps(__spreadValues({
          category_id: value.category_id,
          name: value.name.trim(),
          name_km: text(value.name_km)
        }, slug ? { slug } : {}), {
          description: text(value.description),
          description_km: text(value.description_km),
          brand: text(value.brand),
          price: value.price,
          sale_price: value.sale_price,
          sku: text(value.sku),
          stock_quantity: value.stock_quantity,
          low_stock_threshold: value.low_stock_threshold,
          is_featured: value.is_featured,
          status: value.status
        });
      }
      save() {
        this.submitted.set(true);
        this.clearErrors();
        if (this.form.invalid) {
          this.form.markAllAsTouched();
          return;
        }
        this.saving.set(true);
        const id = this.productId();
        const payload = this.buildPayload();
        const request = id === null ? this.productService.create(payload) : this.productService.update(id, payload);
        request.pipe(finalize(() => this.saving.set(false))).subscribe({
          next: (saved) => {
            if (id === null) {
              showToast("success", "Product created");
              this.router.navigate(["/admin/products", saved.id, "edit"]);
            } else {
              showToast("success", "Product updated");
              this.product.set(saved);
              this.fillForm(saved);
            }
          },
          error: (err) => this.handleSaveError(err)
        });
      }
      handleSaveError(err) {
        if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
          this.serverErrors.set(err.error.errors);
          this.formError.set("Please check the fields marked in red.");
        } else {
          this.formError.set(apiErrorMessage(err));
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      clearErrors() {
        this.formError.set("");
        this.serverErrors.set({});
      }
      // The message to show under a field (the server's message first, then our own checks)
      errorFor(name) {
        const server = this.serverErrors()[name]?.[0];
        if (server) {
          return server;
        }
        const control = this.form.get(name);
        const shown = !!control && (control.touched || this.submitted());
        if (name === "sale_price" && shown && this.form.hasError("salePriceTooHigh")) {
          return "The sale price must be lower than the price.";
        }
        if (!control || !shown || !control.errors) {
          return "";
        }
        const errors = control.errors;
        if (errors["required"])
          return "This field is required.";
        if (errors["whole"])
          return "Please enter a whole number.";
        if (errors["min"])
          return "The value cannot be negative.";
        if (errors["max"])
          return "The value is too high.";
        if (errors["maxlength"])
          return "This text is too long.";
        if (errors["pattern"])
          return "Use only letters, numbers, dashes and underscores.";
        return "Please check this value.";
      }
      onAltInput(event) {
        this.altText.set(event.target.value);
      }
      // The staff member chose one or more files
      onFilesSelected(event) {
        const input = event.target;
        const files = Array.from(input.files ?? []);
        input.value = "";
        const id = this.productId();
        if (id === null || files.length === 0) {
          return;
        }
        if (files.length > this.maxFilesPerUpload) {
          this.imageError.set(`You can add at most ${this.maxFilesPerUpload} pictures at once.`);
          return;
        }
        const problems = [];
        for (const file of files) {
          if (!this.allowedImageTypes.includes(file.type)) {
            problems.push(`${file.name}: only JPG, PNG or WebP pictures are allowed.`);
          } else if (file.size > this.maxImageBytes) {
            problems.push(`${file.name}: the file is larger than 4 MB.`);
          }
        }
        if (problems.length > 0) {
          this.imageError.set(problems.join(" "));
          return;
        }
        this.imageError.set("");
        this.imageBusy.set(true);
        this.productService.uploadImages(id, files, this.altText().trim()).pipe(
          // Reload the product, so the pictures come back in the server's order
          switchMap(() => this.productService.get(id)),
          finalize(() => this.imageBusy.set(false))
        ).subscribe({
          next: (product) => {
            this.images.set(product.images ?? []);
            this.altText.set("");
            showToast("success", files.length === 1 ? "Picture added" : "Pictures added");
          },
          error: (err) => this.imageError.set(apiErrorMessage(err))
        });
      }
      setMainImage(image) {
        const id = this.productId();
        if (id === null || this.imageBusy()) {
          return;
        }
        this.imageBusy.set(true);
        this.imageError.set("");
        this.productService.setMainImage(id, image.id).pipe(finalize(() => this.imageBusy.set(false))).subscribe({
          next: (images) => {
            this.images.set(images);
            showToast("success", "Main picture updated");
          },
          error: (err) => this.imageError.set(apiErrorMessage(err))
        });
      }
      deleteImage(image) {
        const id = this.productId();
        if (id === null || this.imageBusy()) {
          return;
        }
        import_sweetalert2.default.fire({
          title: "Delete this picture?",
          text: "The picture will be removed for good.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, delete it",
          cancelButtonText: "Keep it"
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.imageBusy.set(true);
          this.imageError.set("");
          this.productService.deleteImage(id, image.id).pipe(
            // Reload: if the main picture was deleted, the server promoted another one
            switchMap(() => this.productService.get(id)),
            finalize(() => this.imageBusy.set(false))
          ).subscribe({
            next: (product) => {
              this.images.set(product.images ?? []);
              showToast("success", "Picture deleted");
            },
            error: (err) => this.imageError.set(apiErrorMessage(err))
          });
        });
      }
    };
    AdminProductForm = __decorate([
      Component({
        selector: "app-admin-product-form",
        imports: [ReactiveFormsModule, RouterLink],
        template: admin_product_form_default,
        styles: [admin_product_form_default2]
      })
    ], AdminProductForm);
  }
});
init_admin_product_form3();
export {
  AdminProductForm
};
//# sourceMappingURL=chunk-O3SQGNES.js.map
