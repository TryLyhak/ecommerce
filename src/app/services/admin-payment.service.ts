import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminPayment, AdminPaymentFilters } from '../models/admin-payment.model';
import { PaginatedResponse } from '../models/product.model';

// The list also says how many refunds still wait to be sent in the PayWay portal
export type AdminPaymentList = PaginatedResponse<AdminPayment> & {
  meta: PaginatedResponse<AdminPayment>['meta'] & { awaiting_refunds: number };
};

@Injectable({
  providedIn: 'root',
})
export class AdminPaymentService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/payments (needs payments.view). The newest first.
  list(filters: AdminPaymentFilters = {}): Observable<AdminPaymentList> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<AdminPaymentList>(`${this.apiUrl}/admin/payments`, { params });
  }

  // GET /admin/payments/{id} (needs payments.view): one payment with its provider diary
  get(id: number): Observable<AdminPayment> {
    return this.http
      .get<{ data: AdminPayment }>(`${this.apiUrl}/admin/payments/${id}`)
      .pipe(map((response) => response.data));
  }
}
