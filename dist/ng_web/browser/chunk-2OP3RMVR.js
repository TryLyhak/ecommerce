import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControl,
  FormControlName,
  FormGroupDirective,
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
  NgTemplateOutlet
} from "./chunk-QLX642OA.js";
import {
  Component,
  HttpClient,
  HttpErrorResponse,
  Injectable,
  __spreadValues,
  __toESM,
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
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-categories/admin-categories.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());

// src/app/services/admin-category.service.ts
var AdminCategoryService = class _AdminCategoryService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/categories (needs categories.view): top-level categories with their sub-categories
  list() {
    return this.http.get(`${this.apiUrl}/admin/categories`).pipe(map((response) => response.data));
  }
  // POST /admin/categories (needs categories.create)
  create(input) {
    return this.http.post(`${this.apiUrl}/admin/categories`, input).pipe(map((response) => response.data));
  }
  // PATCH /admin/categories/{id} (needs categories.update)
  update(id, input) {
    return this.http.patch(`${this.apiUrl}/admin/categories/${id}`, input).pipe(map((response) => response.data));
  }
  // DELETE /admin/categories/{id} (needs categories.delete).
  // The server refuses with a 409 when the category still has products or sub-categories.
  remove(id) {
    return this.http.delete(`${this.apiUrl}/admin/categories/${id}`);
  }
  static \u0275fac = function AdminCategoryService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCategoryService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminCategoryService, factory: _AdminCategoryService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCategoryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-categories/admin-categories.ts
