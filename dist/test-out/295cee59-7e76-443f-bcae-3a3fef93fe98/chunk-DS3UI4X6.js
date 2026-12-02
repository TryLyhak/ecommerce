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
  init_operators,
  init_tslib_es6,
  inject,
  map
} from "./chunk-ZHB7FYOT.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/services/catalog.service.ts
var CatalogService;
var init_catalog_service = __esm({
  "src/app/services/catalog.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_operators();
    init_environment();
    CatalogService = class CatalogService2 {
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
    };
    CatalogService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], CatalogService);
  }
});

export {
  CatalogService,
  init_catalog_service
};
//# sourceMappingURL=chunk-DS3UI4X6.js.map
