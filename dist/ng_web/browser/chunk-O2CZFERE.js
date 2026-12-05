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

// src/app/services/catalog.service.ts
var CatalogService = class _CatalogService {
  http = inject(HttpClient);
  // The API address comes from the environment file, never hardcoded
  apiUrl = environment.apiUrl;
  // GET /products (with optional search, category, price filters, sorting, paging)
  getProducts(filters = {}) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== void 0 && value !== null && value !== "") {
        params = params.set(key, String(value));
      }
    }
    return this.http.get(`${this.apiUrl}/products`, { params });
  }
  // GET /products/{slug} (the product plus related products)
  getProduct(slug) {
    return this.http.get(`${this.apiUrl}/products/${slug}`);
  }
  // GET /categories (top-level categories with their children)
  getCategories() {
    return this.http.get(`${this.apiUrl}/categories`).pipe(map((response) => response.data));
  }
  static \u0275fac = function CatalogService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CatalogService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CatalogService, factory: _CatalogService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CatalogService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  CatalogService
};
//# sourceMappingURL=chunk-O2CZFERE.js.map
