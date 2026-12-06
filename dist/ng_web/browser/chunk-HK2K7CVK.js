import {
  HttpClient,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-VV3H4HI4.js";

// src/app/services/admin-variant.service.ts
var AdminVariantService = class _AdminVariantService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // ---- The option library (needs products.update) ----
  listAttributes() {
    return this.http.get(`${this.apiUrl}/admin/attributes`).pipe(map((response) => response.data));
  }
  createAttribute(input) {
    return this.http.post(`${this.apiUrl}/admin/attributes`, input);
  }
  updateAttribute(id, input) {
    return this.http.patch(`${this.apiUrl}/admin/attributes/${id}`, input);
  }
  deleteAttribute(id) {
    return this.http.delete(`${this.apiUrl}/admin/attributes/${id}`);
  }
  createValue(attributeId, input) {
    return this.http.post(`${this.apiUrl}/admin/attributes/${attributeId}/values`, input);
  }
  updateValue(attributeId, valueId, input) {
    return this.http.patch(`${this.apiUrl}/admin/attributes/${attributeId}/values/${valueId}`, input);
  }
  deleteValue(attributeId, valueId) {
    return this.http.delete(`${this.apiUrl}/admin/attributes/${attributeId}/values/${valueId}`);
  }
  // ---- The variants of one product (needs products.update) ----
  listVariants(productId) {
    return this.http.get(`${this.apiUrl}/admin/products/${productId}/variants`).pipe(map((response) => response.data));
  }
  createVariant(productId, input) {
    return this.http.post(`${this.apiUrl}/admin/products/${productId}/variants`, input);
  }
  updateVariant(productId, variantId, input) {
    return this.http.patch(`${this.apiUrl}/admin/products/${productId}/variants/${variantId}`, input);
  }
  // The answer says whether the product still has variants (false after deleting the last one)
  deleteVariant(productId, variantId) {
    return this.http.delete(`${this.apiUrl}/admin/products/${productId}/variants/${variantId}`);
  }
  static \u0275fac = function AdminVariantService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminVariantService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminVariantService, factory: _AdminVariantService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminVariantService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AdminVariantService
};
//# sourceMappingURL=chunk-HK2K7CVK.js.map
