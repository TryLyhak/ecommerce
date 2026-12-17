import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminPayment, AdminPaymentFilters } from '../models/admin-payment.model';
import { PaginatedResponse } from '../models/product.model';

// The list also says how many refunds still wait to be sent in the PayWay portal
export type AdminPaymentList = PaginatedResponse<AdminPayment> & {
  meta: PaginatedResponse<AdminPayment>['meta'] & { awaiting_refunds: number; open_flags: number };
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

  // POST /admin/payments/{id}/review (needs payments.verify): "checked, nothing else to do"
  review(id: number, note: string): Observable<AdminPayment> {
    return this.http
      .post<{ data: AdminPayment }>(`${this.apiUrl}/admin/payments/${id}/review`, { note })
      .pipe(map((response) => response.data));
  }

  // POST /admin/payments/{id}/confirm (needs payments.confirm_manual): accept it as paid by hand
  confirm(id: number, note: string): Observable<AdminPayment> {
    return this.http
      .post<{ data: AdminPayment }>(`${this.apiUrl}/admin/payments/${id}/confirm`, { note })
      .pipe(map((response) => response.data));
  }

  // POST /admin/payments/{id}/refund (needs payments.refund): refunds the money that arrived.
  // The answer is the order; the payment page loads the payment again afterwards.
  refund(id: number, reason: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/admin/payments/${id}/refund`, { reason });
  }

  // GET /admin/payments/{id} (needs payments.view): one payment with its provider diary
  get(id: number): Observable<AdminPayment> {
    return this.http
      .get<{ data: AdminPayment }>(`${this.apiUrl}/admin/payments/${id}`)
      .pipe(map((response) => response.data));
  }
}
