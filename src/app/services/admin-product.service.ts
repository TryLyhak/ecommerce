import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse, ProductImage, ProductSpec } from '../models/product.model';
import {
  AdminProduct,
  AdminProductFilters,
  AdminProductInput,
  ProductStatus,
} from '../models/admin-product.model';

@Injectable({
  providedIn: 'root',
})
export class AdminProductService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/products (needs products.view). Includes drafts and archived products.
  list(
    filters: AdminProductFilters = {},
  ): Observable<PaginatedResponse<AdminProduct>> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<AdminProduct>>(
      `${this.apiUrl}/admin/products`,
      { params },
    );
  }

  // GET /admin/products/{id} (needs products.view)
  get(id: number): Observable<AdminProduct> {
    return this.http
      .get<{ data: AdminProduct }>(`${this.apiUrl}/admin/products/${id}`)
      .pipe(map((response) => response.data));
  }

  // POST /admin/products (needs products.create)
  create(input: AdminProductInput): Observable<AdminProduct> {
    return this.http
      .post<{ data: AdminProduct }>(`${this.apiUrl}/admin/products`, input)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/products/{id} (needs products.update)
  update(
    id: number,
    input: Partial<AdminProductInput>,
  ): Observable<AdminProduct> {
    return this.http
      .patch<{
        data: AdminProduct;
      }>(`${this.apiUrl}/admin/products/${id}`, input)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/products/{id} with only the status (needs products.update)
  setStatus(id: number, status: ProductStatus): Observable<AdminProduct> {
    return this.http
      .patch<{
        data: AdminProduct;
      }>(`${this.apiUrl}/admin/products/${id}`, { status })
      .pipe(map((response) => response.data));
  }

  // DELETE /admin/products/{id} (needs products.delete).
  // The server refuses with a 409 when the product is used in an order.
  // GET /admin/products/{id}/specs: the specifications, in order (needs products.update)
  getSpecs(id: number): Observable<ProductSpec[]> {
    return this.http
      .get<{ data: ProductSpec[] }>(`${this.apiUrl}/admin/products/${id}/specs`)
      .pipe(map((response) => response.data));
  }

  // PUT /admin/products/{id}/specs: the whole list (at most 30) replaces the old one
  saveSpecs(id: number, specs: ProductSpec[]): Observable<ProductSpec[]> {
    return this.http
      .put<{ data: ProductSpec[] }>(`${this.apiUrl}/admin/products/${id}/specs`, { specs })
      .pipe(map((response) => response.data));
  }

  remove(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/admin/products/${id}`);
  }

  // POST /admin/products/{id}/images (needs products.update).
  // Files are sent as a form (multipart), so the browser sets the right headers itself.
  uploadImages(
    productId: number,
    files: File[],
    altText?: string,
  ): Observable<ProductImage[]> {
    const body = new FormData();
    for (const file of files) {
      body.append('images[]', file);
    }
    if (altText) {
      body.append('alt_text', altText);
    }

    return this.http
      .post<{
        data: ProductImage[];
      }>(`${this.apiUrl}/admin/products/${productId}/images`, body)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/products/{id}/images/{imageId}/main (needs products.update).
  // Returns all the product's pictures, with the new main one marked.
  setMainImage(productId: number, imageId: number): Observable<ProductImage[]> {
    return this.http
      .patch<{
        data: ProductImage[];
      }>(`${this.apiUrl}/admin/products/${productId}/images/${imageId}/main`, {})
      .pipe(map((response) => response.data));
  }

  // DELETE /admin/products/{id}/images/{imageId} (needs products.update)
  deleteImage(productId: number, imageId: number): Observable<unknown> {
    return this.http.delete(
      `${this.apiUrl}/admin/products/${productId}/images/${imageId}`,
    );
  }
}
