import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-J7HOPCNU.js";
import {
  require_sweetalert2_all,
  showToast
} from "./chunk-VXO2GUCB.js";
import {
  apiErrorMessage
} from "./chunk-EZWL6APB.js";
import {
  Component,
  DatePipe,
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  Injectable,
  __async,
  __toESM,
  computed,
  environment,
  finalize,
  firstValueFrom,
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
  ɵɵpipeBind2,
  ɵɵproperty,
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
} from "./chunk-YHKFRNDW.js";

// src/app/admin/admin-staff/admin-staff.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());

// src/app/services/admin-staff.service.ts
var AdminStaffService = class _AdminStaffService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/staff (needs staff.manage)
  list(filters = {}) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== void 0 && value !== null && value !== "") {
        params = params.set(key, String(value));
      }
    }
    return this.http.get(`${this.apiUrl}/admin/staff`, { params });
  }
  // POST /admin/staff (needs staff.manage)
  create(input) {
    return this.http.post(`${this.apiUrl}/admin/staff`, input).pipe(map((response) => response.data));
  }
  // PATCH /admin/staff/{id} (needs staff.manage). Only the fields you send are changed.
  update(id, input) {
    return this.http.patch(`${this.apiUrl}/admin/staff/${id}`, input).pipe(map((response) => response.data));
  }
  // POST /admin/staff/{id}/reset-password (needs staff.manage). Signs the person out everywhere.
  resetPassword(id, password) {
    return this.http.post(`${this.apiUrl}/admin/staff/${id}/reset-password`, {
      password
    });
  }
  // GET /admin/roles (needs staff.manage)
  roles() {
    return this.http.get(`${this.apiUrl}/admin/roles`).pipe(map((response) => response.data));
  }
  static \u0275fac = function AdminStaffService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminStaffService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminStaffService, factory: _AdminStaffService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminStaffService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-staff/admin-staff.ts
