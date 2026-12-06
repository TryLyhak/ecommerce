import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse } from '../models/product.model';
import { AuditEntry, AuditFilters } from '../models/admin-audit.model';

@Injectable({
  providedIn: 'root',
})
export class AdminAuditService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/audit-logs (needs audit.view). Read-only: entries can never be changed.
  list(filters: AuditFilters = {}): Observable<PaginatedResponse<AuditEntry>> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<AuditEntry>>(
      `${this.apiUrl}/admin/audit-logs`,
      { params },
    );
  }
}
