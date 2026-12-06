import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminVariant,
  AdminVariantInput,
  AttributeValueItem,
  ProductAttribute,
} from '../models/admin-variant.model';

@Injectable({
  providedIn: 'root',
})
export class AdminVariantService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // ---- The option library (needs products.update) ----

  listAttributes(): Observable<ProductAttribute[]> {
    return this.http
      .get<{ data: ProductAttribute[] }>(`${this.apiUrl}/admin/attributes`)
      .pipe(map((response) => response.data));
  }

  createAttribute(input: {
    name: string;
    name_km: string | null;
  }): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/admin/attributes`, input);
  }

  updateAttribute(
    id: number,
    input: { name: string; name_km: string | null },
  ): Observable<unknown> {
    return this.http.patch(`${this.apiUrl}/admin/attributes/${id}`, input);
  }

  deleteAttribute(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/admin/attributes/${id}`);
  }

  createValue(
    attributeId: number,
    input: { value: string; value_km: string | null },
  ): Observable<unknown> {
    return this.http.post(
      `${this.apiUrl}/admin/attributes/${attributeId}/values`,
      input,
    );
  }

  updateValue(
    attributeId: number,
    valueId: number,
    input: { value: string; value_km: string | null },
  ): Observable<AttributeValueItem | unknown> {
    return this.http.patch(
      `${this.apiUrl}/admin/attributes/${attributeId}/values/${valueId}`,
      input,
    );
  }

  deleteValue(attributeId: number, valueId: number): Observable<unknown> {
    return this.http.delete(
      `${this.apiUrl}/admin/attributes/${attributeId}/values/${valueId}`,
    );
  }

  // ---- The variants of one product (needs products.update) ----

  listVariants(productId: number): Observable<AdminVariant[]> {
    return this.http
      .get<{
        data: AdminVariant[];
      }>(`${this.apiUrl}/admin/products/${productId}/variants`)
      .pipe(map((response) => response.data));
  }

  createVariant(
    productId: number,
    input: AdminVariantInput,
  ): Observable<unknown> {
    return this.http.post(
      `${this.apiUrl}/admin/products/${productId}/variants`,
      input,
    );
  }

  updateVariant(
    productId: number,
    variantId: number,
    input: AdminVariantInput,
  ): Observable<unknown> {
    return this.http.patch(
      `${this.apiUrl}/admin/products/${productId}/variants/${variantId}`,
      input,
    );
  }

  // The answer says whether the product still has variants (false after deleting the last one)
  deleteVariant(
    productId: number,
    variantId: number,
  ): Observable<{ message: string; has_variants: boolean }> {
    return this.http.delete<{ message: string; has_variants: boolean }>(
      `${this.apiUrl}/admin/products/${productId}/variants/${variantId}`,
    );
  }
}
