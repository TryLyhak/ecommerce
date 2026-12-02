import {
  AdminProductService,
  PRODUCT_STATUS_LABELS,
  init_admin_product_model,
  init_admin_product_service
} from "./chunk-F2HUWKK5.js";
import {
  CatalogService,
  init_catalog_service
} from "./chunk-DS3UI4X6.js";
import {
  init_toast,
  require_sweetalert2_all,
  showToast
} from "./chunk-A2JB6WHQ.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-KQMRQCMN.js";
import {
  AuthService,
  init_auth_service
} from "./chunk-DRWLM7X6.js";
import {
  RouterLink,
  init_router
} from "./chunk-ZMY5RSCM.js";
import "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import {
  Component,
  CurrencyPipe,
  __decorate,
  computed,
  finalize,
  init_common,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  signal
} from "./chunk-ZHB7FYOT.js";
import {
  __esm,
  __toESM
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-products\admin-products.html
var admin_products_default;
var init_admin_products = __esm({
  "angular:jit:template:src\\app\\admin\\admin-products\\admin-products.html"() {
    admin_products_default = `<div class="page-heading">\r
  <h1>Products</h1>\r
  <span class="count-text">{{ total() }} product(s)</span>\r
  @if (canCreate()) {\r
  <a routerLink="/admin/products/new" class="new-button"\r
    ><i class="bi bi-plus-lg"></i> New product</a\r
  >\r
  }\r
</div>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Name, SKU or brand"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Status</span>\r
    <select (change)="setStatusFilter($event)">\r
      <option value="" [selected]="status() === ''">All statuses</option>\r
      @for (value of statuses; track value) {\r
      <option [value]="value" [selected]="status() === value">\r
        {{ statusLabels[value] }}\r
      </option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Category</span>\r
    <select (change)="setCategory($event)">\r
      <option value="" [selected]="categoryId() === ''">All categories</option>\r
      @for (category of categories(); track category.id) {\r
      <option\r
        [value]="category.id"\r
        [selected]="categoryId() === '' + category.id"\r
      >\r
        {{ category.name }}\r
      </option>\r
      @for (child of category.children ?? []; track child.id) {\r
      <option [value]="child.id" [selected]="categoryId() === '' + child.id">\r
        &nbsp;&nbsp;\u2014 {{ child.name }}\r
      </option>\r
      } }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Sort by</span>\r
    <select (change)="setSort($event)">\r
      <option value="newest" [selected]="sort() === 'newest'">Newest</option>\r
      <option value="oldest" [selected]="sort() === 'oldest'">Oldest</option>\r
      <option value="name" [selected]="sort() === 'name'">Name</option>\r
      <option value="stock_asc" [selected]="sort() === 'stock_asc'">\r
        Stock: lowest first\r
      </option>\r
    </select>\r
  </label>\r
\r
  <label class="check-filter">\r
    <input\r
      type="checkbox"\r
      [checked]="lowStockOnly()"\r
      (change)="toggleLowStock($event)"\r
    />\r
    <span>Low stock only</span>\r
  </label>\r
\r
  <button\r
    type="button"\r
    class="search-button"\r
    (click)="applySearch(searchBox.value)"\r
  >\r
    Search\r
  </button>\r
  @if (hasFilters()) {\r
  <button type="button" class="clear-button" (click)="clearFilters(searchBox)">\r
    Clear filters\r
  </button>\r
  }\r
</div>\r
\r
@if (loading()) {\r
<p class="state-text">Loading products...</p>\r
} @else if (errorMessage()) {\r
<p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (products().length === 0) {\r
<p class="state-text">No products match these filters.</p>\r
} @else {\r
<div class="table-wrap">\r
  <table class="products-table">\r
    <thead>\r
      <tr>\r
        <th></th>\r
        <th>Product</th>\r
        <th>Category</th>\r
        <th class="num">Price</th>\r
        <th class="num">Stock</th>\r
        <th>Status</th>\r
        <th class="actions-col">Actions</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      @for (product of products(); track product.id) {\r
      <tr [class.busy-row]="busyId() === product.id">\r
        <td class="thumb-cell">\r
          @if (product.main_image) {\r
          <img [src]="product.main_image" [alt]="product.name" class="thumb" />\r
          } @else {\r
          <div class="thumb thumb-empty"><i class="bi bi-image"></i></div>\r
          }\r
        </td>\r
        <td>\r
          <strong>{{ product.name }}</strong>\r
          <small\r
            >{{ product.sku || 'No SKU' }}@if (product.brand) { \xB7 {{\r
            product.brand }} }</small\r
          >\r
        </td>\r
        <td>{{ product.category?.name ?? '\u2014' }}</td>\r
        <td class="num">\r
          @if (onSale(product)) { {{ product.sale_price | currency }}\r
          <small class="old-price">{{ product.price | currency }}</small>\r
          } @else { {{ product.price | currency }} }\r
        </td>\r
        <td class="num">\r
          {{ product.stock_quantity }} @if (product.stock_quantity === 0) {\r
          <small class="stock-out">Out of stock</small>\r
          } @else if (isLowStock(product)) {\r
          <small class="stock-low">Low</small>\r
          }\r
        </td>\r
        <td>\r
          <span class="status-badge status-{{ product.status }}"\r
            >{{ statusLabels[product.status] }}</span\r
          >\r
        </td>\r
                <td class="actions-col">\r
          @if (canUpdate()) {\r
            <a [routerLink]="['/admin/products', product.id, 'edit']" class="link-button">Edit</a>\r
\r
            @if (product.status !== 'active') {\r
              <button\r
                type="button"\r
                class="link-button"\r
                (click)="changeStatus(product, 'active')"\r
                [disabled]="busyId() !== null"\r
              >\r
                Publish\r
              </button>\r
            }\r
            @if (product.status !== 'archived') {\r
              <button\r
                type="button"\r
                class="link-button"\r
                (click)="changeStatus(product, 'archived')"\r
                [disabled]="busyId() !== null"\r
              >\r
                Archive\r
              </button>\r
            }\r
          }\r
          @if (canDelete()) {\r
            <button\r
              type="button"\r
              class="link-button danger"\r
              (click)="deleteProduct(product)"\r
              [disabled]="busyId() !== null"\r
            >\r
              Delete\r
            </button>\r
          }\r
        </td>\r
      </tr>\r
      }\r
    </tbody>\r
  </table>\r
</div>\r
\r
@if (lastPage() > 1) {\r
<nav class="pagination-bar">\r
  <button\r
    type="button"\r
    (click)="goToPage(currentPage() - 1)"\r
    [disabled]="currentPage() === 1"\r
  >\r
    <i class="bi bi-arrow-left"></i> Previous\r
  </button>\r
  <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
  <button\r
    type="button"\r
    (click)="goToPage(currentPage() + 1)"\r
    [disabled]="currentPage() === lastPage()"\r
  >\r
    Next <i class="bi bi-arrow-right"></i>\r
  </button>\r
</nav>\r
} }\r
`;
  }
});

// angular:jit:style:src\app\admin\admin-products\admin-products.css
var admin_products_default2;
var init_admin_products2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-products\\admin-products.css"() {
    admin_products_default2 = "/* src/app/admin/admin-products/admin-products.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input[type=text],\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 220px;\n}\n.check-filter {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.45rem !important;\n  padding-bottom: 0.55rem;\n}\n.check-filter span {\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.check-filter input {\n  accent-color: var(--accent);\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.products-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.products-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.products-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.7rem 1rem;\n  vertical-align: middle;\n}\n.products-table tr:last-child td {\n  border-bottom: 0;\n}\n.products-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.busy-row {\n  opacity: 0.5;\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.thumb-cell {\n  width: 56px;\n}\n.thumb {\n  background: #f4f1eb;\n  border-radius: 8px;\n  height: 44px;\n  object-fit: cover;\n  width: 44px;\n}\n.thumb-empty {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.old-price {\n  text-decoration: line-through;\n}\n.stock-out {\n  color: #c0392b !important;\n  font-weight: 700;\n}\n.stock-low {\n  color: #b86e00 !important;\n  font-weight: 700;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.link-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n}\n.status-draft {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-active {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-archived {\n  background: #eef1f5;\n  color: #5b6676;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.new-button {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n  text-decoration: none;\n}\n.new-button:hover {\n  background: var(--accent);\n}\na.link-button {\n  text-decoration: none;\n}\n/*# sourceMappingURL=admin-products.css.map */\n";
  }
});

