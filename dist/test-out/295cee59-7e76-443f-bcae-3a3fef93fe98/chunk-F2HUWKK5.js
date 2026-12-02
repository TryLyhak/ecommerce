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

// src/app/models/admin-product.model.ts
var PRODUCT_STATUS_LABELS;
var init_admin_product_model = __esm({
  "src/app/models/admin-product.model.ts"() {
    "use strict";
    PRODUCT_STATUS_LABELS = {
      draft: "Draft",
      active: "Active",
      archived: "Archived"
    };
  }
});

// src/app/services/admin-product.service.ts
var AdminProductService;
var init_admin_product_service = __esm({
  "src/app/services/admin-product.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    AdminProductService = class AdminProductService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /admin/products (needs products.view). Includes drafts and archived products.
      list(filters = {}) {
        let params = new HttpParams();
        for (const [key, value] of Object.entries(filters)) {
          if (value !== void 0 && value !== null && value !== "") {
            params = params.set(key, String(value));
          }
        }
        return this.http.get(`${this.apiUrl}/admin/products`, { params });
      }
      // GET /admin/products/{id} (needs products.view)
      get(id) {
        return this.http.get(`${this.apiUrl}/admin/products/${id}`).pipe(map((response) => response.data));
      }
      // POST /admin/products (needs products.create)
      create(input) {
        return this.http.post(`${this.apiUrl}/admin/products`, input).pipe(map((response) => response.data));
      }
      // PATCH /admin/products/{id} (needs products.update)
      update(id, input) {
        return this.http.patch(`${this.apiUrl}/admin/products/${id}`, input).pipe(map((response) => response.data));
      }
      // PATCH /admin/products/{id} with only the status (needs products.update)
      setStatus(id, status) {
        return this.http.patch(`${this.apiUrl}/admin/products/${id}`, { status }).pipe(map((response) => response.data));
      }
      // DELETE /admin/products/{id} (needs products.delete).
      // The server refuses with a 409 when the product is used in an order.
      remove(id) {
        return this.http.delete(`${this.apiUrl}/admin/products/${id}`);
      }
      // POST /admin/products/{id}/images (needs products.update).
      // Files are sent as a form (multipart), so the browser sets the right headers itself.
      uploadImages(productId, files, altText) {
        const body = new FormData();
        for (const file of files) {
          body.append("images[]", file);
        }
        if (altText) {
          body.append("alt_text", altText);
        }
        return this.http.post(`${this.apiUrl}/admin/products/${productId}/images`, body).pipe(map((response) => response.data));
      }
      // PATCH /admin/products/{id}/images/{imageId}/main (needs products.update).
      // Returns all the product's pictures, with the new main one marked.
      setMainImage(productId, imageId) {
        return this.http.patch(`${this.apiUrl}/admin/products/${productId}/images/${imageId}/main`, {}).pipe(map((response) => response.data));
      }
      // DELETE /admin/products/{id}/images/{imageId} (needs products.update)
      deleteImage(productId, imageId) {
        return this.http.delete(`${this.apiUrl}/admin/products/${productId}/images/${imageId}`);
      }
    };
    AdminProductService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AdminProductService);
  }
});

export {
  PRODUCT_STATUS_LABELS,
  init_admin_product_model,
  AdminProductService,
  init_admin_product_service
};
//# sourceMappingURL=chunk-F2HUWKK5.js.map
