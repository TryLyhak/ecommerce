import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControl,
  FormControlName,
  FormGroupDirective,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-PMFIJQHV.js";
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
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  Injectable,
  __toESM,
  environment,
  finalize,
  inject,
  map,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-coupons/admin-coupons.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());

// src/app/models/admin-coupon.model.ts
var COUPON_STATUS_LABELS = {
  active: "Active",
  inactive: "Inactive",
  scheduled: "Scheduled",
  expired: "Expired",
  used_up: "Fully used"
};

// src/app/services/admin-coupon.service.ts
var AdminCouponService = class _AdminCouponService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/coupons (needs promotions.manage)
  list(filters = {}) {
    let params = new HttpParams();
    if (filters.search) {
      params = params.set("search", filters.search);
    }
    if (filters.status) {
      params = params.set("status", filters.status);
    }
    params = params.set("page", filters.page ?? 1);
    return this.http.get(`${this.apiUrl}/admin/coupons`, { params });
  }
  create(input) {
    return this.http.post(`${this.apiUrl}/admin/coupons`, input).pipe(map((response) => response.data));
  }
  update(id, input) {
    return this.http.patch(`${this.apiUrl}/admin/coupons/${id}`, input).pipe(map((response) => response.data));
  }
  // Refused with a 409 when orders have used the coupon
  remove(id) {
    return this.http.delete(`${this.apiUrl}/admin/coupons/${id}`);
  }
  static \u0275fac = function AdminCouponService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCouponService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminCouponService, factory: _AdminCouponService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCouponService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-coupons/admin-coupons.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminCoupons_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openForm());
    });
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275text(2, " New coupon ");
    \u0275\u0275elementEnd();
  }
}
function AdminCoupons_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formError());
  }
}
function AdminCoupons_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 19);
    \u0275\u0275text(1, "The code of an existing coupon cannot be changed.");
    \u0275\u0275elementEnd();
  }
}
function AdminCoupons_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("code"));
  }
}
function AdminCoupons_Conditional_6_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("value"));
  }
}
function AdminCoupons_Conditional_6_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("min_subtotal"));
  }
}
function AdminCoupons_Conditional_6_Conditional_29_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("max_discount"));
  }
}
function AdminCoupons_Conditional_6_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 17)(1, "span");
    \u0275\u0275text(2, "Maximum discount ($, optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 37);
    \u0275\u0275conditionalCreate(4, AdminCoupons_Conditional_6_Conditional_29_Conditional_4_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.errorFor("max_discount") ? 4 : -1);
  }
}
function AdminCoupons_Conditional_6_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("usage_limit"));
  }
}
function AdminCoupons_Conditional_6_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("per_customer_limit"));
  }
}
function AdminCoupons_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 14);
    \u0275\u0275listener("ngSubmit", function AdminCoupons_Conditional_6_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminCoupons_Conditional_6_Conditional_3_Template, 2, 1, "p", 15);
    \u0275\u0275elementStart(4, "div", 16)(5, "label", 17)(6, "span");
    \u0275\u0275text(7, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 18);
    \u0275\u0275conditionalCreate(9, AdminCoupons_Conditional_6_Conditional_9_Template, 2, 0, "small", 19);
    \u0275\u0275conditionalCreate(10, AdminCoupons_Conditional_6_Conditional_10_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 17)(12, "span");
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "select", 21)(15, "option", 22);
    \u0275\u0275text(16, "Percent (%)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 23);
    \u0275\u0275text(18, "Fixed amount ($)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "label", 17)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 24);
    \u0275\u0275conditionalCreate(23, AdminCoupons_Conditional_6_Conditional_23_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "label", 17)(25, "span");
    \u0275\u0275text(26, "Minimum purchase ($, optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 25);
    \u0275\u0275conditionalCreate(28, AdminCoupons_Conditional_6_Conditional_28_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, AdminCoupons_Conditional_6_Conditional_29_Template, 5, 1, "label", 17);
    \u0275\u0275elementStart(30, "label", 17)(31, "span");
    \u0275\u0275text(32, "Starts (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "label", 17)(35, "span");
    \u0275\u0275text(36, "Ends (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "label", 17)(39, "span");
    \u0275\u0275text(40, "Total uses (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "input", 28);
    \u0275\u0275conditionalCreate(42, AdminCoupons_Conditional_6_Conditional_42_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "label", 17)(44, "span");
    \u0275\u0275text(45, "Uses per customer (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(46, "input", 29);
    \u0275\u0275conditionalCreate(47, AdminCoupons_Conditional_6_Conditional_47_Template, 2, 1, "small", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "label", 30)(49, "span");
    \u0275\u0275text(50, "Description (optional, shown to the customer when the code is applied)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(51, "input", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "label", 32);
    \u0275\u0275element(53, "input", 33);
    \u0275\u0275elementStart(54, "span");
    \u0275\u0275text(55, "Active (customers can use it)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 34)(57, "button", 35);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "button", 36);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_6_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelForm());
    });
    \u0275\u0275text(60, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.editing() ? "Edit " + ctx_r1.editing().code : "New coupon");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.formError() ? 3 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.editing() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorFor("code") ? 10 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("Value (", ctx_r1.form.controls.type.value === "percent" ? "%" : "$", ")");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.errorFor("value") ? 23 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.errorFor("min_subtotal") ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.controls.type.value === "percent" ? 29 : -1);
    \u0275\u0275advance(13);
    \u0275\u0275conditional(ctx_r1.errorFor("usage_limit") ? 42 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.errorFor("per_customer_limit") ? 47 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving..." : "Save coupon", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.saving());
  }
}
function AdminCoupons_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1, "Loading coupons...");
    \u0275\u0275elementEnd();
  }
}
function AdminCoupons_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function AdminCoupons_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1, "No coupons found.");
    \u0275\u0275elementEnd();
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(coupon_r5.description);
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("up to ", \u0275\u0275pipeBind1(2, 1, coupon_r5.max_discount));
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275conditionalCreate(1, AdminCoupons_Conditional_19_For_20_Conditional_6_Conditional_1_Template, 3, 3, "small");
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", coupon_r5.value, "% ");
    \u0275\u0275advance();
    \u0275\u0275conditional(coupon_r5.max_discount !== null ? 1 : -1);
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, coupon_r5.value), " ");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Min. ", \u0275\u0275pipeBind1(2, 1, coupon_r5.min_subtotal));
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1, "No minimum");
    \u0275\u0275elementEnd();
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", coupon_r5.per_customer_limit, " per customer");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" From ", \u0275\u0275pipeBind2(1, 1, coupon_r5.starts_at, "mediumDate"), " ");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Starts now ");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" Until ", \u0275\u0275pipeBind2(1, 1, coupon_r5.expires_at, "mediumDate"), " ");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No end date ");
  }
}
function AdminCoupons_Conditional_19_For_20_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coupon_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("of ", coupon_r5.usage_limit);
  }
}
function AdminCoupons_Conditional_19_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminCoupons_Conditional_19_For_20_Conditional_4_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275conditionalCreate(6, AdminCoupons_Conditional_19_For_20_Conditional_6_Template, 2, 2)(7, AdminCoupons_Conditional_19_For_20_Conditional_7_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275conditionalCreate(9, AdminCoupons_Conditional_19_For_20_Conditional_9_Template, 3, 3, "small")(10, AdminCoupons_Conditional_19_For_20_Conditional_10_Template, 2, 0, "small");
    \u0275\u0275conditionalCreate(11, AdminCoupons_Conditional_19_For_20_Conditional_11_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "small");
    \u0275\u0275conditionalCreate(14, AdminCoupons_Conditional_19_For_20_Conditional_14_Template, 2, 4)(15, AdminCoupons_Conditional_19_For_20_Conditional_15_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "small");
    \u0275\u0275conditionalCreate(17, AdminCoupons_Conditional_19_For_20_Conditional_17_Template, 2, 4)(18, AdminCoupons_Conditional_19_For_20_Conditional_18_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 40);
    \u0275\u0275text(20);
    \u0275\u0275conditionalCreate(21, AdminCoupons_Conditional_19_For_20_Conditional_21_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td")(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 41)(26, "button", 43);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_19_For_20_Template_button_click_26_listener() {
      const coupon_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openForm(coupon_r5));
    });
    \u0275\u0275text(27, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 43);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_19_For_20_Template_button_click_28_listener() {
      const coupon_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleActive(coupon_r5));
    });
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 44);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_19_For_20_Template_button_click_30_listener() {
      const coupon_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteCoupon(coupon_r5));
    });
    \u0275\u0275text(31, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const coupon_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(coupon_r5.code);
    \u0275\u0275advance();
    \u0275\u0275conditional(coupon_r5.description ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(coupon_r5.type === "percent" ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(coupon_r5.min_subtotal !== null ? 9 : 10);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(coupon_r5.per_customer_limit !== null ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(coupon_r5.starts_at ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(coupon_r5.expires_at ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", coupon_r5.used_count, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(coupon_r5.usage_limit !== null ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", coupon_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabels[coupon_r5.status]);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", coupon_r5.is_active ? "Deactivate" : "Activate", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function AdminCoupons_Conditional_19_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 42)(1, "button", 45);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_19_Conditional_21_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.page() - 1));
    });
    \u0275\u0275text(2, "Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function AdminCoupons_Conditional_19_Conditional_21_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.page() + 1));
    });
    \u0275\u0275text(6, "Next");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.page() === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r1.page(), " of ", ctx_r1.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.page() === ctx_r1.lastPage());
  }
}
function AdminCoupons_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "table", 39)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Rules");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Dates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 40);
    \u0275\u0275text(13, "Uses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 41);
    \u0275\u0275text(17, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, AdminCoupons_Conditional_19_For_20_Template, 32, 17, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(21, AdminCoupons_Conditional_19_Conditional_21_Template, 7, 4, "nav", 42);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.coupons());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.lastPage() > 1 ? 21 : -1);
  }
}
var AdminCoupons = class _AdminCoupons {
  fb = inject(FormBuilder);
  couponService = inject(AdminCouponService);
  statusLabels = COUPON_STATUS_LABELS;
  // Signals: the template updates automatically when they change
  coupons = signal([], ...ngDevMode ? [{ debugName: "coupons" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  // a switch or delete is being sent
  // Filters and pages
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  statusFilter = signal("", ...ngDevMode ? [{ debugName: "statusFilter" }] : []);
  page = signal(1, ...ngDevMode ? [{ debugName: "page" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  searchTimer;
  // The create / edit form
  formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : []);
  editing = signal(null, ...ngDevMode ? [{ debugName: "editing" }] : []);
  // null = creating a new coupon
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  form = this.fb.group({
    code: this.fb.nonNullable.control("", [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(40),
      Validators.pattern(/^[A-Za-z0-9_-]+$/)
    ]),
    description: this.fb.nonNullable.control("", [Validators.maxLength(255)]),
    type: this.fb.nonNullable.control("percent"),
    value: new FormControl(null, [
      Validators.required,
      Validators.min(0.01)
    ]),
    min_subtotal: new FormControl(null, [Validators.min(0)]),
    max_discount: new FormControl(null, [Validators.min(0.01)]),
    starts_at: this.fb.nonNullable.control(""),
    // datetime-local text, e.g. 2026-12-07T09:00
    expires_at: this.fb.nonNullable.control(""),
    usage_limit: new FormControl(null, [Validators.min(1)]),
    per_customer_limit: new FormControl(null, [
      Validators.min(1)
    ]),
    is_active: this.fb.nonNullable.control(true)
  });
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.errorMessage.set("");
    this.couponService.list({
      search: this.search(),
      status: this.statusFilter(),
      page: this.page()
    }).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.coupons.set(response.data);
        this.lastPage.set(response.meta.last_page);
        this.total.set(response.meta.total);
      },
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  // ---- Filters ----
  // Search while typing, but wait until the typing pauses
  onSearchInput(event) {
    this.search.set(event.target.value.trim());
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.page.set(1);
      this.load();
    }, 350);
  }
  onStatusChange(event) {
    this.statusFilter.set(event.target.value);
    this.page.set(1);
    this.load();
  }
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.page.set(page);
    this.load();
  }
  // ---- The form ----
  openForm(coupon) {
    this.editing.set(coupon ?? null);
    this.form.reset({
      code: coupon?.code ?? "",
      description: coupon?.description ?? "",
      type: coupon?.type ?? "percent",
      value: coupon?.value ?? null,
      min_subtotal: coupon?.min_subtotal ?? null,
      max_discount: coupon?.max_discount ?? null,
      starts_at: this.toLocalInput(coupon?.starts_at ?? null),
      expires_at: this.toLocalInput(coupon?.expires_at ?? null),
      usage_limit: coupon?.usage_limit ?? null,
      per_customer_limit: coupon?.per_customer_limit ?? null,
      is_active: coupon?.is_active ?? true
    });
    if (coupon) {
      this.form.controls.code.disable();
    } else {
      this.form.controls.code.enable();
    }
    this.submitted.set(false);
    this.formError.set("");
    this.formOpen.set(true);
  }
  cancelForm() {
    this.formOpen.set(false);
  }
  save() {
    this.submitted.set(true);
    this.formError.set("");
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    if (raw.type === "percent" && (raw.value ?? 0) > 100) {
      this.formError.set("A percent discount cannot be more than 100.");
      return;
    }
    const startsAt = this.toIso(raw.starts_at);
    const expiresAt = this.toIso(raw.expires_at);
    if (startsAt && expiresAt && new Date(expiresAt) <= new Date(startsAt)) {
      this.formError.set("The end date must be after the start date.");
      return;
    }
    const input = {
      description: raw.description.trim() || null,
      type: raw.type,
      value: raw.value,
      min_subtotal: raw.min_subtotal,
      // A cap only exists for percent discounts
      max_discount: raw.type === "percent" ? raw.max_discount : null,
      starts_at: startsAt,
      expires_at: expiresAt,
      usage_limit: raw.usage_limit,
      per_customer_limit: raw.per_customer_limit,
      is_active: raw.is_active
    };
    const editing = this.editing();
    if (!editing) {
      input.code = raw.code.trim().toUpperCase();
    }
    const request = editing ? this.couponService.update(editing.id, input) : this.couponService.create(input);
    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast("success", editing ? "Coupon updated" : "Coupon created");
        this.formOpen.set(false);
        this.load();
      },
      error: (err) => this.handleSaveError(err)
    });
  }
  handleSaveError(err) {
    if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
      const messages = Object.values(err.error.errors).flat();
      this.formError.set(messages.join(" "));
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }
  // The message under a field (our own checks)
  errorFor(name) {
    const control = this.form.get(name);
    const shown = !!control && (control.touched || this.submitted());
    if (!control || !shown || !control.errors) {
      return "";
    }
    const errors = control.errors;
    if (errors["required"])
      return "This field is required.";
    if (errors["minlength"])
      return "The code needs at least 3 characters.";
    if (errors["maxlength"])
      return "This text is too long.";
    if (errors["pattern"])
      return "Use only letters, numbers, dashes and underscores.";
    if (errors["min"])
      return "The value is too low.";
    return "Please check this value.";
  }
  // ---- Switch and delete ----
  toggleActive(coupon) {
    if (this.busy()) {
      return;
    }
    const input = {
      description: coupon.description,
      type: coupon.type,
      value: coupon.value,
      min_subtotal: coupon.min_subtotal,
      max_discount: coupon.max_discount,
      starts_at: coupon.starts_at,
      expires_at: coupon.expires_at,
      usage_limit: coupon.usage_limit,
      per_customer_limit: coupon.per_customer_limit,
      is_active: !coupon.is_active
    };
    this.busy.set(true);
    this.couponService.update(coupon.id, input).pipe(finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        showToast("success", coupon.is_active ? "Coupon deactivated" : "Coupon activated");
        this.load();
      },
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  deleteCoupon(coupon) {
    if (this.busy()) {
      return;
    }
    import_sweetalert2.default.fire({
      title: `Delete "${coupon.code}"?`,
      text: "This cannot be undone. A coupon that orders have used cannot be deleted: deactivate it instead.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busy.set(true);
      this.couponService.remove(coupon.id).pipe(finalize(() => this.busy.set(false))).subscribe({
        next: () => {
          showToast("success", "Coupon deleted");
          this.load();
        },
        // For example the 409: "This coupon was used by orders..."
        error: (err) => showToast("error", apiErrorMessage(err))
      });
    });
  }
  // ---- Date helpers ----
  // "2026-12-07T09:00" typed in the browser's time zone -> a full ISO time (or null if empty)
  toIso(value) {
    return value ? new Date(value).toISOString() : null;
  }
  // An ISO time from the server -> the text a datetime-local input needs, in local time
  toLocalInput(iso) {
    if (!iso) {
      return "";
    }
    const date = new Date(iso);
    const pad = (number) => String(number).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  static \u0275fac = function AdminCoupons_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCoupons)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCoupons, selectors: [["app-admin-coupons"]], decls: 20, vars: 6, consts: [[1, "page-heading"], [1, "count-text"], ["type", "button", 1, "primary-button", "push-right"], [1, "coupon-form", 3, "formGroup"], [1, "filters"], ["type", "search", "placeholder", "Search by code or description", 3, "input", "value"], ["aria-label", "Filter by status", 3, "change", "value"], ["value", ""], ["value", "active"], ["value", "inactive"], [1, "state-text"], [1, "state-text", "error"], ["type", "button", 1, "primary-button", "push-right", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "coupon-form", 3, "ngSubmit", "formGroup"], [1, "form-error"], [1, "grid"], [1, "field"], ["type", "text", "formControlName", "code", "placeholder", "For example WELCOME10", "maxlength", "40"], [1, "muted"], [1, "field-error"], ["formControlName", "type"], ["value", "percent"], ["value", "fixed"], ["type", "number", "formControlName", "value", "min", "0", "step", "0.01"], ["type", "number", "formControlName", "min_subtotal", "min", "0", "step", "0.01"], ["type", "datetime-local", "formControlName", "starts_at"], ["type", "datetime-local", "formControlName", "expires_at"], ["type", "number", "formControlName", "usage_limit", "min", "1", "step", "1"], ["type", "number", "formControlName", "per_customer_limit", "min", "1", "step", "1"], [1, "field", "wide"], ["type", "text", "formControlName", "description", "maxlength", "255"], [1, "check-field"], ["type", "checkbox", "formControlName", "is_active"], [1, "form-actions"], ["type", "submit", 1, "primary-button", 3, "disabled"], ["type", "button", 1, "secondary-button", 3, "click", "disabled"], ["type", "number", "formControlName", "max_discount", "min", "0", "step", "0.01"], [1, "table-wrap"], [1, "coupons-table"], [1, "num"], [1, "actions-col"], [1, "pagination-bar"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 1, "link-button", "danger", 3, "click", "disabled"], ["type", "button", 3, "click", "disabled"]], template: function AdminCoupons_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h1");
      \u0275\u0275text(2, "Coupons");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 1);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, AdminCoupons_Conditional_5_Template, 3, 0, "button", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, AdminCoupons_Conditional_6_Template, 61, 14, "form", 3);
      \u0275\u0275elementStart(7, "div", 4)(8, "input", 5);
      \u0275\u0275listener("input", function AdminCoupons_Template_input_input_8_listener($event) {
        return ctx.onSearchInput($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "select", 6);
      \u0275\u0275listener("change", function AdminCoupons_Template_select_change_9_listener($event) {
        return ctx.onStatusChange($event);
      });
      \u0275\u0275elementStart(10, "option", 7);
      \u0275\u0275text(11, "All coupons");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "option", 8);
      \u0275\u0275text(13, "Switched on");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "option", 9);
      \u0275\u0275text(15, "Switched off");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(16, AdminCoupons_Conditional_16_Template, 2, 0, "p", 10)(17, AdminCoupons_Conditional_17_Template, 2, 1, "p", 11)(18, AdminCoupons_Conditional_18_Template, 2, 0, "p", 10)(19, AdminCoupons_Conditional_19_Template, 22, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " coupon(s)");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.formOpen() ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.formOpen() ? 6 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance();
      \u0275\u0275property("value", ctx.statusFilter());
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.loading() ? 16 : ctx.errorMessage() ? 17 : ctx.coupons().length === 0 ? 18 : 19);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, MinValidator, FormGroupDirective, FormControlName, CurrencyPipe, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.push-right[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.primary-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\n.secondary-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.coupon-form[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.3rem;\n}\n.coupon-form[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin: 0 0 0.8rem;\n}\n.form-error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 0.9rem;\n  padding: 0.6rem 0.8rem;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.9rem;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  margin-bottom: 1rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.field.wide[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled {\n  background: #f3f4f6;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.76rem;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.check-field[_ngcontent-%COMP%] {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.7rem;\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.7rem;\n  margin-bottom: 1rem;\n}\n.filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  font-size: 0.88rem;\n  padding: 0.55rem 0.8rem;\n}\n.filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  max-width: 340px;\n  min-width: 200px;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.coupons-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.coupons-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.coupons-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.coupons-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-badge.status-active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-badge.status-scheduled[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: #1e40af;\n}\n.status-badge.status-expired[_ngcontent-%COMP%], \n.status-badge.status-used_up[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.2rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.45rem 0.9rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n/*# sourceMappingURL=admin-coupons.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCoupons, [{
    type: Component,
    args: [{ selector: "app-admin-coupons", imports: [ReactiveFormsModule, CurrencyPipe, DatePipe], template: `<div class="page-heading">\r
  <h1>Coupons</h1>\r
  <span class="count-text">{{ total() }} coupon(s)</span>\r
  @if (!formOpen()) {\r
    <button type="button" class="primary-button push-right" (click)="openForm()">\r
      <i class="bi bi-plus-lg"></i> New coupon\r
    </button>\r
  }\r
</div>\r
\r
<!-- The create / edit form -->\r
@if (formOpen()) {\r
  <form class="coupon-form" [formGroup]="form" (ngSubmit)="save()">\r
    <h2>{{ editing() ? 'Edit ' + editing()!.code : 'New coupon' }}</h2>\r
\r
    @if (formError()) {\r
      <p class="form-error">{{ formError() }}</p>\r
    }\r
\r
    <div class="grid">\r
      <label class="field">\r
        <span>Code</span>\r
        <input type="text" formControlName="code" placeholder="For example WELCOME10" maxlength="40" />\r
        @if (editing()) {\r
          <small class="muted">The code of an existing coupon cannot be changed.</small>\r
        }\r
        @if (errorFor('code')) {\r
          <small class="field-error">{{ errorFor('code') }}</small>\r
        }\r
      </label>\r
\r
      <label class="field">\r
        <span>Type</span>\r
        <select formControlName="type">\r
          <option value="percent">Percent (%)</option>\r
          <option value="fixed">Fixed amount ($)</option>\r
        </select>\r
      </label>\r
\r
      <label class="field">\r
        <span>Value ({{ form.controls.type.value === 'percent' ? '%' : '$' }})</span>\r
        <input type="number" formControlName="value" min="0" step="0.01" />\r
        @if (errorFor('value')) {\r
          <small class="field-error">{{ errorFor('value') }}</small>\r
        }\r
      </label>\r
\r
      <label class="field">\r
        <span>Minimum purchase ($, optional)</span>\r
        <input type="number" formControlName="min_subtotal" min="0" step="0.01" />\r
        @if (errorFor('min_subtotal')) {\r
          <small class="field-error">{{ errorFor('min_subtotal') }}</small>\r
        }\r
      </label>\r
\r
      @if (form.controls.type.value === 'percent') {\r
        <label class="field">\r
          <span>Maximum discount ($, optional)</span>\r
          <input type="number" formControlName="max_discount" min="0" step="0.01" />\r
          @if (errorFor('max_discount')) {\r
            <small class="field-error">{{ errorFor('max_discount') }}</small>\r
          }\r
        </label>\r
      }\r
\r
      <label class="field">\r
        <span>Starts (optional)</span>\r
        <input type="datetime-local" formControlName="starts_at" />\r
      </label>\r
\r
      <label class="field">\r
        <span>Ends (optional)</span>\r
        <input type="datetime-local" formControlName="expires_at" />\r
      </label>\r
\r
      <label class="field">\r
        <span>Total uses (optional)</span>\r
        <input type="number" formControlName="usage_limit" min="1" step="1" />\r
        @if (errorFor('usage_limit')) {\r
          <small class="field-error">{{ errorFor('usage_limit') }}</small>\r
        }\r
      </label>\r
\r
      <label class="field">\r
        <span>Uses per customer (optional)</span>\r
        <input type="number" formControlName="per_customer_limit" min="1" step="1" />\r
        @if (errorFor('per_customer_limit')) {\r
          <small class="field-error">{{ errorFor('per_customer_limit') }}</small>\r
        }\r
      </label>\r
    </div>\r
\r
    <label class="field wide">\r
      <span>Description (optional, shown to the customer when the code is applied)</span>\r
      <input type="text" formControlName="description" maxlength="255" />\r
    </label>\r
\r
    <label class="check-field">\r
      <input type="checkbox" formControlName="is_active" />\r
      <span>Active (customers can use it)</span>\r
    </label>\r
\r
    <div class="form-actions">\r
      <button type="submit" class="primary-button" [disabled]="saving()">\r
        {{ saving() ? 'Saving...' : 'Save coupon' }}\r
      </button>\r
      <button type="button" class="secondary-button" (click)="cancelForm()" [disabled]="saving()">Cancel</button>\r
    </div>\r
  </form>\r
}\r
\r
<!-- Filters -->\r
<div class="filters">\r
  <input\r
    type="search"\r
    placeholder="Search by code or description"\r
    [value]="search()"\r
    (input)="onSearchInput($event)"\r
  />\r
  <select [value]="statusFilter()" (change)="onStatusChange($event)" aria-label="Filter by status">\r
    <option value="">All coupons</option>\r
    <option value="active">Switched on</option>\r
    <option value="inactive">Switched off</option>\r
  </select>\r
</div>\r
\r
<!-- The list -->\r
@if (loading()) {\r
  <p class="state-text">Loading coupons...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (coupons().length === 0) {\r
  <p class="state-text">No coupons found.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="coupons-table">\r
      <thead>\r
        <tr>\r
          <th>Code</th>\r
          <th>Discount</th>\r
          <th>Rules</th>\r
          <th>Dates</th>\r
          <th class="num">Uses</th>\r
          <th>Status</th>\r
          <th class="actions-col">Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (coupon of coupons(); track coupon.id) {\r
          <tr>\r
            <td>\r
              <strong>{{ coupon.code }}</strong>\r
              @if (coupon.description) {\r
                <small>{{ coupon.description }}</small>\r
              }\r
            </td>\r
            <td>\r
              @if (coupon.type === 'percent') {\r
                {{ coupon.value }}%\r
                @if (coupon.max_discount !== null) {\r
                  <small>up to {{ coupon.max_discount | currency }}</small>\r
                }\r
              } @else {\r
                {{ coupon.value | currency }}\r
              }\r
            </td>\r
            <td>\r
              @if (coupon.min_subtotal !== null) {\r
                <small>Min. {{ coupon.min_subtotal | currency }}</small>\r
              } @else {\r
                <small>No minimum</small>\r
              }\r
              @if (coupon.per_customer_limit !== null) {\r
                <small>{{ coupon.per_customer_limit }} per customer</small>\r
              }\r
            </td>\r
            <td>\r
              <small>\r
                @if (coupon.starts_at) { From {{ coupon.starts_at | date: 'mediumDate' }} } @else { Starts now }\r
              </small>\r
              <small>\r
                @if (coupon.expires_at) { Until {{ coupon.expires_at | date: 'mediumDate' }} } @else { No end date }\r
              </small>\r
            </td>\r
            <td class="num">\r
              {{ coupon.used_count }}\r
              @if (coupon.usage_limit !== null) {\r
                <small>of {{ coupon.usage_limit }}</small>\r
              }\r
            </td>\r
            <td>\r
              <span class="status-badge status-{{ coupon.status }}">{{ statusLabels[coupon.status] }}</span>\r
            </td>\r
            <td class="actions-col">\r
              <button type="button" class="link-button" (click)="openForm(coupon)" [disabled]="busy()">Edit</button>\r
              <button type="button" class="link-button" (click)="toggleActive(coupon)" [disabled]="busy()">\r
                {{ coupon.is_active ? 'Deactivate' : 'Activate' }}\r
              </button>\r
              <button type="button" class="link-button danger" (click)="deleteCoupon(coupon)" [disabled]="busy()">\r
                Delete\r
              </button>\r
            </td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
\r
  @if (lastPage() > 1) {\r
    <nav class="pagination-bar">\r
      <button type="button" (click)="goToPage(page() - 1)" [disabled]="page() === 1">Previous</button>\r
      <span>Page {{ page() }} of {{ lastPage() }}</span>\r
      <button type="button" (click)="goToPage(page() + 1)" [disabled]="page() === lastPage()">Next</button>\r
    </nav>\r
  }\r
}`, styles: ["/* src/app/admin/admin-coupons/admin-coupons.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.push-right {\n  margin-left: auto;\n}\n.primary-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\n.secondary-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.coupon-form {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.3rem;\n}\n.coupon-form h2 {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin: 0 0 0.8rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 0.9rem;\n  padding: 0.6rem 0.8rem;\n}\n.grid {\n  display: grid;\n  gap: 0.9rem;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  margin-bottom: 1rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.field.wide {\n  margin-bottom: 1rem;\n}\n.field span {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.field input,\n.field select {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.field input:disabled {\n  background: #f3f4f6;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.76rem;\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.check-field {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.7rem;\n}\n.filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.7rem;\n  margin-bottom: 1rem;\n}\n.filters input,\n.filters select {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  font-size: 0.88rem;\n  padding: 0.55rem 0.8rem;\n}\n.filters input {\n  flex: 1;\n  max-width: 340px;\n  min-width: 200px;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.coupons-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.coupons-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.coupons-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.coupons-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.num {\n  text-align: right;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-badge.status-active {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-badge.status-scheduled {\n  background: #dbeafe;\n  color: #1e40af;\n}\n.status-badge.status-expired,\n.status-badge.status-used_up {\n  background: #fef3c7;\n  color: #92400e;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.2rem;\n}\n.pagination-bar button {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.45rem 0.9rem;\n}\n.pagination-bar span {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n/*# sourceMappingURL=admin-coupons.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCoupons, { className: "AdminCoupons", filePath: "src/app/admin/admin-coupons/admin-coupons.ts", lineNumber: 28 });
})();
export {
  AdminCoupons
};
//# sourceMappingURL=chunk-CYOBQQ4P.js.map
