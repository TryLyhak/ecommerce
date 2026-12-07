import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS
} from "./chunk-KOGZWMD5.js";
import {
  AdminCustomerService
} from "./chunk-NMPVJ3PU.js";
import {
  ActivatedRoute,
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
  CurrencyPipe,
  DatePipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  HttpErrorResponse,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-customer-detail/admin-customer-detail.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = (a0) => ["/admin/orders", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminCustomerDetail_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Loading the customer...");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomerDetail_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "h2");
    \u0275\u0275text(2, "Customer not found");
    \u0275\u0275elementEnd()();
  }
}
function AdminCustomerDetail_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.changeStatus(false));
    });
    \u0275\u0275text(1, " Deactivate account ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.changeStatus(true));
    });
    \u0275\u0275text(1, " Activate account ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_0_Template, 2, 1, "button", 17)(1, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Conditional_1_Template, 2, 1, "button", 18);
  }
  if (rf & 2) {
    const c_r4 = \u0275\u0275nextContext();
    \u0275\u0275conditional(c_r4.is_active ? 0 : 1);
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, " This account is deactivated. The customer is signed out and cannot sign in. Their orders were not changed. ");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, "This customer has not placed any orders.");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, order_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(order_r5.order_number);
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(order_r5.order_number);
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div");
    \u0275\u0275conditionalCreate(2, AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Conditional_2_Template, 2, 4, "a", 21)(3, AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Conditional_3_Template, 2, 1, "strong");
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const order_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.canOpenOrders() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind2(6, 9, order_r5.created_at, "medium"), " \xB7 ", ctx_r0.methodLabels[order_r5.payment_method], " \xB7 ", ctx_r0.paymentLabels[order_r5.payment_status], " ");
    \u0275\u0275advance(3);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", order_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[order_r5.status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 12, order_r5.total));
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Showing the ", c_r4.recent_orders.length, " newest of ", c_r4.orders_count, " orders.");
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const c_r4 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, c_r4.last_order_at, "medium"), " ");
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, "No saved addresses.");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em", 23);
    \u0275\u0275text(1, "Default");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const address_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", address_r6.district, ", ");
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Conditional_3_Template, 2, 0, "em", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275conditionalCreate(8, AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Conditional_8_Template, 1, 1);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const address_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", address_r6.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(address_r6.is_default ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", address_r6.recipient_name, " \xB7 ", address_r6.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", address_r6.address_line, ", ");
    \u0275\u0275advance();
    \u0275\u0275conditional(address_r6.district ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", address_r6.province, " ");
  }
}
function AdminCustomerDetail_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div")(2, "h1");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 6);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 7)(8, "span", 8);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_10_Template, 2, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_11_Template, 2, 0, "div", 9);
    \u0275\u0275elementStart(12, "div", 10)(13, "div", 11)(14, "section", 12)(15, "h2");
    \u0275\u0275text(16, "Recent orders");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_17_Template, 2, 0, "p", 13);
    \u0275\u0275repeaterCreate(18, AdminCustomerDetail_Conditional_6_Conditional_0_For_19_Template, 13, 14, "div", 14, _forTrack0);
    \u0275\u0275conditionalCreate(20, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_20_Template, 2, 2, "p", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 11)(22, "section", 12)(23, "h2");
    \u0275\u0275text(24, "Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "dl", 15)(26, "dt");
    \u0275\u0275text(27, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dd");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "dt");
    \u0275\u0275text(31, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "dd");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "dt");
    \u0275\u0275text(35, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "dd");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "section", 12)(39, "h2");
    \u0275\u0275text(40, "Figures");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "dl", 15)(42, "dt");
    \u0275\u0275text(43, "Orders");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "dd");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "dt");
    \u0275\u0275text(47, "Ordered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "dd");
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "dt");
    \u0275\u0275text(52, "Last order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "dd");
    \u0275\u0275conditionalCreate(54, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_54_Template, 2, 4)(55, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_55_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "p", 13);
    \u0275\u0275text(57, '"Ordered" is the value of orders without cancelled and returned ones.');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "section", 12)(59, "h2");
    \u0275\u0275text(60, "Addresses");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(61, AdminCustomerDetail_Conditional_6_Conditional_0_Conditional_61_Template, 2, 0, "p", 13);
    \u0275\u0275repeaterCreate(62, AdminCustomerDetail_Conditional_6_Conditional_0_For_63_Template, 10, 7, "div", 16, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r4 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Customer since ", \u0275\u0275pipeBind2(6, 16, c_r4.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("state-off", !c_r4.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r4.is_active ? "Active" : "Deactivated", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canChangeStatus() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!c_r4.is_active ? 11 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(c_r4.recent_orders.length === 0 ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(c_r4.recent_orders);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(c_r4.orders_count > c_r4.recent_orders.length ? 20 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(c_r4.email);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r4.phone || "\u2014");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r4.language === "km" ? "Khmer" : "English");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(c_r4.orders_count);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(50, 19, c_r4.total_ordered));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(c_r4.last_order_at ? 54 : 55);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(c_r4.addresses.length === 0 ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(c_r4.addresses);
  }
}
function AdminCustomerDetail_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminCustomerDetail_Conditional_6_Conditional_0_Template, 64, 21);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.customer()) ? 0 : -1, tmp_1_0);
  }
}
var AdminCustomerDetail = class _AdminCustomerDetail {
  route = inject(ActivatedRoute);
  customerService = inject(AdminCustomerService);
  auth = inject(AuthService);
  // Friendly texts for the screen
  statusLabels = ORDER_STATUS_LABELS;
  paymentLabels = PAYMENT_STATUS_LABELS;
  methodLabels = PAYMENT_METHOD_LABELS;
  // What this person may do (the API checks every action again)
  canChangeStatus = computed(() => this.auth.hasPermission("customers.update"), ...ngDevMode ? [{ debugName: "canChangeStatus" }] : []);
  canOpenOrders = computed(() => this.auth.hasPermission("orders.view"), ...ngDevMode ? [{ debugName: "canOpenOrders" }] : []);
  // Signals: the template updates automatically when they change
  customer = signal(null, ...ngDevMode ? [{ debugName: "customer" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  // true while a status change is being sent
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get("id"));
      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }
      this.load(id, true);
    });
  }
  load(id, showLoading) {
    if (showLoading) {
      this.loading.set(true);
    }
    this.notFound.set(false);
    this.errorMessage.set("");
    this.customerService.get(id).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (customer) => this.customer.set(customer),
      error: (err) => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          this.notFound.set(true);
        } else {
          this.errorMessage.set(apiErrorMessage(err));
        }
      }
    });
  }
  // Activate or deactivate the account
  changeStatus(active) {
    const customer = this.customer();
    if (!customer || this.busy()) {
      return;
    }
    import_sweetalert2.default.fire({
      title: active ? `Activate ${customer.name}?` : `Deactivate ${customer.name}?`,
      text: active ? "The customer will be able to sign in again." : "The customer will be signed out everywhere at once, and cannot sign in until you activate the account again. Their orders are not changed. Handle any open orders from the Orders page.",
      icon: active ? "question" : "warning",
      showCancelButton: true,
      confirmButtonColor: active ? void 0 : "#d33",
      confirmButtonText: active ? "Yes, activate" : "Yes, deactivate"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busy.set(true);
      this.customerService.setActive(customer.id, active).pipe(finalize(() => this.busy.set(false))).subscribe({
        next: () => {
          showToast("success", active ? "Account activated" : "Account deactivated");
          this.load(customer.id, false);
        },
        error: (err) => {
          showToast("error", apiErrorMessage(err));
          this.load(customer.id, false);
        }
      });
    });
  }
  static \u0275fac = function AdminCustomerDetail_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCustomerDetail)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCustomerDetail, selectors: [["app-admin-customer-detail"]], decls: 7, vars: 1, consts: [["routerLink", "/admin/customers", 1, "back-link"], [1, "bi", "bi-arrow-left"], [1, "state-text"], [1, "card", "text-center"], [1, "state-text", "error"], [1, "customer-heading"], [1, "meta"], [1, "heading-actions"], [1, "state-badge"], [1, "notice-box"], [1, "layout"], [1, "column"], [1, "card"], [1, "muted-text"], [1, "order-row"], [1, "facts"], [1, "address-row"], ["type", "button", 1, "danger-button", 3, "disabled"], ["type", "button", 1, "action-button", 3, "disabled"], ["type", "button", 1, "danger-button", 3, "click", "disabled"], ["type", "button", 1, "action-button", 3, "click", "disabled"], [1, "order-link", 3, "routerLink"], [1, "order-side"], [1, "default-badge"]], template: function AdminCustomerDetail_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "a", 0);
      \u0275\u0275element(1, "i", 1);
      \u0275\u0275text(2, " All customers");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, AdminCustomerDetail_Conditional_3_Template, 2, 0, "p", 2)(4, AdminCustomerDetail_Conditional_4_Template, 3, 0, "section", 3)(5, AdminCustomerDetail_Conditional_5_Template, 2, 1, "p", 4)(6, AdminCustomerDetail_Conditional_6_Template, 1, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading() ? 3 : ctx.notFound() ? 4 : ctx.errorMessage() ? 5 : 6);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ["\n\n.back-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.customer-heading[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.customer-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.meta[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.25rem 0 0;\n}\n.heading-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.75rem;\n}\n.action-button[_ngcontent-%COMP%], \n.danger-button[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.action-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  color: white;\n}\n.action-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.danger-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #c0392b;\n  color: #c0392b;\n}\n.danger-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #fdecea;\n}\n.action-button[_ngcontent-%COMP%]:disabled, \n.danger-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.notice-box[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  border-radius: 10px;\n  color: #8a5a00;\n  font-size: 0.85rem;\n  margin-bottom: 1.25rem;\n  padding: 0.85rem 1rem;\n}\n.layout[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.column[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.25rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.muted-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.6rem 0 0;\n}\n.facts[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.35rem 1rem;\n  grid-template-columns: auto 1fr;\n  margin: 0;\n}\n.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 700;\n}\n.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.order-row[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.65rem 0;\n}\n.order-row[_ngcontent-%COMP%]    + .order-row[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.order-row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.order-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.order-side[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  gap: 0.25rem;\n}\n.order-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.address-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 0.55rem 0;\n}\n.address-row[_ngcontent-%COMP%]    + .address-row[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.address-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.default-badge[_ngcontent-%COMP%] {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.6rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n}\n.state-badge[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.28rem 0.7rem;\n  text-transform: uppercase;\n}\n.state-badge.state-off[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.64rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.2rem 0.55rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed[_ngcontent-%COMP%], \n.status-processing[_ngcontent-%COMP%], \n.status-ready_to_ship[_ngcontent-%COMP%] {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped[_ngcontent-%COMP%] {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled[_ngcontent-%COMP%], \n.status-returned[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n@media (max-width: 991px) {\n  .layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-customer-detail.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCustomerDetail, [{
    type: Component,
    args: [{ selector: "app-admin-customer-detail", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<a routerLink="/admin/customers" class="back-link"><i class="bi bi-arrow-left"></i> All customers</a>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading the customer...</p>\r
} @else if (notFound()) {\r
  <section class="card text-center">\r
    <h2>Customer not found</h2>\r
  </section>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else {\r
  @if (customer(); as c) {\r
    <div class="customer-heading">\r
      <div>\r
        <h1>{{ c.name }}</h1>\r
        <p class="meta">Customer since {{ c.created_at | date: 'mediumDate' }}</p>\r
      </div>\r
      <div class="heading-actions">\r
        <span class="state-badge" [class.state-off]="!c.is_active">\r
          {{ c.is_active ? 'Active' : 'Deactivated' }}\r
        </span>\r
        @if (canChangeStatus()) {\r
          @if (c.is_active) {\r
            <button type="button" class="danger-button" (click)="changeStatus(false)" [disabled]="busy()">\r
              Deactivate account\r
            </button>\r
          } @else {\r
            <button type="button" class="action-button" (click)="changeStatus(true)" [disabled]="busy()">\r
              Activate account\r
            </button>\r
          }\r
        }\r
      </div>\r
    </div>\r
\r
    @if (!c.is_active) {\r
      <div class="notice-box">\r
        This account is deactivated. The customer is signed out and cannot sign in. Their orders were not changed.\r
      </div>\r
    }\r
\r
    <div class="layout">\r
      <div class="column">\r
        <section class="card">\r
          <h2>Recent orders</h2>\r
\r
          @if (c.recent_orders.length === 0) {\r
            <p class="muted-text">This customer has not placed any orders.</p>\r
          }\r
\r
          @for (order of c.recent_orders; track order.id) {\r
            <div class="order-row">\r
              <div>\r
                @if (canOpenOrders()) {\r
                  <a [routerLink]="['/admin/orders', order.id]" class="order-link">{{ order.order_number }}</a>\r
                } @else {\r
                  <strong>{{ order.order_number }}</strong>\r
                }\r
                <small>\r
                  {{ order.created_at | date: 'medium' }} \xB7 {{ methodLabels[order.payment_method] }} \xB7\r
                  {{ paymentLabels[order.payment_status] }}\r
                </small>\r
              </div>\r
              <div class="order-side">\r
                <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
                <strong>{{ order.total | currency }}</strong>\r
              </div>\r
            </div>\r
          }\r
\r
          @if (c.orders_count > c.recent_orders.length) {\r
            <p class="muted-text">Showing the {{ c.recent_orders.length }} newest of {{ c.orders_count }} orders.</p>\r
          }\r
        </section>\r
      </div>\r
\r
      <div class="column">\r
        <section class="card">\r
          <h2>Profile</h2>\r
          <dl class="facts">\r
            <dt>Email</dt>\r
            <dd>{{ c.email }}</dd>\r
            <dt>Phone</dt>\r
            <dd>{{ c.phone || '\u2014' }}</dd>\r
            <dt>Language</dt>\r
            <dd>{{ c.language === 'km' ? 'Khmer' : 'English' }}</dd>\r
          </dl>\r
        </section>\r
\r
        <section class="card">\r
          <h2>Figures</h2>\r
          <dl class="facts">\r
            <dt>Orders</dt>\r
            <dd>{{ c.orders_count }}</dd>\r
            <dt>Ordered</dt>\r
            <dd>{{ c.total_ordered | currency }}</dd>\r
            <dt>Last order</dt>\r
            <dd>\r
              @if (c.last_order_at) { {{ c.last_order_at | date: 'medium' }} } @else { \u2014 }\r
            </dd>\r
          </dl>\r
          <p class="muted-text">"Ordered" is the value of orders without cancelled and returned ones.</p>\r
        </section>\r
\r
        <section class="card">\r
          <h2>Addresses</h2>\r
\r
          @if (c.addresses.length === 0) {\r
            <p class="muted-text">No saved addresses.</p>\r
          }\r
\r
          @for (address of c.addresses; track address.id) {\r
            <div class="address-row">\r
              <strong>\r
                {{ address.label }}\r
                @if (address.is_default) {\r
                  <em class="default-badge">Default</em>\r
                }\r
              </strong>\r
              <small>{{ address.recipient_name }} \xB7 {{ address.phone }}</small>\r
              <small>\r
                {{ address.address_line }},\r
                @if (address.district) { {{ address.district }}, }{{ address.province }}\r
              </small>\r
            </div>\r
          }\r
        </section>\r
      </div>\r
    </div>\r
  }\r
}`, styles: ["/* src/app/admin/admin-customer-detail/admin-customer-detail.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.customer-heading {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.customer-heading h1 {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.meta {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.25rem 0 0;\n}\n.heading-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.75rem;\n}\n.action-button,\n.danger-button {\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.action-button {\n  background: var(--ink);\n  border: 0;\n  color: white;\n}\n.action-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.danger-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  color: #c0392b;\n}\n.danger-button:hover:not(:disabled) {\n  background: #fdecea;\n}\n.action-button:disabled,\n.danger-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.notice-box {\n  background: #fff6e5;\n  border-radius: 10px;\n  color: #8a5a00;\n  font-size: 0.85rem;\n  margin-bottom: 1.25rem;\n  padding: 0.85rem 1rem;\n}\n.layout {\n  align-items: start;\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.column {\n  display: grid;\n  gap: 1.25rem;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.25rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.muted-text {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.6rem 0 0;\n}\n.facts {\n  display: grid;\n  gap: 0.35rem 1rem;\n  grid-template-columns: auto 1fr;\n  margin: 0;\n}\n.facts dt {\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 700;\n}\n.facts dd {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.order-row {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.65rem 0;\n}\n.order-row + .order-row {\n  border-top: 1px solid var(--line);\n}\n.order-row div {\n  display: flex;\n  flex-direction: column;\n}\n.order-row small {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.order-side {\n  align-items: flex-end;\n  gap: 0.25rem;\n}\n.order-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.address-row {\n  display: flex;\n  flex-direction: column;\n  padding: 0.55rem 0;\n}\n.address-row + .address-row {\n  border-top: 1px solid var(--line);\n}\n.address-row small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.default-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.6rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.28rem 0.7rem;\n  text-transform: uppercase;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.64rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.2rem 0.55rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n@media (max-width: 991px) {\n  .layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-customer-detail.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCustomerDetail, { className: "AdminCustomerDetail", filePath: "src/app/admin/admin-customer-detail/admin-customer-detail.ts", lineNumber: 24 });
})();
export {
  AdminCustomerDetail
};
//# sourceMappingURL=chunk-WRGJXF25.js.map
