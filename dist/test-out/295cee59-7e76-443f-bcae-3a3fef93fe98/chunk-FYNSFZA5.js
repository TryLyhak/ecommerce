import {
  HttpClient,
  HttpParams,
  environment,
  init_environment,
  init_http
} from "./chunk-YM5LHGCA.js";
import {
  Injectable,
  __decorate,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  map
} from "./chunk-ZHB7FYOT.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/services/admin-order.service.ts
var AdminOrderService;
var init_admin_order_service = __esm({
  "src/app/services/admin-order.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    AdminOrderService = class AdminOrderService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /admin/orders (needs orders.view)
      list(filters = {}) {
        let params = new HttpParams();
        for (const [key, value] of Object.entries(filters)) {
          if (value !== void 0 && value !== null && value !== "") {
            params = params.set(key, String(value));
          }
        }
        return this.http.get(`${this.apiUrl}/admin/orders`, { params });
      }
      // GET /admin/orders/{id} (needs orders.view)
      get(id) {
        return this.http.get(`${this.apiUrl}/admin/orders/${id}`).pipe(map((response) => response.data));
      }
      // PATCH /admin/orders/{id}/status (needs orders.update_status, and orders.cancel to cancel)
      updateStatus(id, status, note) {
        return this.http.patch(`${this.apiUrl}/admin/orders/${id}/status`, {
          status,
          note: note || void 0
        }).pipe(map((response) => response.data));
      }
      // POST /admin/orders/{id}/payments/cod (needs payments.verify)
      recordCodPayment(id, amount, note) {
        return this.http.post(`${this.apiUrl}/admin/orders/${id}/payments/cod`, {
          amount,
          note: note || void 0
        }).pipe(map((response) => response.data));
      }
    };
    AdminOrderService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AdminOrderService);
  }
});

export {
  AdminOrderService,
  init_admin_order_service
};
//# sourceMappingURL=chunk-FYNSFZA5.js.map
