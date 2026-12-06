import {
  PRODUCT_STATUS_LABELS
} from "./chunk-4BXR3H5P.js";
import {
  AdminProductService
} from "./chunk-PRO3677S.js";
import {
  CatalogService
} from "./chunk-YVP4PYSM.js";
import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  RouterLink
} from "./chunk-M3QW3S2N.js";
import {
  require_sweetalert2_all,
  showToast
} from "./chunk-AGEWHL7N.js";
import {
  apiErrorMessage
} from "./chunk-646IUZ62.js";
import {
  CurrencyPipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  __toESM,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-products/admin-products.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = () => [];
var _c1 = (a0) => ["/admin/products", a0, "edit"];
var _c2 = (a0) => ["/admin/products", a0, "variants"];
var _forTrack0 = ($index, $item) => $item.id;
function AdminProducts_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 3);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275text(2, " New product");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", value_r3)("selected", ctx_r3.status() === value_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.statusLabels[value_r3], " ");
  }
}
function AdminProducts_For_27_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const child_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", child_r5.id)("selected", ctx_r3.categoryId() === "" + child_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xA0\xA0\u2014 ", child_r5.name, " ");
  }
}
function AdminProducts_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, AdminProducts_For_27_For_3_Template, 2, 3, "option", 9, _forTrack0);
  }
  if (rf & 2) {
    const category_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", category_r6.id)("selected", ctx_r3.categoryId() === "" + category_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r6.name, " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(category_r6.children ?? \u0275\u0275pureFunction0(3, _c0));
  }
}
function AdminProducts_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function AdminProducts_Conditional_46_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      const searchBox_r2 = \u0275\u0275reference(11);
      return \u0275\u0275resetView(ctx_r3.clearFilters(searchBox_r2));
    });
    \u0275\u0275text(1, " Clear filters ");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1, "Loading products...");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.errorMessage());
  }
}
function AdminProducts_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1, "No products match these filters.");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 29);
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", product_r8.main_image, \u0275\u0275sanitizeUrl)("alt", product_r8.name);
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", product_r8.brand, " ");
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
    \u0275\u0275elementStart(2, "small", 35);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 2, product_r8.sale_price), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, product_r8.price));
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, product_r8.price), " ");
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1, "Out of stock");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 32);
    \u0275\u0275text(1, "Low");
    \u0275\u0275elementEnd();
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const product_r8 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changeStatus(product_r8, "active"));
    });
    \u0275\u0275text(1, " Publish ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r3.busyId() !== null);
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const product_r8 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changeStatus(product_r8, "archived"));
    });
    \u0275\u0275text(1, " Archive ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r3.busyId() !== null);
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 36);
    \u0275\u0275text(3, "Variants");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_4_Template, 2, 1, "button", 37);
    \u0275\u0275conditionalCreate(5, AdminProducts_Conditional_50_For_19_Conditional_23_Conditional_5_Template, 2, 1, "button", 37);
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c1, product_r8.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c2, product_r8.id));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(product_r8.status !== "active" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r8.status !== "archived" ? 5 : -1);
  }
}
function AdminProducts_Conditional_50_For_19_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function AdminProducts_Conditional_50_For_19_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const product_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.deleteProduct(product_r8));
    });
    \u0275\u0275text(1, " Delete ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r3.busyId() !== null);
  }
}
function AdminProducts_Conditional_50_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 28);
    \u0275\u0275conditionalCreate(2, AdminProducts_Conditional_50_For_19_Conditional_2_Template, 1, 2, "img", 29)(3, AdminProducts_Conditional_50_For_19_Conditional_3_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td")(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275conditionalCreate(9, AdminProducts_Conditional_50_For_19_Conditional_9_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 24);
    \u0275\u0275conditionalCreate(13, AdminProducts_Conditional_50_For_19_Conditional_13_Template, 5, 6)(14, AdminProducts_Conditional_50_For_19_Conditional_14_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 24);
    \u0275\u0275text(16);
    \u0275\u0275conditionalCreate(17, AdminProducts_Conditional_50_For_19_Conditional_17_Template, 2, 0, "small", 31)(18, AdminProducts_Conditional_50_For_19_Conditional_18_Template, 2, 0, "small", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td")(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td", 25);
    \u0275\u0275conditionalCreate(23, AdminProducts_Conditional_50_For_19_Conditional_23_Template, 6, 8);
    \u0275\u0275conditionalCreate(24, AdminProducts_Conditional_50_For_19_Conditional_24_Template, 2, 1, "button", 33);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const product_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("busy-row", ctx_r3.busyId() === product_r8.id);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(product_r8.main_image ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(product_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r8.sku || "No SKU");
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r8.brand ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((product_r8.category == null ? null : product_r8.category.name) ?? "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.onSale(product_r8) ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", product_r8.stock_quantity, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r8.stock_quantity === 0 ? 17 : ctx_r3.isLowStock(product_r8) ? 18 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", product_r8.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.statusLabels[product_r8.status]);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.canUpdate() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.canDelete() ? 24 : -1);
  }
}
function AdminProducts_Conditional_50_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 27)(1, "button", 40);
    \u0275\u0275listener("click", function AdminProducts_Conditional_50_Conditional_20_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 41);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 40);
    \u0275\u0275listener("click", function AdminProducts_Conditional_50_Conditional_20_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r3.currentPage(), " of ", ctx_r3.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === ctx_r3.lastPage());
  }
}
function AdminProducts_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "table", 23)(2, "thead")(3, "tr");
    \u0275\u0275element(4, "th");
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 24);
    \u0275\u0275text(10, "Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 24);
    \u0275\u0275text(12, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 25);
    \u0275\u0275text(16, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, AdminProducts_Conditional_50_For_19_Template, 25, 16, "tr", 26, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(20, AdminProducts_Conditional_50_Conditional_20_Template, 9, 4, "nav", 27);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r3.products());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.lastPage() > 1 ? 20 : -1);
  }
}
var AdminProducts = class _AdminProducts {
  productService = inject(AdminProductService);
  catalog = inject(CatalogService);
  auth = inject(AuthService);
  // Friendly texts and the choices for the filter menus
  statusLabels = PRODUCT_STATUS_LABELS;
  statuses = Object.keys(PRODUCT_STATUS_LABELS);
  // What this person may do (the API checks every action again)
  canUpdate = computed(() => this.auth.hasPermission("products.update"), ...ngDevMode ? [{ debugName: "canUpdate" }] : []);
  canDelete = computed(() => this.auth.hasPermission("products.delete"), ...ngDevMode ? [{ debugName: "canDelete" }] : []);
  canCreate = computed(() => this.auth.hasPermission("products.create"), ...ngDevMode ? [{ debugName: "canCreate" }] : []);
  // Signals: the template updates automatically when they change
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  status = signal("", ...ngDevMode ? [{ debugName: "status" }] : []);
  categoryId = signal("", ...ngDevMode ? [{ debugName: "categoryId" }] : []);
  lowStockOnly = signal(false, ...ngDevMode ? [{ debugName: "lowStockOnly" }] : []);
  sort = signal("newest", ...ngDevMode ? [{ debugName: "sort" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busyId = signal(null, ...ngDevMode ? [{ debugName: "busyId" }] : []);
  // the product whose change is being sent
  hasFilters = computed(() => !!(this.search() || this.status() || this.categoryId() || this.lowStockOnly() || this.sort() !== "newest"), ...ngDevMode ? [{ debugName: "hasFilters" }] : []);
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
  static \u0275fac = function AdminProducts_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminProducts)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProducts, selectors: [["app-admin-products"]], decls: 51, vars: 12, consts: [["searchBox", ""], [1, "page-heading"], [1, "count-text"], ["routerLink", "/admin/products/new", 1, "new-button"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Name, SKU or brand", 3, "keyup.enter", "value"], [3, "change"], ["value", "", 3, "selected"], [3, "value", "selected"], ["value", "newest", 3, "selected"], ["value", "oldest", 3, "selected"], ["value", "name", 3, "selected"], ["value", "stock_asc", 3, "selected"], [1, "check-filter"], ["type", "checkbox", 3, "change", "checked"], ["type", "button", 1, "search-button", 3, "click"], ["type", "button", 1, "clear-button"], [1, "state-text"], [1, "state-text", "error"], [1, "bi", "bi-plus-lg"], ["type", "button", 1, "clear-button", 3, "click"], [1, "table-wrap"], [1, "products-table"], [1, "num"], [1, "actions-col"], [3, "busy-row"], [1, "pagination-bar"], [1, "thumb-cell"], [1, "thumb", 3, "src", "alt"], [1, "thumb", "thumb-empty"], [1, "stock-out"], [1, "stock-low"], ["type", "button", 1, "link-button", "danger", 3, "disabled"], [1, "bi", "bi-image"], [1, "old-price"], [1, "link-button", 3, "routerLink"], ["type", "button", 1, "link-button", 3, "disabled"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 1, "link-button", "danger", 3, "click", "disabled"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function AdminProducts_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, AdminProducts_Conditional_5_Template, 3, 0, "a", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4)(7, "label", 5)(8, "span");
      \u0275\u0275text(9, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 6, 0);
      \u0275\u0275listener("keyup.enter", function AdminProducts_Template_input_keyup_enter_10_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(11);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "label")(13, "span");
      \u0275\u0275text(14, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "select", 7);
      \u0275\u0275listener("change", function AdminProducts_Template_select_change_15_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatusFilter($event));
      });
      \u0275\u0275elementStart(16, "option", 8);
      \u0275\u0275text(17, "All statuses");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(18, AdminProducts_For_19_Template, 2, 3, "option", 9, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "label")(21, "span");
      \u0275\u0275text(22, "Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "select", 7);
      \u0275\u0275listener("change", function AdminProducts_Template_select_change_23_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setCategory($event));
      });
      \u0275\u0275elementStart(24, "option", 8);
      \u0275\u0275text(25, "All categories");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(26, AdminProducts_For_27_Template, 4, 4, null, null, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "label")(29, "span");
      \u0275\u0275text(30, "Sort by");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "select", 7);
      \u0275\u0275listener("change", function AdminProducts_Template_select_change_31_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setSort($event));
      });
      \u0275\u0275elementStart(32, "option", 10);
      \u0275\u0275text(33, "Newest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "option", 11);
      \u0275\u0275text(35, "Oldest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "option", 12);
      \u0275\u0275text(37, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "option", 13);
      \u0275\u0275text(39, " Stock: lowest first ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(40, "label", 14)(41, "input", 15);
      \u0275\u0275listener("change", function AdminProducts_Template_input_change_41_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.toggleLowStock($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "span");
      \u0275\u0275text(43, "Low stock only");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "button", 16);
      \u0275\u0275listener("click", function AdminProducts_Template_button_click_44_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(11);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275text(45, " Search ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(46, AdminProducts_Conditional_46_Template, 2, 0, "button", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(47, AdminProducts_Conditional_47_Template, 2, 0, "p", 18)(48, AdminProducts_Conditional_48_Template, 2, 1, "p", 19)(49, AdminProducts_Conditional_49_Template, 2, 0, "p", 18)(50, AdminProducts_Conditional_50_Template, 21, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " product(s)");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canCreate() ? 5 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.status() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.statuses);
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.categoryId() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.categories());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.sort() === "newest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "oldest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "name");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "stock_asc");
      \u0275\u0275advance(3);
      \u0275\u0275property("checked", ctx.lowStockOnly());
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.hasFilters() ? 46 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 47 : ctx.errorMessage() ? 48 : ctx.products().length === 0 ? 49 : 50);
    }
  }, dependencies: [RouterLink, CurrencyPipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 220px;\n}\n.check-filter[_ngcontent-%COMP%] {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.45rem !important;\n  padding-bottom: 0.55rem;\n}\n.check-filter[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.check-filter[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.products-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.products-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.products-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.7rem 1rem;\n  vertical-align: middle;\n}\n.products-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.products-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.busy-row[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.thumb-cell[_ngcontent-%COMP%] {\n  width: 56px;\n}\n.thumb[_ngcontent-%COMP%] {\n  background: #f4f1eb;\n  border-radius: 8px;\n  height: 44px;\n  object-fit: cover;\n  width: 44px;\n}\n.thumb-empty[_ngcontent-%COMP%] {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.old-price[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n.stock-out[_ngcontent-%COMP%] {\n  color: #c0392b !important;\n  font-weight: 700;\n}\n.stock-low[_ngcontent-%COMP%] {\n  color: #b86e00 !important;\n  font-weight: 700;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.link-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n}\n.status-draft[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-active[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-archived[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  color: #5b6676;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.new-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n  text-decoration: none;\n}\n.new-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n}\na.link-button[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n/*# sourceMappingURL=admin-products.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminProducts, [{
    type: Component,
    args: [{ selector: "app-admin-products", imports: [CurrencyPipe, RouterLink], template: `<div class="page-heading">\r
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
          <a\r
            [routerLink]="['/admin/products', product.id, 'edit']"\r
            class="link-button"\r
            >Edit</a\r
          >\r
          <a\r
            [routerLink]="['/admin/products', product.id, 'variants']"\r
            class="link-button"\r
            >Variants</a\r
          >\r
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
          } @if (product.status !== 'archived') {\r
          <button\r
            type="button"\r
            class="link-button"\r
            (click)="changeStatus(product, 'archived')"\r
            [disabled]="busyId() !== null"\r
          >\r
            Archive\r
          </button>\r
          } } @if (canDelete()) {\r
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
`, styles: ["/* src/app/admin/admin-products/admin-products.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input[type=text],\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 220px;\n}\n.check-filter {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.45rem !important;\n  padding-bottom: 0.55rem;\n}\n.check-filter span {\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.check-filter input {\n  accent-color: var(--accent);\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.products-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.products-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.products-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.7rem 1rem;\n  vertical-align: middle;\n}\n.products-table tr:last-child td {\n  border-bottom: 0;\n}\n.products-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.busy-row {\n  opacity: 0.5;\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.thumb-cell {\n  width: 56px;\n}\n.thumb {\n  background: #f4f1eb;\n  border-radius: 8px;\n  height: 44px;\n  object-fit: cover;\n  width: 44px;\n}\n.thumb-empty {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.old-price {\n  text-decoration: line-through;\n}\n.stock-out {\n  color: #c0392b !important;\n  font-weight: 700;\n}\n.stock-low {\n  color: #b86e00 !important;\n  font-weight: 700;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.link-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n}\n.status-draft {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-active {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-archived {\n  background: #eef1f5;\n  color: #5b6676;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.new-button {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n  text-decoration: none;\n}\n.new-button:hover {\n  background: var(--accent);\n}\na.link-button {\n  text-decoration: none;\n}\n/*# sourceMappingURL=admin-products.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminProducts, { className: "AdminProducts", filePath: "src/app/admin/admin-products/admin-products.ts", lineNumber: 24 });
})();
export {
  AdminProducts
};
//# sourceMappingURL=chunk-PP5QKAGY.js.map
