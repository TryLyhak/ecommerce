import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse } from '../models/product.model';
import { OrderStatus } from '../models/order.model';
import { AdminOrder, AdminOrderFilters } from '../models/admin-order.model';

@Injectable({
  providedIn: 'root',
})
export class AdminOrderService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/orders (needs orders.view)
  list(
    filters: AdminOrderFilters = {},
  ): Observable<PaginatedResponse<AdminOrder>> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<AdminOrder>>(
      `${this.apiUrl}/admin/orders`,
      { params },
    );
  }

  // GET /admin/orders/{id} (needs orders.view)
  get(id: number): Observable<AdminOrder> {
    return this.http
      .get<{ data: AdminOrder }>(`${this.apiUrl}/admin/orders/${id}`)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/orders/{id}/status (needs orders.update_status, and orders.cancel to cancel)
  updateStatus(
    id: number,
    status: OrderStatus,
    note?: string,
  ): Observable<AdminOrder> {
    return this.http
      .patch<{ data: AdminOrder }>(`${this.apiUrl}/admin/orders/${id}/status`, {
        status,
        note: note || undefined,
      })
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/orders/{id}/return-request (needs orders.update_status). The customer sees the message.
  answerReturn(id: number, decision: 'approved' | 'refused', message: string): Observable<AdminOrder> {
    return this.http
      .patch<{ data: AdminOrder }>(`${this.apiUrl}/admin/orders/${id}/return-request`, { decision, message })
      .pipe(map((response) => response.data));
  }

  // POST /admin/orders/{id}/payments/cod (needs payments.verify)
  recordCodPayment(
    id: number,
    amount: number,
    note?: string,
  ): Observable<AdminOrder> {
    return this.http
      .post<{ data: AdminOrder }>(
        `${this.apiUrl}/admin/orders/${id}/payments/cod`,
        {
          amount,
          note: note || undefined,
        },
      )
      .pipe(map((response) => response.data));
  }

  // POST /admin/payments/{id}/refund (needs payments.refund). Always the full payment.
  // restock: undefined = the server's default for the order's status.
  refundPayment(paymentId: number, reason: string, restock?: boolean): Observable<AdminOrder> {
    return this.http
      .post<{ data: AdminOrder }>(`${this.apiUrl}/admin/payments/${paymentId}/refund`, { reason, restock })
      .pipe(map((response) => response.data));
  }

  // POST /admin/payments/{id}/refund/complete: the PayWay refund was sent by hand in the portal
  completeRefund(paymentId: number, portalReference: string, note: string): Observable<AdminOrder> {
    return this.http
      .post<{ data: AdminOrder }>(`${this.apiUrl}/admin/payments/${paymentId}/refund/complete`, {
        portal_reference: portalReference || undefined,
        note: note || undefined,
      })
      .pipe(map((response) => response.data));
  }
}
