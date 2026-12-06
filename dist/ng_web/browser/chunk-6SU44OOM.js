import {
  AdminVariantService
} from "./chunk-HK2K7CVK.js";
import {
  require_sweetalert2_all,
  showToast
} from "./chunk-AGEWHL7N.js";
import {
  apiErrorMessage
} from "./chunk-646IUZ62.js";
import {
  Component,
  __async,
  __toESM,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-options/admin-options.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _forTrack0 = ($index, $item) => $item.id;
function AdminOptions_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 5);
    \u0275\u0275text(1, "Loading options...");
    \u0275\u0275domElementEnd();
  }
}
function AdminOptions_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function AdminOptions_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 5);
    \u0275\u0275text(1, 'No option types yet. Create one, for example "Size".');
    \u0275\u0275domElementEnd();
  }
}
function AdminOptions_Conditional_13_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const attribute_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(attribute_r3.name_km);
  }
}
function AdminOptions_Conditional_13_For_2_For_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const value_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(value_r5.value_km);
  }
}
function AdminOptions_Conditional_13_For_2_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, AdminOptions_Conditional_13_For_2_For_12_Conditional_2_Template, 2, 1, "small");
    \u0275\u0275domElementStart(3, "button", 17);
    \u0275\u0275domListener("click", function AdminOptions_Conditional_13_For_2_For_12_Template_button_click_3_listener() {
      const value_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const attribute_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.editValue(attribute_r3, value_r5));
    });
    \u0275\u0275domElement(4, "i", 18);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "button", 19);
    \u0275\u0275domListener("click", function AdminOptions_Conditional_13_For_2_For_12_Template_button_click_5_listener() {
      const value_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const attribute_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteValue(attribute_r3, value_r5));
    });
    \u0275\u0275domElement(6, "i", 20);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const value_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r5.value, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(value_r5.value_km ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function AdminOptions_Conditional_13_For_2_ForEmpty_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 15);
    \u0275\u0275text(1, "No values yet.");
    \u0275\u0275domElementEnd();
  }
}
function AdminOptions_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "section", 8)(1, "div", 9)(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, AdminOptions_Conditional_13_For_2_Conditional_4_Template, 2, 1, "small");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 10)(6, "button", 11);
    \u0275\u0275domListener("click", function AdminOptions_Conditional_13_For_2_Template_button_click_6_listener() {
      const attribute_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.editAttribute(attribute_r3));
    });
    \u0275\u0275text(7, "Rename");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "button", 12);
    \u0275\u0275domListener("click", function AdminOptions_Conditional_13_For_2_Template_button_click_8_listener() {
      const attribute_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteAttribute(attribute_r3));
    });
    \u0275\u0275text(9, " Delete ");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(10, "div", 13);
    \u0275\u0275repeaterCreate(11, AdminOptions_Conditional_13_For_2_For_12_Template, 7, 4, "span", 14, _forTrack0, false, AdminOptions_Conditional_13_For_2_ForEmpty_13_Template, 2, 0, "span", 15);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "button", 16);
    \u0275\u0275domListener("click", function AdminOptions_Conditional_13_For_2_Template_button_click_14_listener() {
      const attribute_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.addValue(attribute_r3));
    });
    \u0275\u0275text(15, "+ Add value");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const attribute_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", attribute_r3.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(attribute_r3.name_km ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(attribute_r3.values);
    \u0275\u0275advance(3);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function AdminOptions_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, AdminOptions_Conditional_13_For_2_Template, 16, 6, "section", 8, _forTrack0);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.attributes());
  }
}
var AdminOptions = class _AdminOptions {
  variantService = inject(AdminVariantService);
  // Signals: the template updates automatically when they change
  attributes = signal([], ...ngDevMode ? [{ debugName: "attributes" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  ngOnInit() {
    this.load();
  }
  load() {
    this.errorMessage.set("");
    this.variantService.listAttributes().subscribe({
      next: (attributes) => {
        this.attributes.set(attributes);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(apiErrorMessage(err));
        this.loading.set(false);
      }
    });
  }
  // ---- Option types (Size, Color...) ----
  addAttribute() {
    return __async(this, null, function* () {
      const texts = yield this.askTwoTexts("New option type", "Name (for example Size)", "Khmer name (optional)");
      if (!texts) {
        return;
      }
      this.run(this.variantService.createAttribute({
        name: texts.first,
        name_km: texts.second || null
      }), "Option type created");
    });
  }
  editAttribute(attribute) {
    return __async(this, null, function* () {
      const texts = yield this.askTwoTexts("Rename option type", "Name", "Khmer name (optional)", attribute.name, attribute.name_km ?? "");
      if (!texts) {
        return;
      }
      this.run(this.variantService.updateAttribute(attribute.id, {
        name: texts.first,
        name_km: texts.second || null
      }), "Option type updated");
    });
  }
  deleteAttribute(attribute) {
    import_sweetalert2.default.fire({
      title: `Delete "${attribute.name}"?`,
      text: "Its values are deleted too. This is refused while a variant uses one of them.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it"
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.variantService.deleteAttribute(attribute.id), "Option type deleted");
      }
    });
  }
  // ---- Values (S, M, L / Black, White...) ----
  addValue(attribute) {
    return __async(this, null, function* () {
      const texts = yield this.askTwoTexts(`New value for ${attribute.name}`, "Value (for example M)", "Khmer name (optional)");
      if (!texts) {
        return;
      }
      this.run(this.variantService.createValue(attribute.id, {
        value: texts.first,
        value_km: texts.second || null
      }), "Value added");
    });
  }
  editValue(attribute, value) {
    return __async(this, null, function* () {
      const texts = yield this.askTwoTexts(`Edit value of ${attribute.name}`, "Value", "Khmer name (optional)", value.value, value.value_km ?? "");
      if (!texts) {
        return;
      }
      this.run(this.variantService.updateValue(attribute.id, value.id, {
        value: texts.first,
        value_km: texts.second || null
      }), "Value updated");
    });
  }
  deleteValue(attribute, value) {
    import_sweetalert2.default.fire({
      title: `Delete "${value.value}"?`,
      text: "This is refused while a variant uses it.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it"
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.variantService.deleteValue(attribute.id, value.id), "Value deleted");
      }
    });
  }
  // ---- Helpers ----
  // Send a change, then show the result and reload the list
  run(request, successText) {
    if (this.busy()) {
      return;
    }
    this.busy.set(true);
    request.subscribe({
      next: () => {
        this.busy.set(false);
        showToast("success", successText);
        this.load();
      },
      error: (err) => {
        this.busy.set(false);
        showToast("error", apiErrorMessage(err));
      }
    });
  }
  // A pop-up with two text boxes. The first one is required.
  askTwoTexts(title, firstLabel, secondLabel, first = "", second = "") {
    return __async(this, null, function* () {
      const result = yield import_sweetalert2.default.fire({
        title,
        html: `<input id="opt-first" class="swal2-input" placeholder="${firstLabel}" maxlength="100"><input id="opt-second" class="swal2-input" placeholder="${secondLabel}" maxlength="100">`,
        showCancelButton: true,
        confirmButtonText: "Save",
        // The old values are put in with code (not typed into the HTML), so odd characters are safe
        didOpen: () => {
          document.getElementById("opt-first").value = first;
          document.getElementById("opt-second").value = second;
        },
        preConfirm: () => {
          const firstText = document.getElementById("opt-first").value.trim();
          const secondText = document.getElementById("opt-second").value.trim();
          if (!firstText) {
            import_sweetalert2.default.showValidationMessage("The first field is required.");
            return false;
          }
          return { first: firstText, second: secondText };
        }
      });
      return result.isConfirmed ? result.value : null;
    });
  }
  static \u0275fac = function AdminOptions_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminOptions)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminOptions, selectors: [["app-admin-options"]], decls: 14, vars: 3, consts: [[1, "page-heading"], [1, "count-text"], ["type", "button", 1, "new-button", 3, "click", "disabled"], [1, "bi", "bi-plus-lg"], [1, "intro"], [1, "state-text"], [1, "state-text", "error"], [1, "attribute-list"], [1, "attribute-card"], [1, "attribute-head"], [1, "head-actions"], ["type", "button", 1, "link-button", 3, "click", "disabled"], ["type", "button", 1, "link-button", "danger", 3, "click", "disabled"], [1, "value-chips"], [1, "chip"], [1, "muted"], ["type", "button", 1, "small-button", 3, "click", "disabled"], ["type", "button", "aria-label", "Edit value", 3, "click", "disabled"], [1, "bi", "bi-pencil"], ["type", "button", "aria-label", "Delete value", 3, "click", "disabled"], [1, "bi", "bi-x-lg"]], template: function AdminOptions_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "h1");
      \u0275\u0275text(2, "Product options");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "span", 1);
      \u0275\u0275text(4);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "button", 2);
      \u0275\u0275domListener("click", function AdminOptions_Template_button_click_5_listener() {
        return ctx.addAttribute();
      });
      \u0275\u0275domElement(6, "i", 3);
      \u0275\u0275text(7, " New option type ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(8, "p", 4);
      \u0275\u0275text(9, " The library of options (Size, Color, Storage...) shared by all products. A product's variants pick their values from here, for example Size M and Color Black.\n");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(10, AdminOptions_Conditional_10_Template, 2, 0, "p", 5)(11, AdminOptions_Conditional_11_Template, 2, 1, "p", 6)(12, AdminOptions_Conditional_12_Template, 2, 0, "p", 5)(13, AdminOptions_Conditional_13_Template, 3, 0, "div", 7);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.attributes().length, " option type(s)");
      \u0275\u0275advance();
      \u0275\u0275domProperty("disabled", ctx.busy());
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 10 : ctx.errorMessage() ? 11 : ctx.attributes().length === 0 ? 12 : 13);
    }
  }, styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.new-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.attribute-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.attribute-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.1rem 1.3rem;\n}\n.attribute-head[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.8rem;\n}\n.attribute-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.attribute-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 400;\n  margin-left: 0.4rem;\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.8rem;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.value-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.9rem;\n}\n.chip[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #eef1f5;\n  border-radius: 999px;\n  color: var(--ink);\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 600;\n  gap: 0.35rem;\n  padding: 0.3rem 0.4rem 0.3rem 0.8rem;\n}\n.chip[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-weight: 400;\n}\n.chip[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  font-size: 0.7rem;\n  padding: 0.15rem 0.25rem;\n}\n.chip[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--ink);\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.small-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.4rem 0.8rem;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n/*# sourceMappingURL=admin-options.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminOptions, [{
    type: Component,
    args: [{ selector: "app-admin-options", imports: [], template: `<div class="page-heading">\r
  <h1>Product options</h1>\r
  <span class="count-text">{{ attributes().length }} option type(s)</span>\r
  <button type="button" class="new-button" (click)="addAttribute()" [disabled]="busy()">\r
    <i class="bi bi-plus-lg"></i> New option type\r
  </button>\r
</div>\r
<p class="intro">\r
  The library of options (Size, Color, Storage...) shared by all products. A product's variants pick their values from\r
  here, for example Size M and Color Black.\r
</p>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading options...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (attributes().length === 0) {\r
  <p class="state-text">No option types yet. Create one, for example "Size".</p>\r
} @else {\r
  <div class="attribute-list">\r
    @for (attribute of attributes(); track attribute.id) {\r
      <section class="attribute-card">\r
        <div class="attribute-head">\r
          <h2>\r
            {{ attribute.name }}\r
            @if (attribute.name_km) {\r
              <small>{{ attribute.name_km }}</small>\r
            }\r
          </h2>\r
          <div class="head-actions">\r
            <button type="button" class="link-button" (click)="editAttribute(attribute)" [disabled]="busy()">Rename</button>\r
            <button type="button" class="link-button danger" (click)="deleteAttribute(attribute)" [disabled]="busy()">\r
              Delete\r
            </button>\r
          </div>\r
        </div>\r
\r
        <div class="value-chips">\r
          @for (value of attribute.values; track value.id) {\r
            <span class="chip">\r
              {{ value.value }}\r
              @if (value.value_km) {\r
                <small>{{ value.value_km }}</small>\r
              }\r
              <button type="button" aria-label="Edit value" (click)="editValue(attribute, value)" [disabled]="busy()">\r
                <i class="bi bi-pencil"></i>\r
              </button>\r
              <button type="button" aria-label="Delete value" (click)="deleteValue(attribute, value)" [disabled]="busy()">\r
                <i class="bi bi-x-lg"></i>\r
              </button>\r
            </span>\r
          } @empty {\r
            <span class="muted">No values yet.</span>\r
          }\r
        </div>\r
\r
        <button type="button" class="small-button" (click)="addValue(attribute)" [disabled]="busy()">+ Add value</button>\r
      </section>\r
    }\r
  </div>\r
}`, styles: ["/* src/app/admin/admin-options/admin-options.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.new-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-left: auto;\n  padding: 0.6rem 1rem;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.attribute-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.attribute-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.1rem 1.3rem;\n}\n.attribute-head {\n  align-items: baseline;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.8rem;\n}\n.attribute-head h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.attribute-head h2 small {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 400;\n  margin-left: 0.4rem;\n}\n.head-actions {\n  display: flex;\n  gap: 0.8rem;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.value-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 0.9rem;\n}\n.chip {\n  align-items: center;\n  background: #eef1f5;\n  border-radius: 999px;\n  color: var(--ink);\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 600;\n  gap: 0.35rem;\n  padding: 0.3rem 0.4rem 0.3rem 0.8rem;\n}\n.chip small {\n  color: var(--muted);\n  font-weight: 400;\n}\n.chip button {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  font-size: 0.7rem;\n  padding: 0.15rem 0.25rem;\n}\n.chip button:hover {\n  color: var(--ink);\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.small-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.4rem 0.8rem;\n}\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n/*# sourceMappingURL=admin-options.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminOptions, { className: "AdminOptions", filePath: "src/app/admin/admin-options/admin-options.ts", lineNumber: 23 });
})();
export {
  AdminOptions
};
//# sourceMappingURL=chunk-6SU44OOM.js.map
