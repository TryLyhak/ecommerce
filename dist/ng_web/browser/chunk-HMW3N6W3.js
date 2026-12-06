import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  ORDER_STATUS_LABELS
} from "./chunk-42QFKM6W.js";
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
  HttpClient,
  Injectable,
  computed,
  environment,
  finalize,
  inject,
  map,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/services/admin-dashboard.service.ts
var AdminDashboardService = class _AdminDashboardService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/dashboard (needs reports.view)
  get() {
    return this.http.get(`${this.apiUrl}/admin/dashboard`).pipe(map((response) => response.data));
  }
  static \u0275fac = function AdminDashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminDashboardService, factory: _AdminDashboardService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-home/admin-home.ts
var _c0 = (a0) => ["/admin/orders", a0];
var _c1 = (a0) => ["/admin/products", a0, "edit"];
var _forTrack0 = ($index, $item) => $item.date;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.product_id;
function AdminHome_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function AdminHome_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loading() ? "Refreshing..." : "Refresh", " ");
  }
}
function AdminHome_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21);
    \u0275\u0275element(5, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 23);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, day_r3.sales));
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("height", ctx_r1.barHeight(day_r3.sales), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 7, day_r3.date, "EEE d"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", day_r3.orders, " order(s)");
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "No orders yet.");
    \u0275\u0275elementEnd();
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, order_r4.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(order_r4.order_number);
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(order_r4.order_number);
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div");
    \u0275\u0275conditionalCreate(2, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Conditional_2_Template, 2, 4, "a", 24)(3, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Conditional_3_Template, 2, 1, "strong");
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const order_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canOpenOrders() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", order_r4.customer, " \xB7 ", ctx_r1.statusLabels[order_r4.status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, order_r4.total));
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "No sales yet.");
    \u0275\u0275elementEnd();
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r5.units, " sold");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 3, item_r5.revenue));
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Nothing to restock right now.");
    \u0275\u0275elementEnd();
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c1, product_r6.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r6.name);
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r6.name);
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Out of stock ");
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const product_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", product_r6.stock_quantity, " left ");
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div");
    \u0275\u0275conditionalCreate(2, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_2_Template, 2, 4, "a", 24)(3, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_3_Template, 2, 1, "strong");
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 25);
    \u0275\u0275conditionalCreate(7, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_7_Template, 1, 0)(8, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Conditional_8_Template, 1, 1);
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canEditProducts() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r6.sku || "No SKU");
    \u0275\u0275advance();
    \u0275\u0275classProp("out", product_r6.stock_quantity === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r6.stock_quantity === 0 ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("warns at ", product_r6.low_stock_threshold);
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("and ", d_r7.low_stock_count - d_r7.low_stock_items.length, " more.");
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3, "Revenue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 11);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Money received (paid orders)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 9)(10, "span", 10);
    \u0275\u0275text(11, "Sales");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "strong", 11);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "small");
    \u0275\u0275text(16, "All orders except cancelled and returned");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 9)(18, "span", 10);
    \u0275\u0275text(19, "Orders");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "strong", 11);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "small");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 9)(25, "span", 10);
    \u0275\u0275text(26, "Customers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "strong", 11);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "small");
    \u0275\u0275text(30, "Registered customers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 9)(32, "span", 10);
    \u0275\u0275text(33, "Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "strong", 11);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "small");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 9)(39, "span", 10);
    \u0275\u0275text(40, "Low stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "strong", 11);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "small");
    \u0275\u0275text(44, "Active products to restock");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "section", 12)(46, "h2");
    \u0275\u0275text(47, "Last 7 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 13);
    \u0275\u0275repeaterCreate(49, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_50_Template, 11, 10, "div", 14, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "p", 15);
    \u0275\u0275text(52, "Sales per day, without cancelled and returned orders.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 16)(54, "section", 12)(55, "h2");
    \u0275\u0275text(56, "Recent orders");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(57, AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_57_Template, 2, 0, "p", 17);
    \u0275\u0275repeaterCreate(58, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_59_Template, 9, 6, "div", 18, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "section", 12)(61, "h2");
    \u0275\u0275text(62, "Best sellers");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(63, AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_63_Template, 2, 0, "p", 17);
    \u0275\u0275repeaterCreate(64, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_65_Template, 9, 5, "div", 18, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "section", 12)(67, "h2");
    \u0275\u0275text(68, "Low stock");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(69, AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_69_Template, 2, 0, "p", 17);
    \u0275\u0275repeaterCreate(70, AdminHome_Conditional_4_Conditional_1_Conditional_0_For_71_Template, 11, 6, "div", 18, _forTrack1);
    \u0275\u0275conditionalCreate(72, AdminHome_Conditional_4_Conditional_1_Conditional_0_Conditional_72_Template, 2, 1, "p", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "p", 19);
    \u0275\u0275text(74);
    \u0275\u0275pipe(75, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r7 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 15, d_r7.revenue));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 17, d_r7.sales));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(d_r7.orders_total);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", d_r7.orders_pending, " pending");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r7.customers_total);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(d_r7.products_active);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Active, of ", d_r7.products_total, " in total");
    \u0275\u0275advance();
    \u0275\u0275classProp("alert-card", d_r7.low_stock_count > 0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r7.low_stock_count);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(d_r7.last_7_days);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(d_r7.recent_orders.length === 0 ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r7.recent_orders);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(d_r7.best_sellers.length === 0 ? 63 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r7.best_sellers);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(d_r7.low_stock_items.length === 0 ? 69 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(d_r7.low_stock_items);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r7.low_stock_count > d_r7.low_stock_items.length ? 72 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Updated ", \u0275\u0275pipeBind2(75, 19, d_r7.generated_at, "medium"));
  }
}
function AdminHome_Conditional_4_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Loading the dashboard...");
    \u0275\u0275elementEnd();
  }
}
function AdminHome_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminHome_Conditional_4_Conditional_1_Conditional_0_Template, 76, 22)(1, AdminHome_Conditional_4_Conditional_1_Conditional_1_Template, 2, 0, "p", 7);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r1.dashboard()) ? 0 : 1, tmp_2_0);
  }
}
function AdminHome_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminHome_Conditional_4_Conditional_0_Template, 2, 1, "p", 6)(1, AdminHome_Conditional_4_Conditional_1_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 0 : 1);
  }
}
function AdminHome_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, " This is the admin area. Pick a page from the menu. The dashboard figures are for roles that can view reports. ");
    \u0275\u0275elementEnd();
  }
}
function AdminHome_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const permission_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(permission_r8);
  }
}
function AdminHome_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, AdminHome_Conditional_9_For_2_Template, 2, 1, "span", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.auth.permissions());
  }
}
function AdminHome_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "You have no admin permissions.");
    \u0275\u0275elementEnd();
  }
}
var AdminHome = class _AdminHome {
  auth = inject(AuthService);
  dashboardService = inject(AdminDashboardService);
  statusLabels = ORDER_STATUS_LABELS;
  // What this person may see and open (the API checks everything again)
  canSeeDashboard = computed(() => this.auth.hasPermission("reports.view"), ...ngDevMode ? [{ debugName: "canSeeDashboard" }] : []);
  canOpenOrders = computed(() => this.auth.hasPermission("orders.view"), ...ngDevMode ? [{ debugName: "canOpenOrders" }] : []);
  canEditProducts = computed(() => this.auth.hasPermission("products.update"), ...ngDevMode ? [{ debugName: "canEditProducts" }] : []);
  // Signals: the template updates automatically when they change
  dashboard = signal(null, ...ngDevMode ? [{ debugName: "dashboard" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  // The highest daily sales: the tallest bar of the chart
  maxDaySales = computed(() => Math.max(0, ...this.dashboard()?.last_7_days.map((day) => day.sales) ?? []), ...ngDevMode ? [{ debugName: "maxDaySales" }] : []);
  ngOnInit() {
    if (this.canSeeDashboard()) {
      this.load();
    }
  }
  load() {
    this.loading.set(true);
    this.errorMessage.set("");
    this.dashboardService.get().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (dashboard) => this.dashboard.set(dashboard),
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  // The height of a chart bar, as a percentage of the tallest one
  barHeight(sales) {
    const max = this.maxDaySales();
    if (max <= 0 || sales <= 0) {
      return 0;
    }
    return Math.max(3, Math.round(sales / max * 100));
  }
  static \u0275fac = function AdminHome_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminHome)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminHome, selectors: [["app-admin-home"]], decls: 11, vars: 5, consts: [[1, "page-heading"], ["type", "button", 1, "refresh-button", 3, "disabled"], [1, "intro"], [1, "card", "access-card"], [1, "chips"], ["type", "button", 1, "refresh-button", 3, "click", "disabled"], [1, "state-text", "error"], [1, "state-text"], [1, "stat-grid"], [1, "stat-card"], [1, "stat-label"], [1, "stat-value"], [1, "card"], [1, "bars"], [1, "bar-col"], [1, "chart-note"], [1, "two-columns"], [1, "muted-text"], [1, "list-row"], [1, "updated-text"], [1, "bar-value"], [1, "bar-track"], [1, "bar"], [1, "bar-label"], [1, "row-link", 3, "routerLink"], [1, "stock-text"], [1, "chip"]], template: function AdminHome_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h1");
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, AdminHome_Conditional_3_Template, 2, 2, "button", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(4, AdminHome_Conditional_4_Template, 2, 1)(5, AdminHome_Conditional_5_Template, 2, 0, "p", 2);
      \u0275\u0275elementStart(6, "section", 3)(7, "h2");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(9, AdminHome_Conditional_9_Template, 3, 0, "div", 4)(10, AdminHome_Conditional_10_Template, 2, 0, "p", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Welcome back, ", (tmp_0_0 = ctx.auth.user()) == null ? null : tmp_0_0.name);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canSeeDashboard() ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canSeeDashboard() ? 4 : 5);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Your access (", ctx.auth.permissions().length, " permissions)");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.permissions().length > 0 ? 9 : 10);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.refresh-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.9rem;\n}\n.refresh-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin-bottom: 1.5rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.stat-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));\n  margin-bottom: 1.25rem;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding: 1.1rem 1.2rem;\n}\n.stat-label[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.stat-value[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n}\n.stat-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.74rem;\n}\n.alert-card[_ngcontent-%COMP%] {\n  border-color: #e9b9b1;\n}\n.alert-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.two-columns[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.two-columns[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.two-columns[_ngcontent-%COMP%]    + .card[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n}\n.bars[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: grid;\n  gap: 0.6rem;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n}\n.bar-col[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  text-align: center;\n}\n.bar-value[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.bar-track[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  background: #f4f1eb;\n  border-radius: 8px;\n  display: flex;\n  height: 140px;\n  overflow: hidden;\n  width: 100%;\n}\n.bar[_ngcontent-%COMP%] {\n  background: var(--accent);\n  border-radius: 8px 8px 0 0;\n  width: 100%;\n}\n.bar-label[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.bar-col[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n}\n.chart-note[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.74rem;\n  margin: 1rem 0 0;\n}\n.list-row[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.55rem 0;\n}\n.list-row[_ngcontent-%COMP%]    + .list-row[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.list-row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.list-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.row-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.stock-text[_ngcontent-%COMP%] {\n  color: #b86e00;\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-align: right;\n}\n.stock-text.out[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.stock-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-weight: 400;\n}\n.muted-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 0;\n}\n.updated-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.74rem;\n  text-align: right;\n}\n.chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.chip[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.75rem;\n  padding: 0.25rem 0.7rem;\n}\n@media (max-width: 767px) {\n  .two-columns[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .bars[_ngcontent-%COMP%] {\n    gap: 0.3rem;\n  }\n  .bar-value[_ngcontent-%COMP%] {\n    font-size: 0.6rem;\n  }\n}\n/*# sourceMappingURL=admin-home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminHome, [{
    type: Component,
    args: [{ selector: "app-admin-home", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<div class="page-heading">\r
  <h1>Welcome back, {{ auth.user()?.name }}</h1>\r
  @if (canSeeDashboard()) {\r
    <button type="button" class="refresh-button" (click)="load()" [disabled]="loading()">\r
      {{ loading() ? 'Refreshing...' : 'Refresh' }}\r
    </button>\r
  }\r
</div>\r
\r
@if (canSeeDashboard()) {\r
  @if (errorMessage()) {\r
    <p class="state-text error">{{ errorMessage() }}</p>\r
  } @else {\r
    @if (dashboard(); as d) {\r
      <div class="stat-grid">\r
      <div class="stat-card">\r
        <span class="stat-label">Revenue</span>\r
        <strong class="stat-value">{{ d.revenue | currency }}</strong>\r
        <small>Money received (paid orders)</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Sales</span>\r
        <strong class="stat-value">{{ d.sales | currency }}</strong>\r
        <small>All orders except cancelled and returned</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Orders</span>\r
        <strong class="stat-value">{{ d.orders_total }}</strong>\r
        <small>{{ d.orders_pending }} pending</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Customers</span>\r
        <strong class="stat-value">{{ d.customers_total }}</strong>\r
        <small>Registered customers</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Products</span>\r
        <strong class="stat-value">{{ d.products_active }}</strong>\r
        <small>Active, of {{ d.products_total }} in total</small>\r
      </div>\r
      <div class="stat-card" [class.alert-card]="d.low_stock_count > 0">\r
        <span class="stat-label">Low stock</span>\r
        <strong class="stat-value">{{ d.low_stock_count }}</strong>\r
        <small>Active products to restock</small>\r
      </div>\r
    </div>\r
\r
    <section class="card">\r
      <h2>Last 7 days</h2>\r
      <div class="bars">\r
        @for (day of d.last_7_days; track day.date) {\r
          <div class="bar-col">\r
            <span class="bar-value">{{ day.sales | currency }}</span>\r
            <div class="bar-track">\r
              <div class="bar" [style.height.%]="barHeight(day.sales)"></div>\r
            </div>\r
            <span class="bar-label">{{ day.date | date: 'EEE d' }}</span>\r
            <small>{{ day.orders }} order(s)</small>\r
          </div>\r
        }\r
      </div>\r
      <p class="chart-note">Sales per day, without cancelled and returned orders.</p>\r
    </section>\r
\r
    <div class="two-columns">\r
      <section class="card">\r
        <h2>Recent orders</h2>\r
        @if (d.recent_orders.length === 0) {\r
          <p class="muted-text">No orders yet.</p>\r
        }\r
        @for (order of d.recent_orders; track order.id) {\r
          <div class="list-row">\r
            <div>\r
              @if (canOpenOrders()) {\r
                <a [routerLink]="['/admin/orders', order.id]" class="row-link">{{ order.order_number }}</a>\r
              } @else {\r
                <strong>{{ order.order_number }}</strong>\r
              }\r
              <small>{{ order.customer }} \xB7 {{ statusLabels[order.status] }}</small>\r
            </div>\r
            <strong>{{ order.total | currency }}</strong>\r
          </div>\r
        }\r
      </section>\r
\r
      <section class="card">\r
        <h2>Best sellers</h2>\r
        @if (d.best_sellers.length === 0) {\r
          <p class="muted-text">No sales yet.</p>\r
        }\r
        @for (item of d.best_sellers; track item.product_id) {\r
          <div class="list-row">\r
            <div>\r
              <strong>{{ item.name }}</strong>\r
              <small>{{ item.units }} sold</small>\r
            </div>\r
            <strong>{{ item.revenue | currency }}</strong>\r
          </div>\r
        }\r
      </section>\r
    </div>\r
\r
    <section class="card">\r
      <h2>Low stock</h2>\r
      @if (d.low_stock_items.length === 0) {\r
        <p class="muted-text">Nothing to restock right now.</p>\r
      }\r
      @for (product of d.low_stock_items; track product.id) {\r
        <div class="list-row">\r
          <div>\r
            @if (canEditProducts()) {\r
              <a [routerLink]="['/admin/products', product.id, 'edit']" class="row-link">{{ product.name }}</a>\r
            } @else {\r
              <strong>{{ product.name }}</strong>\r
            }\r
            <small>{{ product.sku || 'No SKU' }}</small>\r
          </div>\r
          <span class="stock-text" [class.out]="product.stock_quantity === 0">\r
            @if (product.stock_quantity === 0) { Out of stock } @else { {{ product.stock_quantity }} left }\r
            <small>warns at {{ product.low_stock_threshold }}</small>\r
          </span>\r
        </div>\r
      }\r
      @if (d.low_stock_count > d.low_stock_items.length) {\r
        <p class="muted-text">and {{ d.low_stock_count - d.low_stock_items.length }} more.</p>\r
      }\r
    </section>\r
\r
      <p class="updated-text">Updated {{ d.generated_at | date: 'medium' }}</p>\r
    } @else {\r
      <p class="state-text">Loading the dashboard...</p>\r
    }\r
  }\r
} @else {\r
  <p class="intro">\r
    This is the admin area. Pick a page from the menu. The dashboard figures are for roles that can view reports.\r
  </p>\r
}\r
\r
<section class="card access-card">\r
  <h2>Your access ({{ auth.permissions().length }} permissions)</h2>\r
  @if (auth.permissions().length > 0) {\r
    <div class="chips">\r
      @for (permission of auth.permissions(); track permission) {\r
        <span class="chip">{{ permission }}</span>\r
      }\r
    </div>\r
  } @else {\r
    <p class="intro">You have no admin permissions.</p>\r
  }\r
</section>`, styles: ["/* src/app/admin/admin-home/admin-home.css */\n.page-heading {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.refresh-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.9rem;\n}\n.refresh-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin-bottom: 1.5rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.stat-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));\n  margin-bottom: 1.25rem;\n}\n.stat-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding: 1.1rem 1.2rem;\n}\n.stat-label {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.stat-value {\n  color: var(--ink);\n  font-size: 1.6rem;\n}\n.stat-card small {\n  color: var(--muted);\n  font-size: 0.74rem;\n}\n.alert-card {\n  border-color: #e9b9b1;\n}\n.alert-card .stat-value {\n  color: #c0392b;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.two-columns {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.two-columns .card {\n  margin-bottom: 0;\n}\n.two-columns + .card {\n  margin-top: 1.25rem;\n}\n.bars {\n  align-items: flex-end;\n  display: grid;\n  gap: 0.6rem;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n}\n.bar-col {\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  text-align: center;\n}\n.bar-value {\n  color: var(--ink);\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.bar-track {\n  align-items: flex-end;\n  background: #f4f1eb;\n  border-radius: 8px;\n  display: flex;\n  height: 140px;\n  overflow: hidden;\n  width: 100%;\n}\n.bar {\n  background: var(--accent);\n  border-radius: 8px 8px 0 0;\n  width: 100%;\n}\n.bar-label {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.bar-col small {\n  color: var(--muted);\n  font-size: 0.68rem;\n}\n.chart-note {\n  color: var(--muted);\n  font-size: 0.74rem;\n  margin: 1rem 0 0;\n}\n.list-row {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.55rem 0;\n}\n.list-row + .list-row {\n  border-top: 1px solid var(--line);\n}\n.list-row div {\n  display: flex;\n  flex-direction: column;\n}\n.list-row small {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.row-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.stock-text {\n  color: #b86e00;\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-align: right;\n}\n.stock-text.out {\n  color: #c0392b;\n}\n.stock-text small {\n  color: var(--muted);\n  display: block;\n  font-weight: 400;\n}\n.muted-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 0;\n}\n.updated-text {\n  color: var(--muted);\n  font-size: 0.74rem;\n  text-align: right;\n}\n.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.chip {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.75rem;\n  padding: 0.25rem 0.7rem;\n}\n@media (max-width: 767px) {\n  .two-columns {\n    grid-template-columns: 1fr;\n  }\n  .bars {\n    gap: 0.3rem;\n  }\n  .bar-value {\n    font-size: 0.6rem;\n  }\n}\n/*# sourceMappingURL=admin-home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminHome, { className: "AdminHome", filePath: "src/app/admin/admin-home/admin-home.ts", lineNumber: 17 });
})();
export {
  AdminHome
};
//# sourceMappingURL=chunk-HMW3N6W3.js.map
