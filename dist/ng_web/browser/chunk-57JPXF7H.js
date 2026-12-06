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
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-M3QW3S2N.js";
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
import "./chunk-QLX642OA.js";
import {
  Component,
  HttpErrorResponse,
  __spreadProps,
  __spreadValues,
  __toESM,
  finalize,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-product-form/admin-product-form.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminProductForm_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Loading...");
    \u0275\u0275elementEnd();
  }
}
function AdminProductForm_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "h2");
    \u0275\u0275text(2, "Product not found");
    \u0275\u0275elementEnd()();
  }
}
function AdminProductForm_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loadError());
  }
}
function AdminProductForm_Conditional_6_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 34);
    \u0275\u0275text(1, " View in the shop ");
    \u0275\u0275element(2, "i", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c0, p_r3.slug));
  }
}
function AdminProductForm_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminProductForm_Conditional_6_Conditional_3_Conditional_0_Template, 3, 3, "a", 34);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.status === "active" ? 0 : -1);
  }
}
function AdminProductForm_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formError());
  }
}
function AdminProductForm_Conditional_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("name"));
  }
}
function AdminProductForm_Conditional_6_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("name_km"));
  }
}
function AdminProductForm_Conditional_6_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    \u0275\u0275property("ngValue", option_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r4.label);
  }
}
function AdminProductForm_Conditional_6_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("category_id"));
  }
}
function AdminProductForm_Conditional_6_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("brand"));
  }
}
function AdminProductForm_Conditional_6_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("sku"));
  }
}
function AdminProductForm_Conditional_6_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275text(1, "Changing it breaks old links to this product.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductForm_Conditional_6_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("slug"));
  }
}
function AdminProductForm_Conditional_6_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("description"));
  }
}
function AdminProductForm_Conditional_6_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("description_km"));
  }
}
function AdminProductForm_Conditional_6_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("price"));
  }
}
function AdminProductForm_Conditional_6_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("sale_price"));
  }
}
function AdminProductForm_Conditional_6_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("stock_quantity"));
  }
}
function AdminProductForm_Conditional_6_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("low_stock_threshold"));
  }
}
function AdminProductForm_Conditional_6_For_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", value_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[value_r5]);
  }
}
function AdminProductForm_Conditional_6_Conditional_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("status"));
  }
}
function AdminProductForm_Conditional_6_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "Save the product first, then add its pictures here.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1, "Main");
    \u0275\u0275elementEnd();
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const image_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.setMainImage(image_r9));
    });
    \u0275\u0275text(1, " Make main ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275property("disabled", ctx_r0.imageBusy());
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "figure", 44);
    \u0275\u0275element(1, "img", 45);
    \u0275\u0275conditionalCreate(2, AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Conditional_2_Template, 2, 0, "span", 46);
    \u0275\u0275elementStart(3, "figcaption");
    \u0275\u0275conditionalCreate(4, AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Conditional_4_Template, 2, 1, "button", 47);
    \u0275\u0275elementStart(5, "button", 48);
    \u0275\u0275listener("click", function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Template_button_click_5_listener() {
      const image_r9 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.deleteImage(image_r9));
    });
    \u0275\u0275text(6, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const image_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("is-main", image_r9.is_main);
    \u0275\u0275advance();
    \u0275\u0275property("src", image_r9.url, \u0275\u0275sanitizeUrl)("alt", image_r9.alt_text || "Product picture");
    \u0275\u0275advance();
    \u0275\u0275conditional(image_r9.is_main ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!image_r9.is_main ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.imageBusy());
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275repeaterCreate(1, AdminProductForm_Conditional_6_Conditional_100_Conditional_2_For_2_Template, 7, 7, "figure", 43, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.images());
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "No pictures yet.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.imageError());
  }
}
function AdminProductForm_Conditional_6_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, " Pictures are saved as soon as you add, change or remove them. JPG, PNG or WebP, up to 4 MB each. The main picture is the one shown on product cards. ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, AdminProductForm_Conditional_6_Conditional_100_Conditional_2_Template, 3, 0, "div", 36)(3, AdminProductForm_Conditional_6_Conditional_100_Conditional_3_Template, 2, 0, "p", 20);
    \u0275\u0275elementStart(4, "div", 37)(5, "label", 38)(6, "span");
    \u0275\u0275text(7, "Description of the pictures (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 39);
    \u0275\u0275listener("input", function AdminProductForm_Conditional_6_Conditional_100_Template_input_input_8_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onAltInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 40);
    \u0275\u0275text(10);
    \u0275\u0275elementStart(11, "input", 41);
    \u0275\u0275listener("change", function AdminProductForm_Conditional_6_Conditional_100_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onFilesSelected($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(12, AdminProductForm_Conditional_6_Conditional_100_Conditional_12_Template, 2, 1, "p", 42);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.images().length > 0 ? 2 : 3);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r0.altText());
    \u0275\u0275advance();
    \u0275\u0275classProp("disabled", ctx_r0.imageBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.imageBusy() ? "Working..." : "Add pictures", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.imageBusy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.imageError() ? 12 : -1);
  }
}
function AdminProductForm_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "h1");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminProductForm_Conditional_6_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminProductForm_Conditional_6_Conditional_4_Template, 2, 1, "div", 6);
    \u0275\u0275elementStart(5, "form", 7);
    \u0275\u0275listener("ngSubmit", function AdminProductForm_Conditional_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275elementStart(6, "section", 8)(7, "h2");
    \u0275\u0275text(8, "Basic information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 9)(10, "label", 10)(11, "span");
    \u0275\u0275text(12, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 11);
    \u0275\u0275conditionalCreate(14, AdminProductForm_Conditional_6_Conditional_14_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "label", 10)(16, "span");
    \u0275\u0275text(17, "Name in Khmer (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 13);
    \u0275\u0275conditionalCreate(19, AdminProductForm_Conditional_6_Conditional_19_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "label")(21, "span");
    \u0275\u0275text(22, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "select", 14)(24, "option", 15);
    \u0275\u0275text(25, "Choose a category");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(26, AdminProductForm_Conditional_6_For_27_Template, 2, 2, "option", 16, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(28, AdminProductForm_Conditional_6_Conditional_28_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "label")(30, "span");
    \u0275\u0275text(31, "Brand (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "input", 17);
    \u0275\u0275conditionalCreate(33, AdminProductForm_Conditional_6_Conditional_33_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "label")(35, "span");
    \u0275\u0275text(36, "SKU (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "input", 18);
    \u0275\u0275conditionalCreate(38, AdminProductForm_Conditional_6_Conditional_38_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "label")(40, "span");
    \u0275\u0275text(41, "Shop address (slug)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(42, "input", 19);
    \u0275\u0275conditionalCreate(43, AdminProductForm_Conditional_6_Conditional_43_Template, 2, 0, "small", 20);
    \u0275\u0275conditionalCreate(44, AdminProductForm_Conditional_6_Conditional_44_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "label", 10)(46, "span");
    \u0275\u0275text(47, "Description (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(48, "textarea", 21);
    \u0275\u0275conditionalCreate(49, AdminProductForm_Conditional_6_Conditional_49_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "label", 10)(51, "span");
    \u0275\u0275text(52, "Description in Khmer (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(53, "textarea", 22);
    \u0275\u0275conditionalCreate(54, AdminProductForm_Conditional_6_Conditional_54_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "section", 8)(56, "h2");
    \u0275\u0275text(57, "Price and stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 9)(59, "label")(60, "span");
    \u0275\u0275text(61, "Price ($)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(62, "input", 23);
    \u0275\u0275conditionalCreate(63, AdminProductForm_Conditional_6_Conditional_63_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "label")(65, "span");
    \u0275\u0275text(66, "Sale price ($, optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(67, "input", 24);
    \u0275\u0275conditionalCreate(68, AdminProductForm_Conditional_6_Conditional_68_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "label")(70, "span");
    \u0275\u0275text(71, "Stock quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275element(72, "input", 25);
    \u0275\u0275conditionalCreate(73, AdminProductForm_Conditional_6_Conditional_73_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "label")(75, "span");
    \u0275\u0275text(76, "Low stock warning at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(77, "input", 26);
    \u0275\u0275conditionalCreate(78, AdminProductForm_Conditional_6_Conditional_78_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(79, "section", 8)(80, "h2");
    \u0275\u0275text(81, "Visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "div", 9)(83, "label")(84, "span");
    \u0275\u0275text(85, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "select", 27);
    \u0275\u0275repeaterCreate(87, AdminProductForm_Conditional_6_For_88_Template, 2, 2, "option", 28, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "small", 20);
    \u0275\u0275text(90, "Only active products appear in the shop.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(91, AdminProductForm_Conditional_6_Conditional_91_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "label", 29);
    \u0275\u0275element(93, "input", 30);
    \u0275\u0275elementStart(94, "span");
    \u0275\u0275text(95, "Featured product");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(96, "section", 8)(97, "h2");
    \u0275\u0275text(98, "Pictures");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(99, AdminProductForm_Conditional_6_Conditional_99_Template, 2, 0, "p", 20)(100, AdminProductForm_Conditional_6_Conditional_100_Template, 13, 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "div", 31)(102, "button", 32);
    \u0275\u0275text(103);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "a", 33);
    \u0275\u0275text(105, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.productId() === null ? "New product" : "Edit product");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r0.product()) ? 3 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formError() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r0.errorFor("name") ? 14 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("name_km") ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.categoryOptions());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.errorFor("category_id") ? 28 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("brand") ? 33 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("sku") ? 38 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.productId() !== null ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.errorFor("slug") ? 44 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("description") ? 49 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("description_km") ? 54 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r0.errorFor("price") ? 63 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("sale_price") ? 68 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("stock_quantity") ? 73 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("low_stock_threshold") ? 78 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.statuses);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.errorFor("status") ? 91 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.productId() === null ? 99 : 100);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving() ? "Saving..." : ctx_r0.productId() === null ? "Create product" : "Save changes", " ");
  }
}
function wholeNumber(control) {
  const value = control.value;
  return value === null || value === "" || Number.isInteger(value) ? null : { whole: true };
}
function salePriceBelowPrice(group) {
  const price = group.get("price")?.value;
  const sale = group.get("sale_price")?.value;
  return price !== null && sale !== null && sale >= price ? { salePriceTooHigh: true } : null;
}
var AdminProductForm = class _AdminProductForm {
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
  productId = signal(null, ...ngDevMode ? [{ debugName: "productId" }] : []);
  // null = a new product
  product = signal(null, ...ngDevMode ? [{ debugName: "product" }] : []);
  // the product being edited
  categoryOptions = signal([], ...ngDevMode ? [{ debugName: "categoryOptions" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  // The pictures, and the limits (the same as the API's)
  maxImageBytes = 4 * 1024 * 1024;
  // 4 MB
  maxFilesPerUpload = 10;
  allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
  images = signal([], ...ngDevMode ? [{ debugName: "images" }] : []);
  altText = signal("", ...ngDevMode ? [{ debugName: "altText" }] : []);
  // a description applied to the pictures of one upload
  imageBusy = signal(false, ...ngDevMode ? [{ debugName: "imageBusy" }] : []);
  // true while a picture change is being sent
  imageError = signal("", ...ngDevMode ? [{ debugName: "imageError" }] : []);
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
  static \u0275fac = function AdminProductForm_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminProductForm)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProductForm, selectors: [["app-admin-product-form"]], decls: 7, vars: 1, consts: [["routerLink", "/admin/products", 1, "back-link"], [1, "bi", "bi-arrow-left"], [1, "state-text"], [1, "card", "text-center"], [1, "state-text", "error"], [1, "form-heading"], ["role", "alert", 1, "error-box"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card"], [1, "form-grid"], [1, "full-row"], ["type", "text", "formControlName", "name"], [1, "field-error"], ["type", "text", "formControlName", "name_km"], ["formControlName", "category_id"], ["disabled", "", 3, "ngValue"], [3, "ngValue"], ["type", "text", "formControlName", "brand"], ["type", "text", "formControlName", "sku", "placeholder", "For example PH-NOVA-001"], ["type", "text", "formControlName", "slug", "placeholder", "Made from the name if left empty"], [1, "hint"], ["rows", "4", "formControlName", "description"], ["rows", "4", "formControlName", "description_km"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "price"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "sale_price"], ["type", "number", "min", "0", "step", "1", "formControlName", "stock_quantity"], ["type", "number", "min", "0", "step", "1", "formControlName", "low_stock_threshold"], ["formControlName", "status"], [3, "value"], [1, "check-row"], ["type", "checkbox", "formControlName", "is_featured"], [1, "form-actions"], ["type", "submit", 1, "save-button", 3, "disabled"], ["routerLink", "/admin/products", 1, "cancel-link"], ["target", "_blank", 1, "shop-link", 3, "routerLink"], [1, "bi", "bi-box-arrow-up-right"], [1, "image-grid"], [1, "upload-box"], [1, "alt-input"], ["type", "text", "maxlength", "255", 3, "input", "value"], [1, "upload-button"], ["type", "file", "accept", "image/jpeg,image/png,image/webp", "multiple", "", "hidden", "", 3, "change", "disabled"], [1, "field-error", "image-error"], [1, "image-tile", 3, "is-main"], [1, "image-tile"], [3, "src", "alt"], [1, "main-badge"], ["type", "button", 1, "tile-button", 3, "disabled"], ["type", "button", 1, "tile-button", "danger", 3, "click", "disabled"], ["type", "button", 1, "tile-button", 3, "click", "disabled"]], template: function AdminProductForm_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "a", 0);
      \u0275\u0275element(1, "i", 1);
      \u0275\u0275text(2, " All products");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, AdminProductForm_Conditional_3_Template, 2, 0, "p", 2)(4, AdminProductForm_Conditional_4_Template, 3, 0, "section", 3)(5, AdminProductForm_Conditional_5_Template, 2, 1, "p", 4)(6, AdminProductForm_Conditional_6_Template, 106, 22);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading() ? 3 : ctx.notFound() ? 4 : ctx.loadError() ? 5 : 6);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.back-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.form-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.form-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.shop-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.error-box[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1.25rem;\n  padding: 0.85rem 1rem;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.full-row[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   input[type=number][_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row[_ngcontent-%COMP%] {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  padding-top: 1.4rem;\n}\n.check-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.images-note[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n}\n.save-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 700;\n  padding: 0.75rem 1.4rem;\n}\n.save-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.cancel-link[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.image-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  margin: 1rem 0;\n}\n.image-tile[_ngcontent-%COMP%] {\n  background: #f4f1eb;\n  border: 2px solid transparent;\n  border-radius: 12px;\n  margin: 0;\n  overflow: hidden;\n  position: relative;\n}\n.image-tile.is-main[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n}\n.image-tile[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  aspect-ratio: 1 / 1;\n  display: block;\n  object-fit: cover;\n  width: 100%;\n}\n.main-badge[_ngcontent-%COMP%] {\n  background: var(--accent);\n  border-radius: 999px;\n  color: white;\n  font-size: 0.62rem;\n  font-weight: 700;\n  left: 8px;\n  letter-spacing: 0.05em;\n  padding: 0.2rem 0.55rem;\n  position: absolute;\n  text-transform: uppercase;\n  top: 8px;\n}\n.image-tile[_ngcontent-%COMP%]   figcaption[_ngcontent-%COMP%] {\n  background: var(--surface);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: space-between;\n  padding: 0.5rem 0.6rem;\n}\n.tile-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0;\n}\n.tile-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n  margin-left: auto;\n}\n.tile-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.upload-box[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-top: 0.5rem;\n}\n.alt-input[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 0.3rem;\n  min-width: 220px;\n}\n.alt-input[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.alt-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.upload-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.2rem;\n}\n.upload-button[_ngcontent-%COMP%]:hover:not(.disabled) {\n  background: var(--accent);\n}\n.upload-button.disabled[_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.image-error[_ngcontent-%COMP%] {\n  margin: 0.75rem 0 0;\n}\n@media (max-width: 767px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-product-form.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminProductForm, [{
    type: Component,
    args: [{ selector: "app-admin-product-form", imports: [ReactiveFormsModule, RouterLink], template: `<a routerLink="/admin/products" class="back-link"><i class="bi bi-arrow-left"></i> All products</a>\r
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
}`, styles: ["/* src/app/admin/admin-product-form/admin-product-form.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.form-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.form-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.shop-link {\n  color: var(--accent);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.error-box {\n  background: #fdecea;\n  border-radius: 10px;\n  color: #c0392b;\n  font-size: 0.88rem;\n  margin-bottom: 1.25rem;\n  padding: 0.85rem 1rem;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.full-row {\n  grid-column: 1 / -1;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input[type=text],\n.form-grid input[type=number],\n.form-grid select,\n.form-grid textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus,\n.form-grid select:focus,\n.form-grid textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  padding-top: 1.4rem;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.images-note {\n  margin: 0 0 1rem;\n}\n.form-actions {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 700;\n  padding: 0.75rem 1.4rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.cancel-link {\n  color: var(--muted);\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.image-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  margin: 1rem 0;\n}\n.image-tile {\n  background: #f4f1eb;\n  border: 2px solid transparent;\n  border-radius: 12px;\n  margin: 0;\n  overflow: hidden;\n  position: relative;\n}\n.image-tile.is-main {\n  border-color: var(--accent);\n}\n.image-tile img {\n  aspect-ratio: 1 / 1;\n  display: block;\n  object-fit: cover;\n  width: 100%;\n}\n.main-badge {\n  background: var(--accent);\n  border-radius: 999px;\n  color: white;\n  font-size: 0.62rem;\n  font-weight: 700;\n  left: 8px;\n  letter-spacing: 0.05em;\n  padding: 0.2rem 0.55rem;\n  position: absolute;\n  text-transform: uppercase;\n  top: 8px;\n}\n.image-tile figcaption {\n  background: var(--surface);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: space-between;\n  padding: 0.5rem 0.6rem;\n}\n.tile-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 0;\n}\n.tile-button.danger {\n  color: #c0392b;\n  margin-left: auto;\n}\n.tile-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.upload-box {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-top: 0.5rem;\n}\n.alt-input {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 0.3rem;\n  min-width: 220px;\n}\n.alt-input span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.alt-input input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.upload-button {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.7rem 1.2rem;\n}\n.upload-button:hover:not(.disabled) {\n  background: var(--accent);\n}\n.upload-button.disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.image-error {\n  margin: 0.75rem 0 0;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-product-form.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminProductForm, { className: "AdminProductForm", filePath: "src/app/admin/admin-product-form/admin-product-form.ts", lineNumber: 49 });
})();
export {
  AdminProductForm
};
//# sourceMappingURL=chunk-57JPXF7H.js.map