var _forTrack0 = ($index, $item) => $item.name;
var _forTrack1 = ($index, $item) => $item.id;
function AdminStaff_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formError());
  }
}
function AdminStaff_Conditional_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorFor("name"));
  }
}
function AdminStaff_Conditional_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorFor("email"));
  }
}
function AdminStaff_Conditional_8_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorFor("phone"));
  }
}
function AdminStaff_Conditional_8_Conditional_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorFor("password"));
  }
}
function AdminStaff_Conditional_8_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label")(1, "span");
    \u0275\u0275text(2, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 33);
    \u0275\u0275elementStart(4, "small", 19);
    \u0275\u0275text(5, "At least 10 characters, with letters and numbers.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AdminStaff_Conditional_8_Conditional_21_Conditional_6_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.errorFor("password") ? 6 : -1);
  }
}
function AdminStaff_Conditional_8_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "You cannot change your own roles.");
    \u0275\u0275elementEnd();
  }
}
function AdminStaff_Conditional_8_For_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 34)(1, "input", 35);
    \u0275\u0275listener("change", function AdminStaff_Conditional_8_For_27_Template_input_change_1_listener($event) {
      const role_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleRole(role_r5.name, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const role_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("disabled", ctx_r2.rolesLocked());
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.selectedRoles().includes(role_r5.name))("disabled", ctx_r2.rolesLocked());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(role_r5.display_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(role_r5.description);
  }
}
function AdminStaff_Conditional_8_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.rolesProblem());
  }
}
function AdminStaff_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminStaff_Conditional_8_Conditional_3_Template, 2, 1, "div", 21);
    \u0275\u0275elementStart(4, "form", 22);
    \u0275\u0275listener("ngSubmit", function AdminStaff_Conditional_8_Template_form_ngSubmit_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275elementStart(5, "div", 23)(6, "label")(7, "span");
    \u0275\u0275text(8, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 24);
    \u0275\u0275conditionalCreate(10, AdminStaff_Conditional_8_Conditional_10_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label")(12, "span");
    \u0275\u0275text(13, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 26);
    \u0275\u0275conditionalCreate(15, AdminStaff_Conditional_8_Conditional_15_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "label")(17, "span");
    \u0275\u0275text(18, "Phone (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 27);
    \u0275\u0275conditionalCreate(20, AdminStaff_Conditional_8_Conditional_20_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, AdminStaff_Conditional_8_Conditional_21_Template, 7, 1, "label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "fieldset", 28)(23, "legend");
    \u0275\u0275text(24, "Roles");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, AdminStaff_Conditional_8_Conditional_25_Template, 2, 0, "p", 19);
    \u0275\u0275repeaterCreate(26, AdminStaff_Conditional_8_For_27_Template, 7, 6, "label", 29, _forTrack0);
    \u0275\u0275conditionalCreate(28, AdminStaff_Conditional_8_Conditional_28_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 30)(30, "button", 31);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 32);
    \u0275\u0275listener("click", function AdminStaff_Conditional_8_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeForm());
    });
    \u0275\u0275text(33, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.editing() === null ? "New staff account" : "Edit staff account");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.formError() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.form);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.errorFor("name") ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.errorFor("email") ? 15 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.errorFor("phone") ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.editing() === null ? 21 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.rolesLocked() ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.roles());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.rolesProblem() ? 28 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.saving() ? "Saving..." : ctx_r2.editing() === null ? "Create account" : "Save changes", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.saving());
  }
}
function AdminStaff_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", role_r7.name)("selected", ctx_r2.roleFilter() === role_r7.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r7.display_name);
  }
}
function AdminStaff_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function AdminStaff_Conditional_35_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      const searchBox_r6 = \u0275\u0275reference(14);
      return \u0275\u0275resetView(ctx_r2.clearFilters(searchBox_r6));
    });
    \u0275\u0275text(1, "Clear filters");
    \u0275\u0275elementEnd();
  }
}
function AdminStaff_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "Loading staff...");
    \u0275\u0275elementEnd();
  }
}
function AdminStaff_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorMessage());
  }
}
function AdminStaff_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "No staff accounts match these filters.");
    \u0275\u0275elementEnd();
  }
}
function AdminStaff_Conditional_39_For_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em", 42);
    \u0275\u0275text(1, "You");
    \u0275\u0275elementEnd();
  }
}
function AdminStaff_Conditional_39_For_18_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r10.display_name);
  }
}
function AdminStaff_Conditional_39_For_18_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function AdminStaff_Conditional_39_For_18_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const member_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.resetPassword(member_r11));
    });
    \u0275\u0275text(1, " Reset password ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 46);
    \u0275\u0275listener("click", function AdminStaff_Conditional_39_For_18_Conditional_22_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r12);
      const member_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleActive(member_r11));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("danger", member_r11.is_active);
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r11.is_active ? "Deactivate" : "Activate", " ");
  }
}
function AdminStaff_Conditional_39_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminStaff_Conditional_39_For_18_Conditional_4_Template, 2, 0, "em", 42);
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "div", 43);
    \u0275\u0275repeaterCreate(11, AdminStaff_Conditional_39_For_18_For_12_Template, 2, 1, "span", 44, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "span", 45);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 39)(20, "button", 46);
    \u0275\u0275listener("click", function AdminStaff_Conditional_39_For_18_Template_button_click_20_listener() {
      const member_r11 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEdit(member_r11));
    });
    \u0275\u0275text(21, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, AdminStaff_Conditional_39_For_18_Conditional_22_Template, 4, 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const member_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("off-row", !member_r11.is_active)("busy-row", ctx_r2.busyId() === member_r11.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(member_r11.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(member_r11.is_you ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(member_r11.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(member_r11.phone || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(member_r11.roles);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 14, member_r11.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("state-off", !member_r11.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r11.is_active ? "Active" : "Deactivated", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!member_r11.is_you ? 22 : -1);
  }
}
function AdminStaff_Conditional_39_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 41)(1, "button", 47);
    \u0275\u0275listener("click", function AdminStaff_Conditional_39_Conditional_19_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 47);
    \u0275\u0275listener("click", function AdminStaff_Conditional_39_Conditional_19_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r2.currentPage(), " of ", ctx_r2.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === ctx_r2.lastPage());
  }
}
function AdminStaff_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "table", 38)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Staff member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Roles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Joined");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 39);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, AdminStaff_Conditional_39_For_18_Template, 23, 17, "tr", 40, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(19, AdminStaff_Conditional_39_Conditional_19_Template, 9, 4, "nav", 41);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r2.staff());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.lastPage() > 1 ? 19 : -1);
  }
}
function AdminStaff_For_46_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const permission_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(permission_r14);
  }
}
function AdminStaff_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 20)(1, "summary")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 51);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 43);
    \u0275\u0275repeaterCreate(9, AdminStaff_For_46_For_10_Template, 2, 1, "span", 44, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const role_r15 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(role_r15.display_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", role_r15.users_count, " member(s)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(role_r15.description);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(role_r15.permissions);
  }
}
function isStrongPassword(value) {
  return value.length >= 10 && new RegExp("\\p{L}", "u").test(value) && new RegExp("\\p{N}", "u").test(value);
}
function strongPassword(control) {
  const value = control.value ?? "";
  return value === "" || isStrongPassword(value) ? null : { weak: true };
}
var AdminStaff = class _AdminStaff {
  fb = inject(FormBuilder);
  staffService = inject(AdminStaffService);
  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.group({
    name: this.fb.nonNullable.control("", [
      Validators.required,
      Validators.maxLength(255)
    ]),
    email: this.fb.nonNullable.control("", [
      Validators.required,
      Validators.email,
      Validators.maxLength(255)
    ]),
    phone: this.fb.nonNullable.control("", [Validators.maxLength(20)]),
    password: this.fb.nonNullable.control("")
  });
  // Signals: the template updates automatically when they change
  staff = signal([], ...ngDevMode ? [{ debugName: "staff" }] : []);
  roles = signal([], ...ngDevMode ? [{ debugName: "roles" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  roleFilter = signal("", ...ngDevMode ? [{ debugName: "roleFilter" }] : []);
  activeFilter = signal("", ...ngDevMode ? [{ debugName: "activeFilter" }] : []);
  // '' = all, '1' = active, '0' = deactivated
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  showForm = signal(false, ...ngDevMode ? [{ debugName: "showForm" }] : []);
  editing = signal(null, ...ngDevMode ? [{ debugName: "editing" }] : []);
  // null = a new account
  selectedRoles = signal([], ...ngDevMode ? [{ debugName: "selectedRoles" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  busyId = signal(null, ...ngDevMode ? [{ debugName: "busyId" }] : []);
  // Nobody can change their own roles (the server enforces this too)
  rolesLocked = computed(() => this.editing()?.is_you === true, ...ngDevMode ? [{ debugName: "rolesLocked" }] : []);
  hasFilters = computed(() => !!(this.search() || this.roleFilter() || this.activeFilter()), ...ngDevMode ? [{ debugName: "hasFilters" }] : []);
  // Used to ignore an old answer when the filters change quickly
  requestNumber = 0;
  ngOnInit() {
    this.staffService.roles().subscribe({
      next: (roles) => this.roles.set(roles),
      error: (err) => console.error("Error loading roles:", err)
    });
    this.load(1);
  }
  load(page) {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set("");
    this.staffService.list({
      search: this.search(),
      role: this.roleFilter(),
      is_active: this.activeFilter(),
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
        this.staff.set(response.data);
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
  setRoleFilter(event) {
    this.roleFilter.set(event.target.value);
    this.load(1);
  }
  setActiveFilter(event) {
    this.activeFilter.set(event.target.value);
    this.load(1);
  }
  applySearch(text) {
    this.search.set(text.trim());
    this.load(1);
  }
  clearFilters(searchBox) {
    searchBox.value = "";
    this.search.set("");
    this.roleFilter.set("");
    this.activeFilter.set("");
    this.load(1);
  }
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }
  // ---- The form ----
  openAdd() {
    this.editing.set(null);
    const password = this.form.controls.password;
    password.enable();
    password.setValidators([Validators.required, strongPassword]);
    this.form.reset({ name: "", email: "", phone: "", password: "" });
    this.selectedRoles.set([]);
    this.clearErrors();
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  openEdit(member) {
    this.editing.set(member);
    const password = this.form.controls.password;
    password.clearValidators();
    password.disable();
    this.form.reset({
      name: member.name,
      email: member.email,
      phone: member.phone ?? "",
      password: ""
    });
    this.selectedRoles.set(member.roles.map((role) => role.name));
    this.clearErrors();
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  closeForm() {
    this.showForm.set(false);
    this.editing.set(null);
    this.clearErrors();
  }
  toggleRole(name, event) {
    const checked = event.target.checked;
    this.selectedRoles.update((current) => checked ? [.../* @__PURE__ */ new Set([...current, name])] : current.filter((role) => role !== name));
  }
  save() {
    this.submitted.set(true);
    this.clearErrors();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (!this.rolesLocked() && this.selectedRoles().length === 0) {
      return;
    }
    this.saving.set(true);
    const editing = this.editing();
    const value = this.form.getRawValue();
    const payload = {
      name: value.name.trim(),
      email: value.email.trim(),
      phone: value.phone.trim() || null
    };
    if (!this.rolesLocked()) {
      payload.roles = this.selectedRoles();
    }
    if (editing === null) {
      payload.password = value.password;
    }
    const request = editing === null ? this.staffService.create(payload) : this.staffService.update(editing.id, payload);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast("success", editing === null ? "Staff account created" : "Staff account updated");
        this.closeForm();
        this.load(editing === null ? 1 : this.currentPage());
        this.refreshRoles();
      },
      error: (err) => this.handleSaveError(err)
    });
  }
  // ---- Status and password ----
  toggleActive(member) {
    if (this.busyId() !== null) {
      return;
    }
    const activate = !member.is_active;
    import_sweetalert2.default.fire({
      title: activate ? `Activate ${member.name}?` : `Deactivate ${member.name}?`,
      text: activate ? "They will be able to sign in again." : "They will be signed out everywhere at once, and cannot sign in until you activate the account again.",
      icon: activate ? "question" : "warning",
      showCancelButton: true,
      confirmButtonColor: activate ? void 0 : "#d33",
      confirmButtonText: activate ? "Yes, activate" : "Yes, deactivate"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busyId.set(member.id);
      this.staffService.update(member.id, { is_active: activate }).pipe(finalize(() => this.busyId.set(null))).subscribe({
        next: () => {
          showToast("success", activate ? "Account activated" : "Account deactivated");
          this.load(this.currentPage());
        },
        // For example: "There must always be at least one active Super Administrator."
        error: (err) => import_sweetalert2.default.fire({
          icon: "info",
          title: "Could not change the account",
          text: apiErrorMessage(err)
        })
      });
    });
  }
  resetPassword(member) {
    if (this.busyId() !== null) {
      return;
    }
    import_sweetalert2.default.fire({
      title: `Reset the password of ${member.name}?`,
      text: "They will be signed out everywhere and must sign in with the new password.",
      input: "password",
      inputLabel: "New password (at least 10 characters, with letters and numbers)",
      inputAttributes: { autocapitalize: "off", autocomplete: "new-password" },
      showCancelButton: true,
      confirmButtonText: "Reset password",
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !import_sweetalert2.default.isLoading(),
      // The request runs inside the prompt, so the server's answer is shown there
      preConfirm: (password) => __async(this, null, function* () {
        if (!isStrongPassword(password)) {
          import_sweetalert2.default.showValidationMessage("Use at least 10 characters, with letters and numbers.");
          return false;
        }
        try {
          yield firstValueFrom(this.staffService.resetPassword(member.id, password));
          return true;
        } catch (err) {
          import_sweetalert2.default.showValidationMessage(apiErrorMessage(err));
          return false;
        }
      })
    }).then((result) => {
      if (result.isConfirmed) {
        showToast("success", "Password reset");
      }
    });
  }
  // ---- Helpers ----
  refreshRoles() {
    this.staffService.roles().subscribe({ next: (roles) => this.roles.set(roles) });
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
    if (!control || !(control.touched || this.submitted()) || !control.errors) {
      return "";
    }
    const errors = control.errors;
    if (errors["required"])
      return "This field is required.";
    if (errors["email"])
      return "Please enter a valid email address.";
    if (errors["weak"])
      return "Use at least 10 characters, with letters and numbers.";
    if (errors["maxlength"])
      return "This text is too long.";
    return "Please check this value.";
  }
  // The message to show under the roles (the server's keys can be "roles" or "roles.0")
  rolesProblem() {
    for (const [key, messages] of Object.entries(this.serverErrors())) {
      if (key === "roles" || key.startsWith("roles.")) {
        return messages[0];
      }
    }
    return this.submitted() && !this.rolesLocked() && this.selectedRoles().length === 0 ? "Choose at least one role." : "";
  }
  static \u0275fac = function AdminStaff_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminStaff)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminStaff, selectors: [["app-admin-staff"]], decls: 47, vars: 9, consts: [["searchBox", ""], [1, "page-heading"], [1, "count-text"], ["type", "button", 1, "new-button", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "card"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Name, email or phone", 3, "keyup.enter", "value"], [3, "change"], ["value", "", 3, "selected"], [3, "value", "selected"], ["value", "1", 3, "selected"], ["value", "0", 3, "selected"], ["type", "button", 1, "search-button", 3, "click"], ["type", "button", 1, "clear-button"], [1, "state-text"], [1, "state-text", "error"], [1, "card", "roles-card"], [1, "hint"], [1, "role-details"], ["role", "alert", 1, "error-box"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["type", "text", "formControlName", "name", "autocomplete", "off"], [1, "field-error"], ["type", "email", "formControlName", "email", "autocomplete", "off"], ["type", "text", "formControlName", "phone", "autocomplete", "off"], [1, "roles-box"], [1, "role-option", 3, "disabled"], [1, "form-actions"], ["type", "submit", 1, "save-button", 3, "disabled"], ["type", "button", 1, "ghost-button", 3, "click", "disabled"], ["type", "password", "formControlName", "password", "autocomplete", "new-password"], [1, "role-option"], ["type", "checkbox", 3, "change", "checked", "disabled"], ["type", "button", 1, "clear-button", 3, "click"], [1, "table-wrap"], [1, "staff-table"], [1, "actions-col"], [3, "off-row", "busy-row"], [1, "pagination-bar"], [1, "you-badge"], [1, "chips"], [1, "chip"], [1, "state-badge"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"], [1, "member-count"], [1, "role-description"]], template: function AdminStaff_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Staff");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 3);
      \u0275\u0275listener("click", function AdminStaff_Template_button_click_5_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openAdd());
      });
      \u0275\u0275element(6, "i", 4);
      \u0275\u0275text(7, " New staff account ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(8, AdminStaff_Conditional_8_Template, 34, 12, "section", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "label", 7)(11, "span");
      \u0275\u0275text(12, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "input", 8, 0);
      \u0275\u0275listener("keyup.enter", function AdminStaff_Template_input_keyup_enter_13_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r6 = \u0275\u0275reference(14);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r6.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "label")(16, "span");
      \u0275\u0275text(17, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "select", 9);
      \u0275\u0275listener("change", function AdminStaff_Template_select_change_18_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setRoleFilter($event));
      });
      \u0275\u0275elementStart(19, "option", 10);
      \u0275\u0275text(20, "All roles");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(21, AdminStaff_For_22_Template, 2, 3, "option", 11, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "label")(24, "span");
      \u0275\u0275text(25, "Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "select", 9);
      \u0275\u0275listener("change", function AdminStaff_Template_select_change_26_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setActiveFilter($event));
      });
      \u0275\u0275elementStart(27, "option", 10);
      \u0275\u0275text(28, "All accounts");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "option", 12);
      \u0275\u0275text(30, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "option", 13);
      \u0275\u0275text(32, "Deactivated");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "button", 14);
      \u0275\u0275listener("click", function AdminStaff_Template_button_click_33_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r6 = \u0275\u0275reference(14);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r6.value));
      });
      \u0275\u0275text(34, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(35, AdminStaff_Conditional_35_Template, 2, 0, "button", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(36, AdminStaff_Conditional_36_Template, 2, 0, "p", 16)(37, AdminStaff_Conditional_37_Template, 2, 1, "p", 17)(38, AdminStaff_Conditional_38_Template, 2, 0, "p", 16)(39, AdminStaff_Conditional_39_Template, 20, 1);
      \u0275\u0275elementStart(40, "section", 18)(41, "h2");
      \u0275\u0275text(42, "What each role can do");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p", 19);
      \u0275\u0275text(44, "These roles are fixed for now. Roles are given to staff above.");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(45, AdminStaff_For_46_Template, 11, 3, "details", 20, _forTrack0);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " staff account(s)");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.showForm() ? 8 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.roleFilter() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.roles());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.activeFilter() === "");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.activeFilter() === "1");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.activeFilter() === "0");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.hasFilters() ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 36 : ctx.errorMessage() ? 37 : ctx.staff().length === 0 ? 38 : 39);
      \u0275\u0275advance(9);
      \u0275\u0275repeater(ctx.roles());
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.new-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.new-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  padding: 1.3rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.error-box[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1rem;\n  padding: 0.8rem 1rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.roles-box[_ngcontent-%COMP%] {\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  margin: 1.1rem 0 0;\n  padding: 0.8rem 1rem 1rem;\n}\n.roles-box[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] {\n  color: var(--muted);\n  float: none;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  padding: 0 0.4rem;\n  text-transform: uppercase;\n  width: auto;\n}\n.role-option[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  cursor: pointer;\n  display: flex;\n  gap: 0.6rem;\n  padding: 0.4rem 0;\n}\n.role-option.disabled[_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.role-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  margin-top: 0.25rem;\n}\n.role-option[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.role-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.88rem;\n}\n.role-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.2rem;\n}\n.save-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.save-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.67rem 1.1rem;\n}\n.save-button[_ngcontent-%COMP%]:disabled, \n.ghost-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 220px;\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  overflow-x: auto;\n}\n.staff-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.staff-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.staff-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.staff-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.staff-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.off-row[_ngcontent-%COMP%] {\n  background: #fbfaf7;\n}\n.busy-row[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.you-badge[_ngcontent-%COMP%] {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.6rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n}\n.chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.chip[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.72rem;\n  padding: 0.15rem 0.6rem;\n}\n.state-badge[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.link-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.roles-card[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n}\n.role-details[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  padding: 0.7rem 0;\n}\n.role-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  align-items: center;\n  cursor: pointer;\n  display: flex;\n  gap: 0.75rem;\n  justify-content: space-between;\n}\n.role-details[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.9rem;\n}\n.member-count[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.role-description[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.6rem 0;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-bottom: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n@media (max-width: 767px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-staff.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminStaff, [{
    type: Component,
    args: [{ selector: "app-admin-staff", imports: [ReactiveFormsModule, DatePipe], template: `<div class="page-heading">\r
  <h1>Staff</h1>\r
  <span class="count-text">{{ total() }} staff account(s)</span>\r
  <button type="button" class="new-button" (click)="openAdd()">\r
    <i class="bi bi-plus-lg"></i> New staff account\r
  </button>\r
</div>\r
\r
@if (showForm()) {\r
  <section class="card">\r
    <h2>{{ editing() === null ? 'New staff account' : 'Edit staff account' }}</h2>\r
\r
    @if (formError()) {\r
      <div class="error-box" role="alert">{{ formError() }}</div>\r
    }\r
\r
    <form [formGroup]="form" (ngSubmit)="save()" novalidate>\r
      <div class="form-grid">\r
        <label>\r
          <span>Name</span>\r
          <input type="text" formControlName="name" autocomplete="off" />\r
          @if (errorFor('name')) { <small class="field-error">{{ errorFor('name') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Email</span>\r
          <input type="email" formControlName="email" autocomplete="off" />\r
          @if (errorFor('email')) { <small class="field-error">{{ errorFor('email') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Phone (optional)</span>\r
          <input type="text" formControlName="phone" autocomplete="off" />\r
          @if (errorFor('phone')) { <small class="field-error">{{ errorFor('phone') }}</small> }\r
        </label>\r
\r
        @if (editing() === null) {\r
          <label>\r
            <span>Password</span>\r
            <input type="password" formControlName="password" autocomplete="new-password" />\r
            <small class="hint">At least 10 characters, with letters and numbers.</small>\r
            @if (errorFor('password')) { <small class="field-error">{{ errorFor('password') }}</small> }\r
          </label>\r
        }\r
      </div>\r
\r
      <fieldset class="roles-box">\r
        <legend>Roles</legend>\r
\r
        @if (rolesLocked()) {\r
          <p class="hint">You cannot change your own roles.</p>\r
        }\r
\r
        @for (role of roles(); track role.name) {\r
          <label class="role-option" [class.disabled]="rolesLocked()">\r
            <input\r
              type="checkbox"\r
              [checked]="selectedRoles().includes(role.name)"\r
              [disabled]="rolesLocked()"\r
              (change)="toggleRole(role.name, $event)"\r
            />\r
            <span>\r
              <strong>{{ role.display_name }}</strong>\r
              <small>{{ role.description }}</small>\r
            </span>\r
          </label>\r
        }\r
\r
        @if (rolesProblem()) { <small class="field-error">{{ rolesProblem() }}</small> }\r
      </fieldset>\r
\r
      <div class="form-actions">\r
        <button type="submit" class="save-button" [disabled]="saving()">\r
          {{ saving() ? 'Saving...' : editing() === null ? 'Create account' : 'Save changes' }}\r
        </button>\r
        <button type="button" class="ghost-button" (click)="closeForm()" [disabled]="saving()">Cancel</button>\r
      </div>\r
    </form>\r
  </section>\r
}\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Name, email or phone"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Role</span>\r
    <select (change)="setRoleFilter($event)">\r
      <option value="" [selected]="roleFilter() === ''">All roles</option>\r
      @for (role of roles(); track role.name) {\r
        <option [value]="role.name" [selected]="roleFilter() === role.name">{{ role.display_name }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Account</span>\r
    <select (change)="setActiveFilter($event)">\r
      <option value="" [selected]="activeFilter() === ''">All accounts</option>\r
      <option value="1" [selected]="activeFilter() === '1'">Active</option>\r
      <option value="0" [selected]="activeFilter() === '0'">Deactivated</option>\r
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
  <p class="state-text">Loading staff...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (staff().length === 0) {\r
  <p class="state-text">No staff accounts match these filters.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="staff-table">\r
      <thead>\r
        <tr>\r
          <th>Staff member</th>\r
          <th>Phone</th>\r
          <th>Roles</th>\r
          <th>Joined</th>\r
          <th>Status</th>\r
          <th class="actions-col">Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (member of staff(); track member.id) {\r
          <tr [class.off-row]="!member.is_active" [class.busy-row]="busyId() === member.id">\r
            <td>\r
              <strong>{{ member.name }}</strong>\r
              @if (member.is_you) { <em class="you-badge">You</em> }\r
              <small>{{ member.email }}</small>\r
            </td>\r
            <td>{{ member.phone || '\u2014' }}</td>\r
            <td>\r
              <div class="chips">\r
                @for (role of member.roles; track role.name) {\r
                  <span class="chip">{{ role.display_name }}</span>\r
                }\r
              </div>\r
            </td>\r
            <td>{{ member.created_at | date: 'mediumDate' }}</td>\r
            <td>\r
              <span class="state-badge" [class.state-off]="!member.is_active">\r
                {{ member.is_active ? 'Active' : 'Deactivated' }}\r
              </span>\r
            </td>\r
            <td class="actions-col">\r
              <button type="button" class="link-button" (click)="openEdit(member)" [disabled]="busyId() !== null">Edit</button>\r
              <!-- Nobody can deactivate or reset themselves (the server enforces this too) -->\r
              @if (!member.is_you) {\r
                <button type="button" class="link-button" (click)="resetPassword(member)" [disabled]="busyId() !== null">\r
                  Reset password\r
                </button>\r
                <button\r
                  type="button"\r
                  class="link-button"\r
                  [class.danger]="member.is_active"\r
                  (click)="toggleActive(member)"\r
                  [disabled]="busyId() !== null"\r
                >\r
                  {{ member.is_active ? 'Deactivate' : 'Activate' }}\r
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
      <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
        <i class="bi bi-arrow-left"></i> Previous\r
      </button>\r
      <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
      <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
        Next <i class="bi bi-arrow-right"></i>\r
      </button>\r
    </nav>\r
  }\r
}\r
\r
<section class="card roles-card">\r
  <h2>What each role can do</h2>\r
  <p class="hint">These roles are fixed for now. Roles are given to staff above.</p>\r
\r
  @for (role of roles(); track role.name) {\r
    <details class="role-details">\r
      <summary>\r
        <strong>{{ role.display_name }}</strong>\r
        <span class="member-count">{{ role.users_count }} member(s)</span>\r
      </summary>\r
      <p class="role-description">{{ role.description }}</p>\r
      <div class="chips">\r
        @for (permission of role.permissions; track permission) {\r
          <span class="chip">{{ permission }}</span>\r
        }\r
      </div>\r
    </details>\r
  }\r
</section>`, styles: ["/* src/app/admin/admin-staff/admin-staff.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.new-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.new-button:hover {\n  background: var(--accent);\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.error-box {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1rem;\n  padding: 0.8rem 1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.roles-box {\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  margin: 1.1rem 0 0;\n  padding: 0.8rem 1rem 1rem;\n}\n.roles-box legend {\n  color: var(--muted);\n  float: none;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  padding: 0 0.4rem;\n  text-transform: uppercase;\n  width: auto;\n}\n.role-option {\n  align-items: flex-start;\n  cursor: pointer;\n  display: flex;\n  gap: 0.6rem;\n  padding: 0.4rem 0;\n}\n.role-option.disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.role-option input {\n  accent-color: var(--accent);\n  margin-top: 0.25rem;\n}\n.role-option span {\n  display: flex;\n  flex-direction: column;\n}\n.role-option strong {\n  color: var(--ink);\n  font-size: 0.88rem;\n}\n.role-option small {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.2rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.67rem 1.1rem;\n}\n.save-button:disabled,\n.ghost-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input,\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 220px;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  overflow-x: auto;\n}\n.staff-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.staff-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.staff-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.staff-table tr:last-child td {\n  border-bottom: 0;\n}\n.staff-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.off-row {\n  background: #fbfaf7;\n}\n.busy-row {\n  opacity: 0.5;\n}\n.you-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.6rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n}\n.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.chip {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.72rem;\n  padding: 0.15rem 0.6rem;\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.link-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.roles-card {\n  margin-top: 0.5rem;\n}\n.role-details {\n  border-top: 1px solid var(--line);\n  padding: 0.7rem 0;\n}\n.role-details summary {\n  align-items: center;\n  cursor: pointer;\n  display: flex;\n  gap: 0.75rem;\n  justify-content: space-between;\n}\n.role-details summary strong {\n  color: var(--ink);\n  font-size: 0.9rem;\n}\n.member-count {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.role-description {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.6rem 0;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-bottom: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-staff.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminStaff, { className: "AdminStaff", filePath: "src/app/admin/admin-staff/admin-staff.ts", lineNumber: 38 });
})();
export {
  AdminStaff
};
//# sourceMappingURL=chunk-M5VSGPRZ.js.map