var _c0 = (a0) => ({ $implicit: a0, isChild: false });
var _c1 = () => [];
var _c2 = (a0) => ({ $implicit: a0, isChild: true });
var _forTrack0 = ($index, $item) => $item.id;
function AdminCategories_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function AdminCategories_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAdd(null));
    });
    \u0275\u0275element(1, "i", 9);
    \u0275\u0275text(2, " New category ");
    \u0275\u0275elementEnd();
  }
}
function AdminCategories_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formError());
  }
}
function AdminCategories_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("name"));
  }
}
function AdminCategories_Conditional_6_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("name_km"));
  }
}
function AdminCategories_Conditional_6_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    \u0275\u0275property("ngValue", option_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r4.name);
  }
}
function AdminCategories_Conditional_6_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 18);
    \u0275\u0275text(1, "This category has sub-categories, so it must stay top-level.");
    \u0275\u0275elementEnd();
  }
}
function AdminCategories_Conditional_6_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("parent_id"));
  }
}
function AdminCategories_Conditional_6_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 18);
    \u0275\u0275text(1, "Changing it breaks old links to this category.");
    \u0275\u0275elementEnd();
  }
}
function AdminCategories_Conditional_6_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("slug"));
  }
}
function AdminCategories_Conditional_6_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Leave empty to put it last. ");
  }
}
function AdminCategories_Conditional_6_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Lower numbers come first. ");
  }
}
function AdminCategories_Conditional_6_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("sort_order"));
  }
}
function AdminCategories_Conditional_6_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorFor("description"));
  }
}
function AdminCategories_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 4)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminCategories_Conditional_6_Conditional_3_Template, 2, 1, "div", 10);
    \u0275\u0275elementStart(4, "form", 11);
    \u0275\u0275listener("ngSubmit", function AdminCategories_Conditional_6_Template_form_ngSubmit_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(5, "div", 12)(6, "label")(7, "span");
    \u0275\u0275text(8, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 13);
    \u0275\u0275conditionalCreate(10, AdminCategories_Conditional_6_Conditional_10_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label")(12, "span");
    \u0275\u0275text(13, "Name in Khmer (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 15);
    \u0275\u0275conditionalCreate(15, AdminCategories_Conditional_6_Conditional_15_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "label")(17, "span");
    \u0275\u0275text(18, "Parent category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "select", 16)(20, "option", 17);
    \u0275\u0275text(21, "None (top-level category)");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(22, AdminCategories_Conditional_6_For_23_Template, 2, 2, "option", 17, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(24, AdminCategories_Conditional_6_Conditional_24_Template, 2, 0, "small", 18);
    \u0275\u0275conditionalCreate(25, AdminCategories_Conditional_6_Conditional_25_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "label")(27, "span");
    \u0275\u0275text(28, "Shop address (slug)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 19);
    \u0275\u0275conditionalCreate(30, AdminCategories_Conditional_6_Conditional_30_Template, 2, 0, "small", 18);
    \u0275\u0275conditionalCreate(31, AdminCategories_Conditional_6_Conditional_31_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "label")(33, "span");
    \u0275\u0275text(34, "Position");
    \u0275\u0275elementEnd();
    \u0275\u0275element(35, "input", 20);
    \u0275\u0275elementStart(36, "small", 18);
    \u0275\u0275conditionalCreate(37, AdminCategories_Conditional_6_Conditional_37_Template, 1, 0)(38, AdminCategories_Conditional_6_Conditional_38_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(39, AdminCategories_Conditional_6_Conditional_39_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "label", 21);
    \u0275\u0275element(41, "input", 22);
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43, "Show in the shop menu");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "label", 23)(45, "span");
    \u0275\u0275text(46, "Description (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "textarea", 24);
    \u0275\u0275conditionalCreate(48, AdminCategories_Conditional_6_Conditional_48_Template, 2, 1, "small", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 25)(50, "button", 26);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "button", 27);
    \u0275\u0275listener("click", function AdminCategories_Conditional_6_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeForm());
    });
    \u0275\u0275text(53, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.editingId() === null ? "New category" : "Edit category");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.formError() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.errorFor("name") ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.errorFor("name_km") ? 15 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.parentOptions());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.editingHasChildren() ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorFor("parent_id") ? 25 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.editingId() !== null ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorFor("slug") ? 31 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.editingId() === null ? 37 : 38);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.errorFor("sort_order") ? 39 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.errorFor("description") ? 48 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving..." : ctx_r1.editingId() === null ? "Create category" : "Save changes", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.saving());
  }
}
function AdminCategories_ng_template_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(category_r5.name_km);
  }
}
function AdminCategories_ng_template_7_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function AdminCategories_ng_template_7_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const category_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAdd(category_r5.id));
    });
    \u0275\u0275text(1, " Add sub-category ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.busyId() !== null);
  }
}
function AdminCategories_ng_template_7_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function AdminCategories_ng_template_7_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const category_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(category_r5));
    });
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 33);
    \u0275\u0275listener("click", function AdminCategories_ng_template_7_Conditional_17_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const category_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setActive(category_r5, !category_r5.is_active));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busyId() !== null);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busyId() !== null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r5.is_active ? "Switch off" : "Switch on", " ");
  }
}
function AdminCategories_ng_template_7_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function AdminCategories_ng_template_7_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const category_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteCategory(category_r5));
    });
    \u0275\u0275text(1, " Delete ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.busyId() !== null);
  }
}
function AdminCategories_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminCategories_ng_template_7_Conditional_4_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "code");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 28);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 28);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "span", 29);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 30);
    \u0275\u0275conditionalCreate(16, AdminCategories_ng_template_7_Conditional_16_Template, 2, 1, "button", 31);
    \u0275\u0275conditionalCreate(17, AdminCategories_ng_template_7_Conditional_17_Template, 4, 3);
    \u0275\u0275conditionalCreate(18, AdminCategories_ng_template_7_Conditional_18_Template, 2, 1, "button", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r5 = ctx.$implicit;
    const isChild_r9 = ctx.isChild;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("busy-row", ctx_r1.busyId() === category_r5.id)("off-row", !category_r5.is_active);
    \u0275\u0275advance();
    \u0275\u0275classProp("child-cell", isChild_r9);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r5.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(category_r5.name_km ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(category_r5.slug);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r5.products_count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r5.sort_order);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("state-off", !category_r5.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r5.is_active ? "Active" : "Switched off", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.canCreate() && !isChild_r9 ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canUpdate() ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canDelete() ? 18 : -1);
  }
}
function AdminCategories_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Loading categories...");
    \u0275\u0275elementEnd();
  }
}
function AdminCategories_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.loadError());
  }
}
function AdminCategories_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "There are no categories yet.");
    \u0275\u0275elementEnd();
  }
}
function AdminCategories_Conditional_12_For_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 36);
  }
  if (rf & 2) {
    const child_r10 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const rowTemplate_r11 = \u0275\u0275reference(8);
    \u0275\u0275property("ngTemplateOutlet", rowTemplate_r11)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c2, child_r10));
  }
}
function AdminCategories_Conditional_12_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 36);
    \u0275\u0275repeaterCreate(1, AdminCategories_Conditional_12_For_18_For_2_Template, 1, 4, "ng-container", 36, _forTrack0);
  }
  if (rf & 2) {
    const category_r12 = ctx.$implicit;
    \u0275\u0275nextContext(2);
    const rowTemplate_r11 = \u0275\u0275reference(8);
    \u0275\u0275property("ngTemplateOutlet", rowTemplate_r11)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, category_r12));
    \u0275\u0275advance();
    \u0275\u0275repeater(category_r12.children ?? \u0275\u0275pureFunction0(4, _c1));
  }
}
function AdminCategories_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Shop address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 28);
    \u0275\u0275text(9, "Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 28);
    \u0275\u0275text(11, "Position");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 30);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, AdminCategories_Conditional_12_For_18_Template, 3, 5, null, null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.categories());
  }
}
function wholeNumber(control) {
  const value = control.value;
  return value === null || value === "" || Number.isInteger(value) ? null : { whole: true };
}
var AdminCategories = class _AdminCategories {
  fb = inject(FormBuilder);
  categoryService = inject(AdminCategoryService);
  auth = inject(AuthService);
  // What this person may do (the API checks every action again)
  canCreate = computed(() => this.auth.hasPermission("categories.create"), ...ngDevMode ? [{ debugName: "canCreate" }] : []);
  canUpdate = computed(() => this.auth.hasPermission("categories.update"), ...ngDevMode ? [{ debugName: "canUpdate" }] : []);
  canDelete = computed(() => this.auth.hasPermission("categories.delete"), ...ngDevMode ? [{ debugName: "canDelete" }] : []);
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
    description: this.fb.nonNullable.control("", [Validators.maxLength(2e3)]),
    parent_id: new FormControl(null),
    sort_order: new FormControl(null, [
      Validators.min(0),
      Validators.max(1e5),
      wholeNumber
    ]),
    is_active: this.fb.nonNullable.control(true)
  });
  // Signals: the template updates automatically when they change
  categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : []);
  // the top-level categories, each with its children
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  showForm = signal(false, ...ngDevMode ? [{ debugName: "showForm" }] : []);
  editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : []);
  // null = a new category
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  busyId = signal(null, ...ngDevMode ? [{ debugName: "busyId" }] : []);
  // the category whose change is being sent
  // The categories that can be chosen as a parent: top-level ones, never the category being edited
  parentOptions = computed(() => this.categories().filter((category) => category.id !== this.editingId()), ...ngDevMode ? [{ debugName: "parentOptions" }] : []);
  // True when the category being edited has sub-categories (so it must stay top-level)
  editingHasChildren = computed(() => {
    const id = this.editingId();
    const category = this.categories().find((item) => item.id === id);
    return !!category && (category.children?.length ?? 0) > 0;
  }, ...ngDevMode ? [{ debugName: "editingHasChildren" }] : []);
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.loadError.set("");
    this.categoryService.list().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => this.loadError.set(apiErrorMessage(err))
    });
  }
  // Open the empty form (with a parent already chosen when adding a sub-category)
  openAdd(parentId) {
    this.editingId.set(null);
    this.form.controls.parent_id.enable();
    this.form.reset({
      name: "",
      name_km: "",
      slug: "",
      description: "",
      parent_id: parentId,
      sort_order: null,
      is_active: true
    });
    this.clearErrors();
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  // Open the form filled with an existing category
  openEdit(category) {
    this.editingId.set(category.id);
    if ((category.children?.length ?? 0) > 0) {
      this.form.controls.parent_id.disable();
    } else {
      this.form.controls.parent_id.enable();
    }
    this.form.reset({
      name: category.name,
      name_km: category.name_km ?? "",
      slug: category.slug,
      description: category.description ?? "",
      parent_id: category.parent_id,
      sort_order: category.sort_order,
      is_active: category.is_active
    });
    this.clearErrors();
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  closeForm() {
    this.showForm.set(false);
    this.editingId.set(null);
    this.clearErrors();
  }
  save() {
    this.submitted.set(true);
    this.clearErrors();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const id = this.editingId();
    const payload = this.buildPayload();
    const request = id === null ? this.categoryService.create(payload) : this.categoryService.update(id, payload);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast("success", id === null ? "Category created" : "Category updated");
        this.closeForm();
        this.load();
      },
      error: (err) => this.handleSaveError(err)
    });
  }
  // What is sent to the API
  buildPayload() {
    const value = this.form.getRawValue();
    const text = (input) => input.trim() || null;
    const slug = value.slug.trim();
    const payload = __spreadValues(__spreadValues({
      name: value.name.trim(),
      name_km: text(value.name_km),
      description: text(value.description),
      is_active: value.is_active
    }, slug ? { slug } : {}), value.sort_order !== null ? { sort_order: value.sort_order } : {});
    if (this.form.controls.parent_id.enabled) {
      payload.parent_id = value.parent_id;
    }
    return payload;
  }
  // Switch a category on or off
  setActive(category, active) {
    if (this.busyId() !== null) {
      return;
    }
    if (active) {
      this.sendActive(category, true);
      return;
    }
    import_sweetalert2.default.fire({
      title: `Switch off ${category.name}?`,
      text: "It will disappear from the shop menu" + ((category.children?.length ?? 0) > 0 ? ", and so will its sub-categories" : "") + ". Its products stay in the shop. To hide a product, change its status instead.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, switch it off"
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendActive(category, false);
      }
    });
  }
  sendActive(category, active) {
    this.busyId.set(category.id);
    this.categoryService.update(category.id, { is_active: active }).pipe(finalize(() => this.busyId.set(null))).subscribe({
      next: () => {
        showToast("success", active ? "Category switched on" : "Category switched off");
        this.load();
      },
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  // Delete for good (the server refuses if the category still has products or sub-categories)
  deleteCategory(category) {
    if (this.busyId() !== null) {
      return;
    }
    import_sweetalert2.default.fire({
      title: "Delete this category?",
      text: `"${category.name}" will be removed for good. This cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Keep it"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busyId.set(category.id);
      this.categoryService.remove(category.id).pipe(finalize(() => this.busyId.set(null))).subscribe({
        next: () => {
          showToast("success", "Category deleted");
          this.load();
        },
        // The server explains why, for example "This category has 2 product(s). Move them..."
        error: (err) => import_sweetalert2.default.fire({
          icon: "info",
          title: "Could not delete",
          text: apiErrorMessage(err)
        })
      });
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
    if (!control || !(control.touched || this.submitted()) || !control.errors) {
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
  static \u0275fac = function AdminCategories_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCategories)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCategories, selectors: [["app-admin-categories"]], decls: 13, vars: 3, consts: [["rowTemplate", ""], [1, "page-heading"], ["type", "button", 1, "new-button"], [1, "intro"], [1, "card"], [1, "state-text"], [1, "state-text", "error"], [1, "table-wrap"], ["type", "button", 1, "new-button", 3, "click"], [1, "bi", "bi-plus-lg"], ["role", "alert", 1, "error-box"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["type", "text", "formControlName", "name"], [1, "field-error"], ["type", "text", "formControlName", "name_km"], ["formControlName", "parent_id"], [3, "ngValue"], [1, "hint"], ["type", "text", "formControlName", "slug", "placeholder", "Made from the name if left empty"], ["type", "number", "min", "0", "step", "1", "formControlName", "sort_order"], [1, "check-row"], ["type", "checkbox", "formControlName", "is_active"], [1, "full-row"], ["rows", "3", "formControlName", "description"], [1, "form-actions"], ["type", "submit", 1, "save-button", 3, "disabled"], ["type", "button", 1, "ghost-button", 3, "click", "disabled"], [1, "num"], [1, "state-badge"], [1, "actions-col"], ["type", "button", 1, "link-button", 3, "disabled"], ["type", "button", 1, "link-button", "danger", 3, "disabled"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 1, "link-button", "danger", 3, "click", "disabled"], [1, "categories-table"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function AdminCategories_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Categories");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, AdminCategories_Conditional_3_Template, 3, 0, "button", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5, " Categories have two levels: a top-level category, and sub-categories inside it. Switching a category off removes it from the shop menu, but its products stay in the shop. To hide a product, change its status.\n");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, AdminCategories_Conditional_6_Template, 54, 16, "section", 4);
      \u0275\u0275template(7, AdminCategories_ng_template_7_Template, 19, 17, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275conditionalCreate(9, AdminCategories_Conditional_9_Template, 2, 0, "p", 5)(10, AdminCategories_Conditional_10_Template, 2, 1, "p", 6)(11, AdminCategories_Conditional_11_Template, 2, 0, "p", 5)(12, AdminCategories_Conditional_12_Template, 19, 0, "div", 7);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.canCreate() ? 3 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.showForm() ? 6 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading() ? 9 : ctx.loadError() ? 10 : ctx.categories().length === 0 ? 11 : 12);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, NgTemplateOutlet], styles: ['\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.new-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.new-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  padding: 1.3rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.error-box[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1rem;\n  padding: 0.8rem 1rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.full-row[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   input[type=number][_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:disabled {\n  background: #f4f1eb;\n  cursor: not-allowed;\n}\n.check-row[_ngcontent-%COMP%] {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  padding-top: 1.4rem;\n}\n.check-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.2rem;\n}\n.save-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.save-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.67rem 1.1rem;\n}\n.save-button[_ngcontent-%COMP%]:disabled, \n.ghost-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.categories-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.categories-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.categories-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.7rem 1rem;\n  vertical-align: middle;\n}\n.categories-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.categories-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.categories-table[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.child-cell[_ngcontent-%COMP%] {\n  padding-left: 2.4rem !important;\n}\n.child-cell[_ngcontent-%COMP%]::before {\n  color: var(--muted);\n  content: "\\21b3  ";\n}\n.busy-row[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.off-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.link-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.state-badge[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n@media (max-width: 767px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-categories.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCategories, [{
    type: Component,
    args: [{ selector: "app-admin-categories", imports: [ReactiveFormsModule, NgTemplateOutlet], template: `<div class="page-heading">\r
  <h1>Categories</h1>\r
  @if (canCreate()) {\r
    <button type="button" class="new-button" (click)="openAdd(null)">\r
      <i class="bi bi-plus-lg"></i> New category\r
    </button>\r
  }\r
</div>\r
<p class="intro">\r
  Categories have two levels: a top-level category, and sub-categories inside it. Switching a category off removes it\r
  from the shop menu, but its products stay in the shop. To hide a product, change its status.\r
</p>\r
\r
@if (showForm()) {\r
  <section class="card">\r
    <h2>{{ editingId() === null ? 'New category' : 'Edit category' }}</h2>\r
\r
    @if (formError()) {\r
      <div class="error-box" role="alert">{{ formError() }}</div>\r
    }\r
\r
    <form [formGroup]="form" (ngSubmit)="save()" novalidate>\r
      <div class="form-grid">\r
        <label>\r
          <span>Name</span>\r
          <input type="text" formControlName="name" />\r
          @if (errorFor('name')) { <small class="field-error">{{ errorFor('name') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Name in Khmer (optional)</span>\r
          <input type="text" formControlName="name_km" />\r
          @if (errorFor('name_km')) { <small class="field-error">{{ errorFor('name_km') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Parent category</span>\r
          <select formControlName="parent_id">\r
            <option [ngValue]="null">None (top-level category)</option>\r
            @for (option of parentOptions(); track option.id) {\r
              <option [ngValue]="option.id">{{ option.name }}</option>\r
            }\r
          </select>\r
          @if (editingHasChildren()) {\r
            <small class="hint">This category has sub-categories, so it must stay top-level.</small>\r
          }\r
          @if (errorFor('parent_id')) { <small class="field-error">{{ errorFor('parent_id') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Shop address (slug)</span>\r
          <input type="text" formControlName="slug" placeholder="Made from the name if left empty" />\r
          @if (editingId() !== null) {\r
            <small class="hint">Changing it breaks old links to this category.</small>\r
          }\r
          @if (errorFor('slug')) { <small class="field-error">{{ errorFor('slug') }}</small> }\r
        </label>\r
\r
        <label>\r
          <span>Position</span>\r
          <input type="number" min="0" step="1" formControlName="sort_order" />\r
          <small class="hint">\r
            @if (editingId() === null) { Leave empty to put it last. } @else { Lower numbers come first. }\r
          </small>\r
          @if (errorFor('sort_order')) { <small class="field-error">{{ errorFor('sort_order') }}</small> }\r
        </label>\r
\r
        <label class="check-row">\r
          <input type="checkbox" formControlName="is_active" />\r
          <span>Show in the shop menu</span>\r
        </label>\r
\r
        <label class="full-row">\r
          <span>Description (optional)</span>\r
          <textarea rows="3" formControlName="description"></textarea>\r
          @if (errorFor('description')) { <small class="field-error">{{ errorFor('description') }}</small> }\r
        </label>\r
      </div>\r
\r
      <div class="form-actions">\r
        <button type="submit" class="save-button" [disabled]="saving()">\r
          {{ saving() ? 'Saving...' : editingId() === null ? 'Create category' : 'Save changes' }}\r
        </button>\r
        <button type="button" class="ghost-button" (click)="closeForm()" [disabled]="saving()">Cancel</button>\r
      </div>\r
    </form>\r
  </section>\r
}\r
\r
<!-- One table row, used for top-level categories and for sub-categories -->\r
<ng-template #rowTemplate let-category let-isChild="isChild">\r
  <tr [class.busy-row]="busyId() === category.id" [class.off-row]="!category.is_active">\r
    <td [class.child-cell]="isChild">\r
      <strong>{{ category.name }}</strong>\r
      @if (category.name_km) { <small>{{ category.name_km }}</small> }\r
    </td>\r
    <td><code>{{ category.slug }}</code></td>\r
    <td class="num">{{ category.products_count }}</td>\r
    <td class="num">{{ category.sort_order }}</td>\r
    <td>\r
      <span class="state-badge" [class.state-off]="!category.is_active">\r
        {{ category.is_active ? 'Active' : 'Switched off' }}\r
      </span>\r
    </td>\r
    <td class="actions-col">\r
      @if (canCreate() && !isChild) {\r
        <button type="button" class="link-button" (click)="openAdd(category.id)" [disabled]="busyId() !== null">\r
          Add sub-category\r
        </button>\r
      }\r
      @if (canUpdate()) {\r
        <button type="button" class="link-button" (click)="openEdit(category)" [disabled]="busyId() !== null">Edit</button>\r
        <button\r
          type="button"\r
          class="link-button"\r
          (click)="setActive(category, !category.is_active)"\r
          [disabled]="busyId() !== null"\r
        >\r
          {{ category.is_active ? 'Switch off' : 'Switch on' }}\r
        </button>\r
      }\r
      @if (canDelete()) {\r
        <button type="button" class="link-button danger" (click)="deleteCategory(category)" [disabled]="busyId() !== null">\r
          Delete\r
        </button>\r
      }\r
    </td>\r
  </tr>\r
</ng-template>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading categories...</p>\r
} @else if (loadError()) {\r
  <p class="state-text error">{{ loadError() }}</p>\r
} @else if (categories().length === 0) {\r
  <p class="state-text">There are no categories yet.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="categories-table">\r
      <thead>\r
        <tr>\r
          <th>Category</th>\r
          <th>Shop address</th>\r
          <th class="num">Products</th>\r
          <th class="num">Position</th>\r
          <th>Status</th>\r
          <th class="actions-col">Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (category of categories(); track category.id) {\r
          <ng-container [ngTemplateOutlet]="rowTemplate" [ngTemplateOutletContext]="{ $implicit: category, isChild: false }" />\r
          @for (child of category.children ?? []; track child.id) {\r
            <ng-container [ngTemplateOutlet]="rowTemplate" [ngTemplateOutletContext]="{ $implicit: child, isChild: true }" />\r
          }\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
}`, styles: ['/* src/app/admin/admin-categories/admin-categories.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.new-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.new-button:hover {\n  background: var(--accent);\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.5rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.error-box {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1rem;\n  padding: 0.8rem 1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.full-row {\n  grid-column: 1 / -1;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input[type=text],\n.form-grid input[type=number],\n.form-grid select,\n.form-grid textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus,\n.form-grid select:focus,\n.form-grid textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.form-grid select:disabled {\n  background: #f4f1eb;\n  cursor: not-allowed;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  padding-top: 1.4rem;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.2rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.67rem 1.1rem;\n}\n.save-button:disabled,\n.ghost-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.categories-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.categories-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.categories-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.7rem 1rem;\n  vertical-align: middle;\n}\n.categories-table tr:last-child td {\n  border-bottom: 0;\n}\n.categories-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.categories-table code {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.child-cell {\n  padding-left: 2.4rem !important;\n}\n.child-cell::before {\n  color: var(--muted);\n  content: "\\21b3  ";\n}\n.busy-row {\n  opacity: 0.5;\n}\n.off-row strong {\n  color: var(--muted);\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.link-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-categories.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCategories, { className: "AdminCategories", filePath: "src/app/admin/admin-categories/admin-categories.ts", lineNumber: 37 });
})();
export {
  AdminCategories
};
//# sourceMappingURL=chunk-2OP3RMVR.js.map
