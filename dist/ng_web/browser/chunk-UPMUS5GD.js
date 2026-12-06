import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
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
  HttpClient,
  HttpErrorResponse,
  Injectable,
  __spreadProps,
  __spreadValues,
  __toESM,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-delivery/admin-delivery.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());

// src/app/services/admin-delivery.service.ts
var AdminDeliveryService = class _AdminDeliveryService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/delivery-zones (needs settings.manage). Includes zones that are switched off.
  list() {
    return this.http.get(`${this.apiUrl}/admin/delivery-zones`).pipe(map((response) => response.data));
  }
  // PATCH /admin/delivery-zones/{id} (needs settings.manage)
  update(id, input) {
    return this.http.patch(`${this.apiUrl}/admin/delivery-zones/${id}`, input).pipe(map((response) => response.data));
  }
  static \u0275fac = function AdminDeliveryService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDeliveryService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminDeliveryService, factory: _AdminDeliveryService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDeliveryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-delivery/admin-delivery.ts
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item.id;
function AdminDelivery_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Loading the zones...");
    \u0275\u0275elementEnd();
  }
}
function AdminDelivery_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function AdminDelivery_Conditional_7_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const zone_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(zone_r3.name_km);
  }
}
function AdminDelivery_Conditional_7_For_2_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const province_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(province_r4);
  }
}
function AdminDelivery_Conditional_7_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const zone_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor(zone_r3, "fee"));
  }
}
function AdminDelivery_Conditional_7_For_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const zone_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorFor(zone_r3, "free_delivery_min"));
  }
}
function AdminDelivery_Conditional_7_For_2_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function AdminDelivery_Conditional_7_For_2_Conditional_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const zone_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.reset(zone_r3));
    });
    \u0275\u0275text(1, " Undo ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.savingId() !== null);
  }
}
function AdminDelivery_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 6)(1, "div", 7)(2, "div")(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AdminDelivery_Conditional_7_For_2_Conditional_5_Template, 2, 1, "small", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 9);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 10);
    \u0275\u0275repeaterCreate(9, AdminDelivery_Conditional_7_For_2_For_10_Template, 2, 1, "span", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "form", 12);
    \u0275\u0275listener("ngSubmit", function AdminDelivery_Conditional_7_For_2_Template_form_ngSubmit_11_listener() {
      const zone_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.save(zone_r3));
    });
    \u0275\u0275elementStart(12, "div", 13)(13, "label")(14, "span");
    \u0275\u0275text(15, "Delivery fee ($)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 14);
    \u0275\u0275conditionalCreate(17, AdminDelivery_Conditional_7_For_2_Conditional_17_Template, 2, 1, "small", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "label")(19, "span");
    \u0275\u0275text(20, "Free delivery from ($)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 16);
    \u0275\u0275elementStart(22, "small", 17);
    \u0275\u0275text(23, 'Leave empty for "never free". 0 means always free.');
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(24, AdminDelivery_Conditional_7_For_2_Conditional_24_Template, 2, 1, "small", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "label", 18);
    \u0275\u0275element(26, "input", 19);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28, "We deliver to this zone");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 20)(30, "button", 21);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(32, AdminDelivery_Conditional_7_For_2_Conditional_32_Template, 2, 1, "button", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const zone_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("off", !zone_r3.is_active);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(zone_r3.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(zone_r3.name_km ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("state-off", !zone_r3.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", zone_r3.is_active ? "Active" : "Switched off", " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(zone_r3.provinces ?? \u0275\u0275pureFunction0(13, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r0.forms()[zone_r3.id]);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.errorFor(zone_r3, "fee") ? 17 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r0.errorFor(zone_r3, "free_delivery_min") ? 24 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r0.savingId() !== null || ctx_r0.forms()[zone_r3.id].pristine);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.savingId() === zone_r3.id ? "Saving..." : "Save changes", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.forms()[zone_r3.id].dirty ? 32 : -1);
  }
}
function AdminDelivery_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, AdminDelivery_Conditional_7_For_2_Template, 33, 14, "section", 5, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.zones());
  }
}
var AdminDelivery = class _AdminDelivery {
  deliveryService = inject(AdminDeliveryService);
  // Signals: the template updates automatically when they change
  zones = signal([], ...ngDevMode ? [{ debugName: "zones" }] : []);
  forms = signal({}, ...ngDevMode ? [{ debugName: "forms" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  savingId = signal(null, ...ngDevMode ? [{ debugName: "savingId" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.errorMessage.set("");
    this.deliveryService.list().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (zones) => {
        this.zones.set(zones);
        const forms = {};
        for (const zone of zones) {
          forms[zone.id] = this.buildForm(zone);
        }
        this.forms.set(forms);
      },
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  buildForm(zone) {
    return new FormGroup({
      fee: new FormControl(zone.fee, [
        Validators.required,
        Validators.min(0),
        Validators.max(9999)
      ]),
      // Empty means "delivery is never free"
      free_delivery_min: new FormControl(zone.free_delivery_min, [Validators.min(0), Validators.max(99999999)]),
      is_active: new FormControl(zone.is_active, {
        nonNullable: true
      })
    });
  }
  // The message to show under a field of a zone (the server's first, then our own checks)
  errorFor(zone, field) {
    const server = this.serverErrors()[zone.id]?.[field]?.[0];
    if (server) {
      return server;
    }
    const control = this.forms()[zone.id].controls[field];
    if (!control.touched || !control.errors) {
      return "";
    }
    if (control.errors["required"])
      return "Please enter a fee.";
    if (control.errors["min"])
      return "The value cannot be negative.";
    if (control.errors["max"])
      return "The value is too high.";
    return "Please check this value.";
  }
  // Put the zone's saved values back into its form
  reset(zone) {
    this.forms()[zone.id].reset({
      fee: zone.fee,
      free_delivery_min: zone.free_delivery_min,
      is_active: zone.is_active
    });
    this.serverErrors.update((errors) => __spreadProps(__spreadValues({}, errors), { [zone.id]: {} }));
  }
  save(zone) {
    const form = this.forms()[zone.id];
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }
    const value = form.getRawValue();
    if (zone.is_active && !value.is_active) {
      import_sweetalert2.default.fire({
        title: `Switch off ${zone.name}?`,
        text: "Customers in these provinces will not be able to check out until you switch it back on.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        confirmButtonText: "Yes, switch it off"
      }).then((result) => {
        if (result.isConfirmed) {
          this.send(zone);
        }
      });
      return;
    }
    this.send(zone);
  }
  send(zone) {
    const form = this.forms()[zone.id];
    const value = form.getRawValue();
    this.savingId.set(zone.id);
    this.serverErrors.update((errors) => __spreadProps(__spreadValues({}, errors), { [zone.id]: {} }));
    this.deliveryService.update(zone.id, {
      fee: value.fee,
      free_delivery_min: value.free_delivery_min,
      is_active: value.is_active
    }).pipe(finalize(() => this.savingId.set(null))).subscribe({
      next: (updated) => {
        this.zones.update((zones) => zones.map((item) => item.id === updated.id ? updated : item));
        this.reset(updated);
        showToast("success", `${updated.name} saved`);
      },
      error: (err) => {
        if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
          this.serverErrors.update((errors) => __spreadProps(__spreadValues({}, errors), {
            [zone.id]: err.error.errors
          }));
        } else {
          showToast("error", apiErrorMessage(err));
        }
      }
    });
  }
  static \u0275fac = function AdminDelivery_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDelivery)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDelivery, selectors: [["app-admin-delivery"]], decls: 8, vars: 1, consts: [[1, "page-heading"], [1, "intro"], [1, "state-text"], [1, "state-text", "error"], [1, "zone-list"], [1, "zone-card", 3, "off"], [1, "zone-card"], [1, "zone-top"], [1, "muted"], [1, "state-badge"], [1, "province-chips"], [1, "chip"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "fee"], [1, "field-error"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "free_delivery_min", "placeholder", "Never free"], [1, "hint"], [1, "check-row"], ["type", "checkbox", "formControlName", "is_active"], [1, "form-actions"], ["type", "submit", 1, "save-button", 3, "disabled"], ["type", "button", 1, "ghost-button", 3, "disabled"], ["type", "button", 1, "ghost-button", 3, "click", "disabled"]], template: function AdminDelivery_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h1");
      \u0275\u0275text(2, "Delivery fees");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(3, "p", 1);
      \u0275\u0275text(4, " The delivery fee is worked out by the server from the customer's province. Changes apply to new orders at once. Orders that were already placed keep the fee they had.\n");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, AdminDelivery_Conditional_5_Template, 2, 0, "p", 2)(6, AdminDelivery_Conditional_6_Template, 2, 1, "p", 3)(7, AdminDelivery_Conditional_7_Template, 3, 0, "div", 4);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading() ? 5 : ctx.errorMessage() ? 6 : 7);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], styles: ["\n\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0 0 0.4rem;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 640px;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.zone-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.zone-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.zone-card.off[_ngcontent-%COMP%] {\n  background: #fbfaf7;\n}\n.zone-top[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.9rem;\n}\n.zone-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.state-badge[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.state-badge.state-off[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.province-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin-bottom: 1.1rem;\n}\n.chip[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.72rem;\n  padding: 0.2rem 0.6rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid[_ngcontent-%COMP%]   input[type=number][_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row[_ngcontent-%COMP%] {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  grid-column: 1 / -1;\n}\n.check-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.1rem;\n}\n.save-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.65rem 1.2rem;\n}\n.save-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.ghost-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n@media (max-width: 767px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-delivery.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDelivery, [{
    type: Component,
    args: [{ selector: "app-admin-delivery", imports: [ReactiveFormsModule], template: `<div class="page-heading">\r
  <h1>Delivery fees</h1>\r
</div>\r
<p class="intro">\r
  The delivery fee is worked out by the server from the customer's province. Changes apply to new orders at once.\r
  Orders that were already placed keep the fee they had.\r
</p>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading the zones...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else {\r
  <div class="zone-list">\r
    @for (zone of zones(); track zone.id) {\r
      <section class="zone-card" [class.off]="!zone.is_active">\r
        <div class="zone-top">\r
          <div>\r
            <h2>{{ zone.name }}</h2>\r
            @if (zone.name_km) {\r
              <small class="muted">{{ zone.name_km }}</small>\r
            }\r
          </div>\r
          <span class="state-badge" [class.state-off]="!zone.is_active">\r
            {{ zone.is_active ? 'Active' : 'Switched off' }}\r
          </span>\r
        </div>\r
\r
        <div class="province-chips">\r
          @for (province of zone.provinces ?? []; track province) {\r
            <span class="chip">{{ province }}</span>\r
          }\r
        </div>\r
\r
        <form [formGroup]="forms()[zone.id]" (ngSubmit)="save(zone)" novalidate>\r
          <div class="form-grid">\r
            <label>\r
              <span>Delivery fee ($)</span>\r
              <input type="number" min="0" step="0.01" formControlName="fee" />\r
              @if (errorFor(zone, 'fee')) {\r
                <small class="field-error">{{ errorFor(zone, 'fee') }}</small>\r
              }\r
            </label>\r
\r
            <label>\r
              <span>Free delivery from ($)</span>\r
              <input type="number" min="0" step="0.01" formControlName="free_delivery_min" placeholder="Never free" />\r
              <small class="hint">Leave empty for "never free". 0 means always free.</small>\r
              @if (errorFor(zone, 'free_delivery_min')) {\r
                <small class="field-error">{{ errorFor(zone, 'free_delivery_min') }}</small>\r
              }\r
            </label>\r
\r
            <label class="check-row">\r
              <input type="checkbox" formControlName="is_active" />\r
              <span>We deliver to this zone</span>\r
            </label>\r
          </div>\r
\r
          <div class="form-actions">\r
            <button\r
              type="submit"\r
              class="save-button"\r
              [disabled]="savingId() !== null || forms()[zone.id].pristine"\r
            >\r
              {{ savingId() === zone.id ? 'Saving...' : 'Save changes' }}\r
            </button>\r
            @if (forms()[zone.id].dirty) {\r
              <button type="button" class="ghost-button" (click)="reset(zone)" [disabled]="savingId() !== null">\r
                Undo\r
              </button>\r
            }\r
          </div>\r
        </form>\r
      </section>\r
    }\r
  </div>\r
}`, styles: ["/* src/app/admin/admin-delivery/admin-delivery.css */\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0 0 0.4rem;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 640px;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.zone-list {\n  display: grid;\n  gap: 1.25rem;\n}\n.zone-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.zone-card.off {\n  background: #fbfaf7;\n}\n.zone-top {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.9rem;\n}\n.zone-top h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.muted {\n  color: var(--muted);\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n.province-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin-bottom: 1.1rem;\n}\n.chip {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.72rem;\n  padding: 0.2rem 0.6rem;\n}\n.form-grid {\n  align-items: start;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input[type=number] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  grid-column: 1 / -1;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.1rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.65rem 1.2rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-delivery.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDelivery, { className: "AdminDelivery", filePath: "src/app/admin/admin-delivery/admin-delivery.ts", lineNumber: 29 });
})();
export {
  AdminDelivery
};
//# sourceMappingURL=chunk-UPMUS5GD.js.map
