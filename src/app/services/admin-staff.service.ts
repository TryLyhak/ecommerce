import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse } from '../models/product.model';
import {
  RoleOverview,
  StaffFilters,
  StaffInput,
  StaffMember,
} from '../models/admin-staff.model';

@Injectable({
  providedIn: 'root',
})
export class AdminStaffService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/staff (needs staff.manage)
  list(filters: StaffFilters = {}): Observable<PaginatedResponse<StaffMember>> {
    let params = new HttpParams();

    // Only send filters that actually have a value ('0' is a real filter, so it is kept)
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<StaffMember>>(
      `${this.apiUrl}/admin/staff`,
      { params },
    );
  }

  // POST /admin/staff (needs staff.manage)
  create(input: StaffInput): Observable<StaffMember> {
    return this.http
      .post<{ data: StaffMember }>(`${this.apiUrl}/admin/staff`, input)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/staff/{id} (needs staff.manage). Only the fields you send are changed.
  update(id: number, input: StaffInput): Observable<StaffMember> {
    return this.http
      .patch<{ data: StaffMember }>(`${this.apiUrl}/admin/staff/${id}`, input)
      .pipe(map((response) => response.data));
  }

  // POST /admin/staff/{id}/reset-password (needs staff.manage). Signs the person out everywhere.
  resetPassword(id: number, password: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/admin/staff/${id}/reset-password`, {
      password,
    });
  }

  // GET /admin/roles (needs staff.manage)
  roles(): Observable<RoleOverview[]> {
    return this.http
      .get<{ data: RoleOverview[] }>(`${this.apiUrl}/admin/roles`)
      .pipe(map((response) => response.data));
  }
}
