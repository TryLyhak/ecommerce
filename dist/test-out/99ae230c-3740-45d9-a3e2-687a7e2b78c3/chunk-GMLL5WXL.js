import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-LKI2KIQF.js";
import {
  init_toast,
  require_sweetalert2_all,
  showToast
} from "./chunk-A2JB6WHQ.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-EVNE7OCY.js";
import {
  HttpClient,
  HttpErrorResponse,
  environment,
  init_environment,
  init_http
} from "./chunk-CJNXAFKA.js";
import {
  Component,
  Injectable,
  __decorate,
  finalize,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  map,
  signal
} from "./chunk-MNWI47MZ.js";
import {
  __esm,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-delivery\admin-delivery.html
var admin_delivery_default;
var init_admin_delivery = __esm({
  "angular:jit:template:src\\app\\admin\\admin-delivery\\admin-delivery.html"() {
    admin_delivery_default = `<div class="page-heading">\r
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
}`;
  }
});

// angular:jit:style:src\app\admin\admin-delivery\admin-delivery.css
var admin_delivery_default2;
var init_admin_delivery2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-delivery\\admin-delivery.css"() {
    admin_delivery_default2 = "/* src/app/admin/admin-delivery/admin-delivery.css */\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0 0 0.4rem;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 640px;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.zone-list {\n  display: grid;\n  gap: 1.25rem;\n}\n.zone-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.zone-card.off {\n  background: #fbfaf7;\n}\n.zone-top {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.9rem;\n}\n.zone-top h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  margin: 0;\n}\n.muted {\n  color: var(--muted);\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n.province-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  margin-bottom: 1.1rem;\n}\n.chip {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.72rem;\n  padding: 0.2rem 0.6rem;\n}\n.form-grid {\n  align-items: start;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-grid label > span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input[type=number] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n}\n.form-grid input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row !important;\n  gap: 0.5rem !important;\n  grid-column: 1 / -1;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink) !important;\n  font-size: 0.88rem !important;\n  letter-spacing: 0 !important;\n  text-transform: none !important;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.1rem;\n}\n.save-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.65rem 1.2rem;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.save-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-delivery.css.map */\n";
  }
});

// src/app/services/admin-delivery.service.ts
var AdminDeliveryService;
var init_admin_delivery_service = __esm({
  "src/app/services/admin-delivery.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    AdminDeliveryService = class AdminDeliveryService2 {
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
    };
    AdminDeliveryService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AdminDeliveryService);
  }
});

// src/app/admin/admin-delivery/admin-delivery.ts
var import_sweetalert2, AdminDelivery;
var init_admin_delivery3 = __esm({
  "src/app/admin/admin-delivery/admin-delivery.ts"() {
    init_tslib_es6();
    init_admin_delivery();
    init_admin_delivery2();
    init_http();
    init_core();
    init_forms();
    init_esm();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_admin_delivery_service();
    init_api_error();
    init_toast();
    AdminDelivery = class AdminDelivery2 {
      deliveryService = inject(AdminDeliveryService);
      // Signals: the template updates automatically when they change
      zones = signal([]);
      forms = signal({});
      loading = signal(true);
      errorMessage = signal("");
      savingId = signal(null);
      serverErrors = signal({});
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
    };
    AdminDelivery = __decorate([
      Component({
        selector: "app-admin-delivery",
        imports: [ReactiveFormsModule],
        template: admin_delivery_default,
        styles: [admin_delivery_default2]
      })
    ], AdminDelivery);
  }
});
init_admin_delivery3();
export {
  AdminDelivery
};
//# sourceMappingURL=chunk-GMLL5WXL.js.map
