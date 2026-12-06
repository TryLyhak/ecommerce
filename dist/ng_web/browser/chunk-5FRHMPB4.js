import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-JYSCMXH2.js";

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

export {
  AdminStaffService
};
//# sourceMappingURL=chunk-5FRHMPB4.js.map
