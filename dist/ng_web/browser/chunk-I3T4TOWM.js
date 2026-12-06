import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-YHKFRNDW.js";

// src/app/services/admin-customer.service.ts
var AdminCustomerService = class _AdminCustomerService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/customers (needs customers.view)
  list(filters = {}) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== void 0 && value !== null && value !== "") {
        params = params.set(key, String(value));
      }
    }
    return this.http.get(`${this.apiUrl}/admin/customers`, { params });
  }
  // GET /admin/customers/{id} (needs customers.view)
  get(id) {
    return this.http.get(`${this.apiUrl}/admin/customers/${id}`).pipe(map((response) => response.data));
  }
  // PATCH /admin/customers/{id}/status (needs customers.update).
  // Deactivating also signs the customer out everywhere.
  setActive(id, active) {
    return this.http.patch(`${this.apiUrl}/admin/customers/${id}/status`, { is_active: active }).pipe(map((response) => response.data));
  }
  static \u0275fac = function AdminCustomerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCustomerService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminCustomerService, factory: _AdminCustomerService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCustomerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AdminCustomerService
};
//# sourceMappingURL=chunk-I3T4TOWM.js.map
