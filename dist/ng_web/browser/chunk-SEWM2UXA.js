import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-6U52LOEE.js";

// src/app/services/admin-order.service.ts
var AdminOrderService = class _AdminOrderService {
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
  static \u0275fac = function AdminOrderService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminOrderService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminOrderService, factory: _AdminOrderService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminOrderService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AdminOrderService
};
//# sourceMappingURL=chunk-SEWM2UXA.js.map
