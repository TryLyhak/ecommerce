import {
  AdminProductService
} from "./chunk-PRO3677S.js";
import {
  AdminVariantService
} from "./chunk-HK2K7CVK.js";
import {
  ActivatedRoute,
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
  CurrencyPipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  HttpErrorResponse,
  __spreadProps,
  __spreadValues,
  __toESM,
  computed,
  finalize,
  forkJoin,
  inject,
  map,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-product-variants/admin-product-variants.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = (a0) => ["/admin/products", a0, "edit"];
var _forTrack0 = ($index, $item) => $item.id;
function AdminProductVariants_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 0);
    \u0275\u0275text(1, "Loading...");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 0);
    \u0275\u0275text(1, "This product does not exist.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 0)(3, "a", 2);
    \u0275\u0275text(4, "Back to products");
    \u0275\u0275elementEnd()();
  }
}
function AdminProductVariants_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loadError());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " This product is a ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "simple product");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ": one price and one stock number. Turn variants on if it comes in different options, such as sizes or colors, each with its own SKU and stock. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 9);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_11_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setHasVariants(true));
    });
    \u0275\u0275text(6, " Turn on variants ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_12_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.setHasVariants(false));
    });
    \u0275\u0275text(1, " Turn off variants ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2, "Variants are on.");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AdminProductVariants_Conditional_3_Conditional_0_Conditional_12_Conditional_5_Template, 2, 1, "button", 10);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Stock is kept per variant, so the product's own stock number is no longer used. A variant without its own price uses the product price of ", \u0275\u0275pipeBind1(4, 2, item_r4.price), ". ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.variants().length === 0 ? 5 : -1);
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.openForm());
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, " Add variant ");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formError());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("sku"));
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("stock_quantity"));
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("price"));
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor("sale_price"));
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "No option types yet. Create them in ");
    \u0275\u0275elementStart(2, "a", 33);
    \u0275\u0275text(3, "Product options");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ".");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "The other variants use these options, so every variant must too.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "Choose at least one. Every variant of this product must then use the same option types.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_For_4_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r9 = ctx.$implicit;
    const attribute_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(6);
    \u0275\u0275property("value", value_r9.id)("selected", ctx_r0.selected()[attribute_r8.id] === value_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r9.value, " ");
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 34);
    \u0275\u0275listener("change", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_For_4_Template_select_change_3_listener($event) {
      const attribute_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r0.setOption(attribute_r8.id, $event));
    });
    \u0275\u0275elementStart(4, "option", 35);
    \u0275\u0275text(5, "\u2014 choose \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(6, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_For_4_For_7_Template, 2, 3, "option", 36, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const attribute_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(attribute_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("selected", !ctx_r0.selected()[attribute_r8.id]);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(attribute_r8.values);
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Conditional_0_Template, 2, 0, "p", 28)(1, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Conditional_1_Template, 2, 0, "p", 28);
    \u0275\u0275elementStart(2, "div", 20);
    \u0275\u0275repeaterCreate(3, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_For_4_Template, 8, 2, "label", 21, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275conditional(ctx_r0.pickers().required ? 0 : 1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.pickers().list);
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 18);
    \u0275\u0275listener("ngSubmit", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275elementStart(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_3_Template, 2, 1, "p", 19);
    \u0275\u0275elementStart(4, "div", 20)(5, "label", 21)(6, "span");
    \u0275\u0275text(7, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 22);
    \u0275\u0275conditionalCreate(9, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_9_Template, 2, 1, "small", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "label", 21)(11, "span");
    \u0275\u0275text(12, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 24);
    \u0275\u0275conditionalCreate(14, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_14_Template, 2, 1, "small", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "label", 21)(16, "span");
    \u0275\u0275text(17, "Price (empty = product price)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 25);
    \u0275\u0275conditionalCreate(19, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_19_Template, 2, 1, "small", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "label", 21)(21, "span");
    \u0275\u0275text(22, "Sale price (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 26);
    \u0275\u0275conditionalCreate(24, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_24_Template, 2, 1, "small", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "fieldset", 27)(26, "legend");
    \u0275\u0275text(27, "Options");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(28, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_28_Template, 5, 0, "p", 28)(29, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Conditional_29_Template, 5, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "label", 29);
    \u0275\u0275element(31, "input", 30);
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33, "Active (customers can buy it)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 31)(35, "button", 32);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 11);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.cancelForm());
    });
    \u0275\u0275text(38, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editingId() === null ? "New variant" : "Edit variant");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formError() ? 3 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.errorFor("sku") ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("stock_quantity") ? 14 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("price") ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorFor("sale_price") ? 24 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.pickers().list.length === 0 ? 28 : 29);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving() ? "Saving..." : "Save variant", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.saving());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 0);
    \u0275\u0275text(1, "No variants yet. Add the first one, for example Size M, Color Black.");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
    \u0275\u0275elementStart(2, "small", 45);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const variant_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 2, variant_r11.current_price), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, variant_r11.effective_price));
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const variant_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, variant_r11.effective_price), " ");
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 28);
    \u0275\u0275text(1, "product price");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 40);
    \u0275\u0275text(1, "Out of stock");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 41);
    \u0275\u0275text(1, "Low");
    \u0275\u0275elementEnd();
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 38);
    \u0275\u0275conditionalCreate(7, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_7_Template, 5, 6)(8, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_8_Template, 2, 3);
    \u0275\u0275conditionalCreate(9, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_9_Template, 2, 0, "small", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 38);
    \u0275\u0275text(11);
    \u0275\u0275conditionalCreate(12, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_12_Template, 2, 0, "small", 40)(13, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Conditional_13_Template, 2, 0, "small", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 42);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 39)(18, "button", 43);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Template_button_click_18_listener() {
      const variant_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.openForm(variant_r11));
    });
    \u0275\u0275text(19, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 44);
    \u0275\u0275listener("click", function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Template_button_click_20_listener() {
      const variant_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.deleteVariant(variant_r11));
    });
    \u0275\u0275text(21, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const variant_r11 = ctx.$implicit;
    const item_r4 = \u0275\u0275nextContext(3);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.optionsText(variant_r11));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(variant_r11.sku);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(variant_r11.on_sale ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(variant_r11.price === null ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", variant_r11.stock_quantity, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(variant_r11.stock_quantity === 0 ? 12 : variant_r11.stock_quantity <= item_r4.low_stock_threshold ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("inactive", !variant_r11.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", variant_r11.is_active ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "table", 37)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Options");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 38);
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 38);
    \u0275\u0275text(11, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 39);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_For_18_Template, 22, 11, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r0.variants());
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_3_Template, 3, 0, "button", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_4_Template, 39, 11, "form", 14);
    \u0275\u0275conditionalCreate(5, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_5_Template, 2, 0, "p", 0)(6, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Conditional_6_Template, 19, 0, "div", 15);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.variants().length, " variant(s)");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.formOpen() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formOpen() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variants().length === 0 && !ctx_r0.formOpen() ? 5 : ctx_r0.variants().length > 0 ? 6 : -1);
  }
}
function AdminProductVariants_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 3);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275text(2, " Back to products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5)(4, "h1");
    \u0275\u0275text(5, "Variants");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 7);
    \u0275\u0275text(9, "Edit product details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "section", 8);
    \u0275\u0275conditionalCreate(11, AdminProductVariants_Conditional_3_Conditional_0_Conditional_11_Template, 7, 1)(12, AdminProductVariants_Conditional_3_Conditional_0_Conditional_12_Template, 6, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, AdminProductVariants_Conditional_3_Conditional_0_Conditional_13_Template, 7, 4);
  }
  if (rf & 2) {
    const item_r4 = ctx;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(item_r4.name);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, item_r4.id));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!item_r4.has_variants ? 11 : 12);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r4.has_variants ? 13 : -1);
  }
}
function AdminProductVariants_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminProductVariants_Conditional_3_Conditional_0_Template, 14, 6);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.product()) ? 0 : -1, tmp_1_0);
  }
}
function wholeNumber(control) {
  const value = control.value;
  return value === null || value === "" || Number.isInteger(value) ? null : { whole: true };
}
var AdminProductVariants = class _AdminProductVariants {
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);
  productService = inject(AdminProductService);
  variantService = inject(AdminVariantService);
  // Signals: the template updates automatically when they change
  productId = signal(0, ...ngDevMode ? [{ debugName: "productId" }] : []);
  product = signal(null, ...ngDevMode ? [{ debugName: "product" }] : []);
  attributes = signal([], ...ngDevMode ? [{ debugName: "attributes" }] : []);
  // the option library
  variants = signal([], ...ngDevMode ? [{ debugName: "variants" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  // a switch or delete is being sent
  // The add / edit form
  formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : []);
  editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : []);
  // null = adding a new variant
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  selected = signal({}, ...ngDevMode ? [{ debugName: "selected" }] : []);
  // option type id -> chosen value id
  form = this.fb.group({
    sku: this.fb.nonNullable.control("", [
      Validators.required,
      Validators.maxLength(255)
    ]),
    price: new FormControl(null, [
      Validators.min(0),
      Validators.max(9999999999e-2)
    ]),
    sale_price: new FormControl(null, [
      Validators.min(0),
      Validators.max(9999999999e-2)
    ]),
    stock_quantity: new FormControl(0, [
      Validators.required,
      Validators.min(0),
      wholeNumber
    ]),
    is_active: this.fb.nonNullable.control(true)
  });
  // Which option pickers the form shows.
  // Once the product has other variants, a new variant must use the same option types as they do.
  pickers = computed(() => {
    const others = this.variants().filter((variant) => variant.id !== this.editingId());
    if (others.length === 0) {
      return { required: false, list: this.attributes() };
    }
    const usedIds = others[0].options.map((option) => option.attribute_id);
    return {
      required: true,
      list: this.attributes().filter((attribute) => usedIds.includes(attribute.id))
    };
  }, ...ngDevMode ? [{ debugName: "pickers" }] : []);
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get("id"));
      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }
      this.productId.set(id);
      this.load(id);
    });
  }
  load(id) {
    this.loading.set(true);
    this.notFound.set(false);
    this.loadError.set("");
    this.formOpen.set(false);
    forkJoin({
      product: this.productService.get(id),
      attributes: this.variantService.listAttributes()
    }).pipe(
      // Variants only exist for products that have them switched on
      switchMap(({ product, attributes }) => (product.has_variants ? this.variantService.listVariants(id) : of([])).pipe(map((variants) => ({ product, attributes, variants })))),
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: ({ product, attributes, variants }) => {
        this.product.set(product);
        this.attributes.set(attributes);
        this.variants.set(variants);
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
  // Reload only the product and its variants (after a change)
  reload() {
    this.load(this.productId());
  }
  // ---- The "has variants" switch ----
  setHasVariants(value) {
    if (this.busy()) {
      return;
    }
    this.busy.set(true);
    this.productService.update(this.productId(), { has_variants: value }).pipe(finalize(() => this.busy.set(false))).subscribe({
      next: (product) => {
        this.product.set(product);
        showToast("success", value ? "Variants are on" : "Variants are off");
      },
      // For example: the API refuses to turn it off while variants exist
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  // ---- The form ----
  openForm(variant) {
    this.editingId.set(variant?.id ?? null);
    const chosen = {};
    for (const option of variant?.options ?? []) {
      chosen[option.attribute_id] = option.value_id;
    }
    this.selected.set(chosen);
    this.form.reset({
      sku: variant?.sku ?? "",
      price: variant?.price ?? null,
      sale_price: variant?.sale_price ?? null,
      stock_quantity: variant?.stock_quantity ?? 0,
      is_active: variant?.is_active ?? true
    });
    this.submitted.set(false);
    this.formError.set("");
    this.formOpen.set(true);
  }
  cancelForm() {
    this.formOpen.set(false);
  }
  setOption(attributeId, event) {
    const valueId = Number(event.target.value) || null;
    this.selected.update((chosen) => __spreadProps(__spreadValues({}, chosen), { [attributeId]: valueId }));
  }
  save() {
    this.submitted.set(true);
    this.formError.set("");
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { required, list } = this.pickers();
    const chosenIds = list.map((attribute) => this.selected()[attribute.id]).filter((id) => typeof id === "number");
    if (chosenIds.length === 0) {
      this.formError.set("Choose at least one option, for example a Size or a Color.");
      return;
    }
    if (required && chosenIds.length !== list.length) {
      this.formError.set(`Choose a value for every option: ${list.map((attribute) => attribute.name).join(", ")}.`);
      return;
    }
    const value = this.form.getRawValue();
    const basePrice = value.price ?? this.product()?.price ?? 0;
    if (value.sale_price !== null && value.sale_price >= basePrice) {
      this.formError.set("The sale price must be lower than the price.");
      return;
    }
    const payload = {
      sku: value.sku.trim(),
      price: value.price,
      sale_price: value.sale_price,
      stock_quantity: value.stock_quantity,
      is_active: value.is_active,
      attribute_value_ids: chosenIds
    };
    const editingId = this.editingId();
    const request = editingId === null ? this.variantService.createVariant(this.productId(), payload) : this.variantService.updateVariant(this.productId(), editingId, payload);
    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast("success", editingId === null ? "Variant added" : "Variant updated");
        this.reload();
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
    if (errors["whole"])
      return "Please enter a whole number.";
    if (errors["min"])
      return "The value cannot be negative.";
    if (errors["max"])
      return "The value is too high.";
    if (errors["maxlength"])
      return "This text is too long.";
    return "Please check this value.";
  }
  // ---- Deleting ----
  deleteVariant(variant) {
    if (this.busy()) {
      return;
    }
    import_sweetalert2.default.fire({
      title: "Delete this variant?",
      text: `"${this.optionsText(variant)}" (${variant.sku}) will be removed. This cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Keep it"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busy.set(true);
      this.variantService.deleteVariant(this.productId(), variant.id).pipe(finalize(() => this.busy.set(false))).subscribe({
        next: (response) => {
          showToast("success", response.has_variants ? "Variant deleted" : "Last variant deleted. Variants are off.");
          this.reload();
        },
        error: (err) => showToast("error", apiErrorMessage(err))
      });
    });
  }
  // "Size: M · Color: Black"
  optionsText(variant) {
    return variant.options.map((option) => `${option.attribute}: ${option.value}`).join(" \xB7 ");
  }
  static \u0275fac = function AdminProductVariants_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminProductVariants)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProductVariants, selectors: [["app-admin-product-variants"]], decls: 4, vars: 1, consts: [[1, "state-text"], [1, "state-text", "error"], ["routerLink", "/admin/products"], ["routerLink", "/admin/products", 1, "back-link"], [1, "bi", "bi-arrow-left"], [1, "page-heading"], [1, "count-text"], [1, "edit-link", 3, "routerLink"], [1, "panel"], ["type", "button", 1, "primary-button", 3, "click", "disabled"], ["type", "button", 1, "secondary-button", 3, "disabled"], ["type", "button", 1, "secondary-button", 3, "click", "disabled"], [1, "table-head"], ["type", "button", 1, "primary-button"], [1, "variant-form", 3, "formGroup"], [1, "table-wrap"], ["type", "button", 1, "primary-button", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "variant-form", 3, "ngSubmit", "formGroup"], [1, "form-error"], [1, "grid"], [1, "field"], ["type", "text", "formControlName", "sku", "placeholder", "For example TSHIRT-M-BLACK"], [1, "field-error"], ["type", "number", "formControlName", "stock_quantity", "min", "0", "step", "1"], ["type", "number", "formControlName", "price", "min", "0", "step", "0.01"], ["type", "number", "formControlName", "sale_price", "min", "0", "step", "0.01"], [1, "options-box"], [1, "muted"], [1, "check-field"], ["type", "checkbox", "formControlName", "is_active"], [1, "form-actions"], ["type", "submit", 1, "primary-button", 3, "disabled"], ["routerLink", "/admin/options"], [3, "change"], ["value", "", 3, "selected"], [3, "value", "selected"], [1, "variants-table"], [1, "num"], [1, "actions-col"], [1, "stock-out"], [1, "stock-low"], [1, "status-badge"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 1, "link-button", "danger", 3, "click", "disabled"], [1, "old-price"]], template: function AdminProductVariants_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, AdminProductVariants_Conditional_0_Template, 2, 0, "p", 0)(1, AdminProductVariants_Conditional_1_Template, 5, 0)(2, AdminProductVariants_Conditional_2_Template, 2, 1, "p", 1)(3, AdminProductVariants_Conditional_3_Template, 1, 1);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.loading() ? 0 : ctx.notFound() ? 1 : ctx.loadError() ? 2 : 3);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, RouterLink, CurrencyPipe], styles: ["\n\n.back-link[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: inline-block;\n  font-size: 0.82rem;\n  margin-bottom: 0.8rem;\n  text-decoration: none;\n}\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n}\n.edit-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-left: auto;\n  text-decoration: none;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.panel[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin-bottom: 1.5rem;\n  padding: 1.1rem 1.3rem;\n}\n.panel[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.8rem;\n  max-width: 720px;\n}\n.table-head[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.8rem;\n}\n.table-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.primary-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\n.secondary-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.variant-form[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.3rem;\n}\n.variant-form[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin: 0 0 0.8rem;\n}\n.form-error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 0.9rem;\n  padding: 0.6rem 0.8rem;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.9rem;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  margin-bottom: 1rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.76rem;\n}\n.options-box[_ngcontent-%COMP%] {\n  border: 1px dashed var(--line);\n  border-radius: 10px;\n  margin: 0 0 1rem;\n  padding: 0.8rem 1rem 0.2rem;\n}\n.options-box[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] {\n  color: var(--ink);\n  float: none;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0 0.4rem;\n  width: auto;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.check-field[_ngcontent-%COMP%] {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.7rem;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.variants-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.variants-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.variants-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.variants-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.old-price[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n.stock-out[_ngcontent-%COMP%] {\n  color: #c0392b !important;\n  font-weight: 700;\n}\n.stock-low[_ngcontent-%COMP%] {\n  color: #b7791f !important;\n  font-weight: 700;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  border-radius: 999px;\n  color: #166534;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  color: #3d4a5c;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n/*# sourceMappingURL=admin-product-variants.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminProductVariants, [{
    type: Component,
    args: [{ selector: "app-admin-product-variants", imports: [ReactiveFormsModule, RouterLink, CurrencyPipe], template: `@if (loading()) {\r
  <p class="state-text">Loading...</p>\r
} @else if (notFound()) {\r
  <p class="state-text">This product does not exist.</p>\r
  <p class="state-text"><a routerLink="/admin/products">Back to products</a></p>\r
} @else if (loadError()) {\r
  <p class="state-text error">{{ loadError() }}</p>\r
} @else {\r
  @if (product(); as item) {\r
  <a routerLink="/admin/products" class="back-link"><i class="bi bi-arrow-left"></i> Back to products</a>\r
\r
  <div class="page-heading">\r
    <h1>Variants</h1>\r
    <span class="count-text">{{ item.name }}</span>\r
    <a [routerLink]="['/admin/products', item.id, 'edit']" class="edit-link">Edit product details</a>\r
  </div>\r
\r
  <!-- The switch -->\r
  <section class="panel">\r
    @if (!item.has_variants) {\r
      <p>\r
        This product is a <strong>simple product</strong>: one price and one stock number. Turn variants on if it comes\r
        in different options, such as sizes or colors, each with its own SKU and stock.\r
      </p>\r
      <button type="button" class="primary-button" (click)="setHasVariants(true)" [disabled]="busy()">\r
        Turn on variants\r
      </button>\r
    } @else {\r
      <p>\r
        <strong>Variants are on.</strong> Stock is kept per variant, so the product's own stock number is no longer\r
        used. A variant without its own price uses the product price of {{ item.price | currency }}.\r
      </p>\r
      @if (variants().length === 0) {\r
        <button type="button" class="secondary-button" (click)="setHasVariants(false)" [disabled]="busy()">\r
          Turn off variants\r
        </button>\r
      }\r
    }\r
  </section>\r
\r
  @if (item.has_variants) {\r
    <div class="table-head">\r
      <h2>{{ variants().length }} variant(s)</h2>\r
      @if (!formOpen()) {\r
        <button type="button" class="primary-button" (click)="openForm()">\r
          <i class="bi bi-plus-lg"></i> Add variant\r
        </button>\r
      }\r
    </div>\r
\r
    <!-- The add / edit form -->\r
    @if (formOpen()) {\r
      <form class="variant-form" [formGroup]="form" (ngSubmit)="save()">\r
        <h3>{{ editingId() === null ? 'New variant' : 'Edit variant' }}</h3>\r
\r
        @if (formError()) {\r
          <p class="form-error">{{ formError() }}</p>\r
        }\r
\r
        <div class="grid">\r
          <label class="field">\r
            <span>SKU</span>\r
            <input type="text" formControlName="sku" placeholder="For example TSHIRT-M-BLACK" />\r
            @if (errorFor('sku')) {\r
              <small class="field-error">{{ errorFor('sku') }}</small>\r
            }\r
          </label>\r
\r
          <label class="field">\r
            <span>Stock</span>\r
            <input type="number" formControlName="stock_quantity" min="0" step="1" />\r
            @if (errorFor('stock_quantity')) {\r
              <small class="field-error">{{ errorFor('stock_quantity') }}</small>\r
            }\r
          </label>\r
\r
          <label class="field">\r
            <span>Price (empty = product price)</span>\r
            <input type="number" formControlName="price" min="0" step="0.01" />\r
            @if (errorFor('price')) {\r
              <small class="field-error">{{ errorFor('price') }}</small>\r
            }\r
          </label>\r
\r
          <label class="field">\r
            <span>Sale price (optional)</span>\r
            <input type="number" formControlName="sale_price" min="0" step="0.01" />\r
            @if (errorFor('sale_price')) {\r
              <small class="field-error">{{ errorFor('sale_price') }}</small>\r
            }\r
          </label>\r
        </div>\r
\r
        <fieldset class="options-box">\r
          <legend>Options</legend>\r
          @if (pickers().list.length === 0) {\r
            <p class="muted">No option types yet. Create them in <a routerLink="/admin/options">Product options</a>.</p>\r
          } @else {\r
            @if (pickers().required) {\r
              <p class="muted">The other variants use these options, so every variant must too.</p>\r
            } @else {\r
              <p class="muted">Choose at least one. Every variant of this product must then use the same option types.</p>\r
            }\r
            <div class="grid">\r
              @for (attribute of pickers().list; track attribute.id) {\r
                <label class="field">\r
                  <span>{{ attribute.name }}</span>\r
                  <select (change)="setOption(attribute.id, $event)">\r
                    <option value="" [selected]="!selected()[attribute.id]">\u2014 choose \u2014</option>\r
                    @for (value of attribute.values; track value.id) {\r
                      <option [value]="value.id" [selected]="selected()[attribute.id] === value.id">\r
                        {{ value.value }}\r
                      </option>\r
                    }\r
                  </select>\r
                </label>\r
              }\r
            </div>\r
          }\r
        </fieldset>\r
\r
        <label class="check-field">\r
          <input type="checkbox" formControlName="is_active" />\r
          <span>Active (customers can buy it)</span>\r
        </label>\r
\r
        <div class="form-actions">\r
          <button type="submit" class="primary-button" [disabled]="saving()">\r
            {{ saving() ? 'Saving...' : 'Save variant' }}\r
          </button>\r
          <button type="button" class="secondary-button" (click)="cancelForm()" [disabled]="saving()">Cancel</button>\r
        </div>\r
      </form>\r
    }\r
\r
    <!-- The variants -->\r
    @if (variants().length === 0 && !formOpen()) {\r
      <p class="state-text">No variants yet. Add the first one, for example Size M, Color Black.</p>\r
    } @else if (variants().length > 0) {\r
      <div class="table-wrap">\r
        <table class="variants-table">\r
          <thead>\r
            <tr>\r
              <th>Options</th>\r
              <th>SKU</th>\r
              <th class="num">Price</th>\r
              <th class="num">Stock</th>\r
              <th>Status</th>\r
              <th class="actions-col">Actions</th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            @for (variant of variants(); track variant.id) {\r
              <tr>\r
                <td><strong>{{ optionsText(variant) }}</strong></td>\r
                <td>{{ variant.sku }}</td>\r
                <td class="num">\r
                  @if (variant.on_sale) {\r
                    {{ variant.current_price | currency }}\r
                    <small class="old-price">{{ variant.effective_price | currency }}</small>\r
                  } @else {\r
                    {{ variant.effective_price | currency }}\r
                  }\r
                  @if (variant.price === null) {\r
                    <small class="muted">product price</small>\r
                  }\r
                </td>\r
                <td class="num">\r
                  {{ variant.stock_quantity }}\r
                  @if (variant.stock_quantity === 0) {\r
                    <small class="stock-out">Out of stock</small>\r
                  } @else if (variant.stock_quantity <= item.low_stock_threshold) {\r
                    <small class="stock-low">Low</small>\r
                  }\r
                </td>\r
                <td>\r
                  <span class="status-badge" [class.inactive]="!variant.is_active">\r
                    {{ variant.is_active ? 'Active' : 'Inactive' }}\r
                  </span>\r
                </td>\r
                <td class="actions-col">\r
                  <button type="button" class="link-button" (click)="openForm(variant)" [disabled]="busy()">Edit</button>\r
                  <button type="button" class="link-button danger" (click)="deleteVariant(variant)" [disabled]="busy()">\r
                    Delete\r
                  </button>\r
                </td>\r
              </tr>\r
            }\r
          </tbody>\r
        </table>\r
      </div>\r
    }\r
  }\r
  }\r
}`, styles: ["/* src/app/admin/admin-product-variants/admin-product-variants.css */\n.back-link {\n  color: var(--muted);\n  display: inline-block;\n  font-size: 0.82rem;\n  margin-bottom: 0.8rem;\n  text-decoration: none;\n}\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.9rem;\n}\n.edit-link {\n  color: var(--accent);\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-left: auto;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.panel {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin-bottom: 1.5rem;\n  padding: 1.1rem 1.3rem;\n}\n.panel p {\n  margin: 0 0 0.8rem;\n  max-width: 720px;\n}\n.table-head {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.8rem;\n}\n.table-head h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.primary-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\n.secondary-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1.1rem;\n}\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.variant-form {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.3rem;\n}\n.variant-form h3 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin: 0 0 0.8rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 0.9rem;\n  padding: 0.6rem 0.8rem;\n}\n.grid {\n  display: grid;\n  gap: 0.9rem;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  margin-bottom: 1rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.field span {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.field input,\n.field select {\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.76rem;\n}\n.options-box {\n  border: 1px dashed var(--line);\n  border-radius: 10px;\n  margin: 0 0 1rem;\n  padding: 0.8rem 1rem 0.2rem;\n}\n.options-box legend {\n  color: var(--ink);\n  float: none;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0 0.4rem;\n  width: auto;\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.check-field {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.7rem;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.variants-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.variants-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.variants-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.variants-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.74rem;\n}\n.num {\n  text-align: right;\n}\n.old-price {\n  text-decoration: line-through;\n}\n.stock-out {\n  color: #c0392b !important;\n  font-weight: 700;\n}\n.stock-low {\n  color: #b7791f !important;\n  font-weight: 700;\n}\n.status-badge {\n  background: #dcfce7;\n  border-radius: 999px;\n  color: #166534;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-badge.inactive {\n  background: #eef1f5;\n  color: #3d4a5c;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-left: 0.8rem;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n/*# sourceMappingURL=admin-product-variants.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminProductVariants, { className: "AdminProductVariants", filePath: "src/app/admin/admin-product-variants/admin-product-variants.ts", lineNumber: 40 });
})();
export {
  AdminProductVariants
};
//# sourceMappingURL=chunk-Q4MSJWRQ.js.map
