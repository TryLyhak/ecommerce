import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminCoupon,
  CouponFilters,
  CouponInput,
} from '../models/admin-coupon.model';
import { PaginatedResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class AdminCouponService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/coupons (needs promotions.manage)
  list(
    filters: CouponFilters = {},
  ): Observable<PaginatedResponse<AdminCoupon>> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    params = params.set('page', filters.page ?? 1);

    return this.http.get<PaginatedResponse<AdminCoupon>>(
      `${this.apiUrl}/admin/coupons`,
      { params },
    );
  }

  create(input: CouponInput): Observable<AdminCoupon> {
    return this.http
      .post<{ data: AdminCoupon }>(`${this.apiUrl}/admin/coupons`, input)
      .pipe(map((response) => response.data));
  }

  update(id: number, input: CouponInput): Observable<AdminCoupon> {
    return this.http
      .patch<{ data: AdminCoupon }>(`${this.apiUrl}/admin/coupons/${id}`, input)
      .pipe(map((response) => response.data));
  }

  // Refused with a 409 when orders have used the coupon
  remove(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/admin/coupons/${id}`,
    );
  }
}
