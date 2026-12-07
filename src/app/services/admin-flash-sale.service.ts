import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminFlashSale,
  FlashSaleFilters,
  FlashSaleInput,
} from '../models/admin-flash-sale.model';
import { PaginatedResponse } from '../models/product.model';

// All admin calls for flash sales (they need the promotions.manage permission)
@Injectable({
  providedIn: 'root',
})
export class AdminFlashSaleService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/flash-sales?search=...&status=live
  list(
    filters: FlashSaleFilters = {},
  ): Observable<PaginatedResponse<AdminFlashSale>> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    params = params.set('page', filters.page ?? 1);

    return this.http.get<PaginatedResponse<AdminFlashSale>>(
      `${this.apiUrl}/admin/flash-sales`,
      { params },
    );
  }

  // One sale with its products (the list does not include them)
  get(id: number): Observable<AdminFlashSale> {
    return this.http
      .get<{ data: AdminFlashSale }>(`${this.apiUrl}/admin/flash-sales/${id}`)
      .pipe(map((response) => response.data));
  }

  create(input: FlashSaleInput): Observable<AdminFlashSale> {
    return this.http
      .post<{ data: AdminFlashSale }>(`${this.apiUrl}/admin/flash-sales`, input)
      .pipe(map((response) => response.data));
  }

  // The server accepts only the fields that change, e.g. { is_active: false }
  update(
    id: number,
    input: Partial<FlashSaleInput>,
  ): Observable<AdminFlashSale> {
    return this.http
      .patch<{ data: AdminFlashSale }>(
        `${this.apiUrl}/admin/flash-sales/${id}`,
        input,
      )
      .pipe(map((response) => response.data));
  }

  // Refused with a 409 when orders were placed at this sale's prices
  remove(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/admin/flash-sales/${id}`,
    );
  }
}
