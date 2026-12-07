import {
  AdminOrderService
} from "./chunk-K5LC5T23.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS
} from "./chunk-KJ5HRY7T.js";
import {
  RouterLink
} from "./chunk-M3QW3S2N.js";
import {
  apiErrorMessage
} from "./chunk-646IUZ62.js";
import {
  CurrencyPipe,
  DatePipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-orders/admin-orders.ts
var _c0 = (a0) => ["/admin/orders", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminOrders_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", value_r3)("selected", ctx_r3.status() === value_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.statusLabels[value_r3]);
  }
}
function AdminOrders_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", value_r5)("selected", ctx_r3.paymentStatus() === value_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.paymentLabels[value_r5]);
  }
}
function AdminOrders_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", value_r6)("selected", ctx_r3.paymentMethod() === value_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.methodLabels[value_r6]);
  }
}
function AdminOrders_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function AdminOrders_Conditional_49_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      const searchBox_r2 = \u0275\u0275reference(10);
      return \u0275\u0275resetView(ctx_r3.clearFilters(searchBox_r2));
    });
    \u0275\u0275text(1, "Clear filters");
    \u0275\u0275elementEnd();
  }
}
function AdminOrders_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "Loading orders...");
    \u0275\u0275elementEnd();
  }
}
function AdminOrders_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.errorMessage());
  }
}
function AdminOrders_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "No orders match these filters.");
    \u0275\u0275elementEnd();
  }
}
function AdminOrders_Conditional_53_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "a", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td");
    \u0275\u0275text(17);
    \u0275\u0275elementStart(18, "small");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 20);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const order_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(18, _c0, order_r8.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(order_r8.order_number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", order_r8.customer == null ? null : order_r8.customer.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r8.customer == null ? null : order_r8.customer.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 13, order_r8.created_at, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r8.items_count);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", order_r8.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.statusLabels[order_r8.status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.methodLabels[order_r8.payment_method], " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.paymentLabels[order_r8.payment_status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 16, order_r8.total));
  }
}
function AdminOrders_Conditional_53_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 21)(1, "button", 23);
    \u0275\u0275listener("click", function AdminOrders_Conditional_53_Conditional_21_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 24);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 23);
    \u0275\u0275listener("click", function AdminOrders_Conditional_53_Conditional_21_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 25);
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
function AdminOrders_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "table", 19)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Payment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 20);
    \u0275\u0275text(17, "Total");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, AdminOrders_Conditional_53_For_20_Template, 23, 20, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(21, AdminOrders_Conditional_53_Conditional_21_Template, 9, 4, "nav", 21);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r3.orders());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.lastPage() > 1 ? 21 : -1);
  }
}
var AdminOrders = class _AdminOrders {
  orderService = inject(AdminOrderService);
  // Friendly texts and the choices for the filter menus
  statusLabels = ORDER_STATUS_LABELS;
  paymentLabels = PAYMENT_STATUS_LABELS;
  methodLabels = PAYMENT_METHOD_LABELS;
  statuses = Object.keys(ORDER_STATUS_LABELS);
  paymentStatuses = Object.keys(PAYMENT_STATUS_LABELS);
  methods = Object.keys(PAYMENT_METHOD_LABELS);
  // Signals: the template updates automatically when they change
  orders = signal([], ...ngDevMode ? [{ debugName: "orders" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  status = signal("", ...ngDevMode ? [{ debugName: "status" }] : []);
  paymentStatus = signal("", ...ngDevMode ? [{ debugName: "paymentStatus" }] : []);
  paymentMethod = signal("", ...ngDevMode ? [{ debugName: "paymentMethod" }] : []);
  sort = signal("newest", ...ngDevMode ? [{ debugName: "sort" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  hasFilters = computed(() => !!(this.search() || this.status() || this.paymentStatus() || this.paymentMethod() || this.sort() !== "newest"), ...ngDevMode ? [{ debugName: "hasFilters" }] : []);
  // Used to ignore an old answer when the filters change quickly
  requestNumber = 0;
  ngOnInit() {
    this.load(1);
  }
  load(page) {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set("");
    this.orderService.list({
      search: this.search(),
      status: this.status(),
      payment_status: this.paymentStatus(),
      payment_method: this.paymentMethod(),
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
        this.orders.set(response.data);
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
  setStatus(event) {
    this.status.set(this.valueOf(event));
    this.load(1);
  }
  setPaymentStatus(event) {
    this.paymentStatus.set(this.valueOf(event));
    this.load(1);
  }
  setPaymentMethod(event) {
    this.paymentMethod.set(this.valueOf(event));
    this.load(1);
  }
  setSort(event) {
    this.sort.set(this.valueOf(event));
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
    this.paymentStatus.set("");
    this.paymentMethod.set("");
    this.sort.set("newest");
    this.load(1);
  }
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }
  valueOf(event) {
    return event.target.value;
  }
  static \u0275fac = function AdminOrders_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminOrders)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminOrders, selectors: [["app-admin-orders"]], decls: 54, vars: 11, consts: [["searchBox", ""], [1, "page-heading"], [1, "count-text"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Order number, name, email or phone", 3, "keyup.enter", "value"], [3, "change"], ["value", "", 3, "selected"], [3, "value", "selected"], ["value", "newest", 3, "selected"], ["value", "oldest", 3, "selected"], ["value", "total_desc", 3, "selected"], ["value", "total_asc", 3, "selected"], ["type", "button", 1, "search-button", 3, "click"], ["type", "button", 1, "clear-button"], [1, "state-text"], [1, "state-text", "error"], ["type", "button", 1, "clear-button", 3, "click"], [1, "table-wrap"], [1, "orders-table"], [1, "num"], [1, "pagination-bar"], [1, "order-link", 3, "routerLink"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function AdminOrders_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 3)(6, "label", 4)(7, "span");
      \u0275\u0275text(8, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "input", 5, 0);
      \u0275\u0275listener("keyup.enter", function AdminOrders_Template_input_keyup_enter_9_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(10);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "label")(12, "span");
      \u0275\u0275text(13, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "select", 6);
      \u0275\u0275listener("change", function AdminOrders_Template_select_change_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatus($event));
      });
      \u0275\u0275elementStart(15, "option", 7);
      \u0275\u0275text(16, "All statuses");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(17, AdminOrders_For_18_Template, 2, 3, "option", 8, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "label")(20, "span");
      \u0275\u0275text(21, "Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "select", 6);
      \u0275\u0275listener("change", function AdminOrders_Template_select_change_22_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setPaymentStatus($event));
      });
      \u0275\u0275elementStart(23, "option", 7);
      \u0275\u0275text(24, "All payments");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(25, AdminOrders_For_26_Template, 2, 3, "option", 8, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "label")(28, "span");
      \u0275\u0275text(29, "Method");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "select", 6);
      \u0275\u0275listener("change", function AdminOrders_Template_select_change_30_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setPaymentMethod($event));
      });
      \u0275\u0275elementStart(31, "option", 7);
      \u0275\u0275text(32, "All methods");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(33, AdminOrders_For_34_Template, 2, 3, "option", 8, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "label")(36, "span");
      \u0275\u0275text(37, "Sort by");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "select", 6);
      \u0275\u0275listener("change", function AdminOrders_Template_select_change_38_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setSort($event));
      });
      \u0275\u0275elementStart(39, "option", 9);
      \u0275\u0275text(40, "Newest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "option", 10);
      \u0275\u0275text(42, "Oldest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "option", 11);
      \u0275\u0275text(44, "Total: high to low");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "option", 12);
      \u0275\u0275text(46, "Total: low to high");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "button", 13);
      \u0275\u0275listener("click", function AdminOrders_Template_button_click_47_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(10);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275text(48, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(49, AdminOrders_Conditional_49_Template, 2, 0, "button", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(50, AdminOrders_Conditional_50_Template, 2, 0, "p", 15)(51, AdminOrders_Conditional_51_Template, 2, 1, "p", 16)(52, AdminOrders_Conditional_52_Template, 2, 0, "p", 15)(53, AdminOrders_Conditional_53_Template, 22, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " order(s)");
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.status() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.statuses);
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.paymentStatus() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.paymentStatuses);
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.paymentMethod() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.methods);
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.sort() === "newest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "oldest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "total_desc");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "total_asc");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.hasFilters() ? 49 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 50 : ctx.errorMessage() ? 51 : ctx.orders().length === 0 ? 52 : 53);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 260px;\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.orders-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.orders-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.orders-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.8rem 1rem;\n  vertical-align: top;\n}\n.orders-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.orders-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.order-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed[_ngcontent-%COMP%], \n.status-processing[_ngcontent-%COMP%], \n.status-ready_to_ship[_ngcontent-%COMP%] {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped[_ngcontent-%COMP%] {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled[_ngcontent-%COMP%], \n.status-returned[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-orders.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminOrders, [{
    type: Component,
    args: [{ selector: "app-admin-orders", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<div class="page-heading">\r
  <h1>Orders</h1>\r
  <span class="count-text">{{ total() }} order(s)</span>\r
</div>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Order number, name, email or phone"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Status</span>\r
    <select (change)="setStatus($event)">\r
      <option value="" [selected]="status() === ''">All statuses</option>\r
      @for (value of statuses; track value) {\r
        <option [value]="value" [selected]="status() === value">{{ statusLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Payment</span>\r
    <select (change)="setPaymentStatus($event)">\r
      <option value="" [selected]="paymentStatus() === ''">All payments</option>\r
      @for (value of paymentStatuses; track value) {\r
        <option [value]="value" [selected]="paymentStatus() === value">{{ paymentLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Method</span>\r
    <select (change)="setPaymentMethod($event)">\r
      <option value="" [selected]="paymentMethod() === ''">All methods</option>\r
      @for (value of methods; track value) {\r
        <option [value]="value" [selected]="paymentMethod() === value">{{ methodLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Sort by</span>\r
    <select (change)="setSort($event)">\r
      <option value="newest" [selected]="sort() === 'newest'">Newest</option>\r
      <option value="oldest" [selected]="sort() === 'oldest'">Oldest</option>\r
      <option value="total_desc" [selected]="sort() === 'total_desc'">Total: high to low</option>\r
      <option value="total_asc" [selected]="sort() === 'total_asc'">Total: low to high</option>\r
    </select>\r
  </label>\r
\r
  <button type="button" class="search-button" (click)="applySearch(searchBox.value)">Search</button>\r
  @if (hasFilters()) {\r
    <button type="button" class="clear-button" (click)="clearFilters(searchBox)">Clear filters</button>\r
  }\r
</div>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading orders...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (orders().length === 0) {\r
  <p class="state-text">No orders match these filters.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="orders-table">\r
      <thead>\r
        <tr>\r
          <th>Order</th>\r
          <th>Customer</th>\r
          <th>Date</th>\r
          <th>Items</th>\r
          <th>Status</th>\r
          <th>Payment</th>\r
          <th class="num">Total</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (order of orders(); track order.id) {\r
          <tr>\r
            <td>\r
              <a [routerLink]="['/admin/orders', order.id]" class="order-link">{{ order.order_number }}</a>\r
            </td>\r
            <td>\r
              {{ order.customer?.name }}\r
              <small>{{ order.customer?.email }}</small>\r
            </td>\r
            <td>{{ order.created_at | date: 'medium' }}</td>\r
            <td>{{ order.items_count }}</td>\r
            <td>\r
              <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
            </td>\r
            <td>\r
              {{ methodLabels[order.payment_method] }}\r
              <small>{{ paymentLabels[order.payment_status] }}</small>\r
            </td>\r
            <td class="num">{{ order.total | currency }}</td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
\r
  @if (lastPage() > 1) {\r
    <nav class="pagination-bar">\r
      <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
        <i class="bi bi-arrow-left"></i> Previous\r
      </button>\r
      <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
      <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
        Next <i class="bi bi-arrow-right"></i>\r
      </button>\r
    </nav>\r
  }\r
}`, styles: ["/* src/app/admin/admin-orders/admin-orders.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input,\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 260px;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.orders-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.orders-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.orders-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.8rem 1rem;\n  vertical-align: top;\n}\n.orders-table tr:last-child td {\n  border-bottom: 0;\n}\n.orders-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.order-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-orders.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminOrders, { className: "AdminOrders", filePath: "src/app/admin/admin-orders/admin-orders.ts", lineNumber: 23 });
})();
export {
  AdminOrders
};
//# sourceMappingURL=chunk-B2NAL2Y3.js.map