// src/app/admin/admin-products/admin-products.ts
var import_sweetalert2, AdminProducts;
var init_admin_products3 = __esm({
  "src/app/admin/admin-products/admin-products.ts"() {
    init_tslib_es6();
    init_admin_products();
    init_admin_products2();
    init_core();
    init_common();
    init_esm();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_admin_product_model();
    init_admin_product_service();
    init_auth_service();
    init_catalog_service();
    init_api_error();
    init_toast();
    init_router();
    AdminProducts = class AdminProducts2 {
      productService = inject(AdminProductService);
      catalog = inject(CatalogService);
      auth = inject(AuthService);
      // Friendly texts and the choices for the filter menus
      statusLabels = PRODUCT_STATUS_LABELS;
      statuses = Object.keys(PRODUCT_STATUS_LABELS);
      // What this person may do (the API checks every action again)
      canUpdate = computed(() => this.auth.hasPermission("products.update"));
      canDelete = computed(() => this.auth.hasPermission("products.delete"));
      canCreate = computed(() => this.auth.hasPermission("products.create"));
      // Signals: the template updates automatically when they change
      products = signal([]);
      categories = signal([]);
      search = signal("");
      status = signal("");
      categoryId = signal("");
      lowStockOnly = signal(false);
      sort = signal("newest");
      currentPage = signal(1);
      lastPage = signal(1);
      total = signal(0);
      loading = signal(true);
      errorMessage = signal("");
      busyId = signal(null);
      // the product whose change is being sent
      hasFilters = computed(() => !!(this.search() || this.status() || this.categoryId() || this.lowStockOnly() || this.sort() !== "newest"));
      // Used to ignore an old answer when the filters change quickly
      requestNumber = 0;
      ngOnInit() {
        this.catalog.getCategories().subscribe({
          next: (categories) => this.categories.set(categories),
          error: (err) => console.error("Error loading categories:", err)
        });
        this.load(1);
      }
      load(page) {
        const requestNumber = ++this.requestNumber;
        this.loading.set(true);
        this.errorMessage.set("");
        this.productService.list({
          search: this.search(),
          status: this.status(),
          category_id: this.categoryId(),
          low_stock: this.lowStockOnly() ? 1 : void 0,
          sort: this.sort(),
          page
        }).pipe(finalize(() => {
          if (requestNumber === this.requestNumber) {
            this.loading.set(false);
          }
        })).subscribe({
          next: (response) => {
            if (requestNumber !== this.requestNumber) {
              return;
            }
            if (response.data.length === 0 && page > 1) {
              this.load(page - 1);
              return;
            }
            this.products.set(response.data);
            this.currentPage.set(response.meta.current_page);
            this.lastPage.set(response.meta.last_page);
            this.total.set(response.meta.total);
          },
          error: (err) => {
            if (requestNumber === this.requestNumber) {
              this.errorMessage.set(apiErrorMessage(err));
            }
          }
        });
      }
      // Any filter change starts again from page 1
      setStatusFilter(event) {
        this.status.set(this.valueOf(event));
        this.load(1);
      }
      setCategory(event) {
        this.categoryId.set(this.valueOf(event));
        this.load(1);
      }
      setSort(event) {
        this.sort.set(this.valueOf(event));
        this.load(1);
      }
      toggleLowStock(event) {
        this.lowStockOnly.set(event.target.checked);
        this.load(1);
      }
      applySearch(text) {
        this.search.set(text.trim());
        this.load(1);
      }
      clearFilters(searchBox) {
        searchBox.value = "";
        this.search.set("");
        this.status.set("");
        this.categoryId.set("");
        this.lowStockOnly.set(false);
        this.sort.set("newest");
        this.load(1);
      }
      goToPage(page) {
        if (page < 1 || page > this.lastPage()) {
          return;
        }
        this.load(page);
      }
      // The sale price counts only when it is lower than the normal price
      onSale(product) {
        return product.sale_price !== null && product.sale_price < product.price;
      }
      isLowStock(product) {
        return product.stock_quantity > 0 && product.stock_quantity <= product.low_stock_threshold;
      }
      // Publish or archive
      changeStatus(product, status) {
        if (this.busyId() !== null) {
          return;
        }
        const texts = {
          active: {
            title: "Publish this product?",
            text: `"${product.name}" will become visible in the shop.`,
            button: "Yes, publish",
            done: "Product published"
          },
          archived: {
            title: "Archive this product?",
            text: `"${product.name}" will be hidden from the shop. Its order history is kept.`,
            button: "Yes, archive",
            done: "Product archived"
          }
        };
        const wording = texts[status];
        import_sweetalert2.default.fire({
          title: wording.title,
          text: wording.text,
          icon: "question",
          showCancelButton: true,
          confirmButtonText: wording.button
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.busyId.set(product.id);
          this.productService.setStatus(product.id, status).pipe(finalize(() => this.busyId.set(null))).subscribe({
            next: () => {
              showToast("success", wording.done);
              this.load(this.currentPage());
            },
            error: (err) => showToast("error", apiErrorMessage(err))
          });
        });
      }
      // Delete for good (the server refuses if the product was ever ordered)
      deleteProduct(product) {
        if (this.busyId() !== null) {
          return;
        }
        import_sweetalert2.default.fire({
          title: "Delete this product?",
          text: `"${product.name}" and its images will be removed for good. This cannot be undone.`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, delete it",
          cancelButtonText: "Keep it"
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.busyId.set(product.id);
          this.productService.remove(product.id).pipe(finalize(() => this.busyId.set(null))).subscribe({
            next: () => {
              showToast("success", "Product deleted");
              this.load(this.currentPage());
            },
            // For example: "This product cannot be deleted because it is used in other records. Archive it instead."
            error: (err) => import_sweetalert2.default.fire({
              icon: "info",
              title: "Could not delete",
              text: apiErrorMessage(err)
            })
          });
        });
      }
      valueOf(event) {
        return event.target.value;
      }
    };
    AdminProducts = __decorate([
      Component({
        selector: "app-admin-products",
        imports: [CurrencyPipe, RouterLink],
        template: admin_products_default,
        styles: [admin_products_default2]
      })
    ], AdminProducts);
  }
});
init_admin_products3();
export {
  AdminProducts
};
//# sourceMappingURL=chunk-JZS6EXGM.js.map
