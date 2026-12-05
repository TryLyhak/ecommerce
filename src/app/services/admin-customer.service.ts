import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse } from '../models/product.model';
import {
  AdminCustomer,
  AdminCustomerFilters,
  AdminCustomerProfile,
} from '../models/admin-customer.model';

@Injectable({
  providedIn: 'root',
})
export class AdminCustomerService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/customers (needs customers.view)
  list(
    filters: AdminCustomerFilters = {},
  ): Observable<PaginatedResponse<AdminCustomer>> {
    let params = new HttpParams();

    // Only send filters that actually have a value ('0' is a real filter, so it is kept)
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<AdminCustomer>>(
      `${this.apiUrl}/admin/customers`,
      { params },
    );
  }

  // GET /admin/customers/{id} (needs customers.view)
  get(id: number): Observable<AdminCustomerProfile> {
    return this.http
      .get<{
        data: AdminCustomerProfile;
      }>(`${this.apiUrl}/admin/customers/${id}`)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/customers/{id}/status (needs customers.update).
  // Deactivating also signs the customer out everywhere.
  setActive(id: number, active: boolean): Observable<AdminCustomer> {
    return this.http
      .patch<{
        data: AdminCustomer;
      }>(`${this.apiUrl}/admin/customers/${id}/status`, { is_active: active })
      .pipe(map((response) => response.data));
  }
}
