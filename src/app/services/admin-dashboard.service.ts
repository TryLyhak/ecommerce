import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Dashboard } from '../models/admin-dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class AdminDashboardService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/dashboard (needs reports.view)
  get(): Observable<Dashboard> {
    return this.http
      .get<{ data: Dashboard }>(`${this.apiUrl}/admin/dashboard`)
      .pipe(map((response) => response.data));
  }
}
