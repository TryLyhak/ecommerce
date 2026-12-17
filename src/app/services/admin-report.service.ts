import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Report, ReportType } from '../models/admin-report.model';

export interface ReportRange {
  date_from?: string;
  date_to?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AdminReportService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/reports/{type} (needs reports.view). No range = the last 30 days.
  get(type: ReportType, range: ReportRange = {}): Observable<Report> {
    return this.http
      .get<{ data: Report }>(`${this.apiUrl}/admin/reports/${type}`, { params: this.params(range) })
      .pipe(map((response) => response.data));
  }

  // GET /admin/reports/{type}/export (needs reports.export): the whole report as a CSV file.
  // The server writes every export to the audit trail.
  export(type: ReportType, range: ReportRange = {}): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/admin/reports/${type}/export`, {
      params: this.params(range),
      responseType: 'blob',
    });
  }

  private params(range: ReportRange): HttpParams {
    let params = new HttpParams();
    if (range.date_from && range.date_to) {
      params = params.set('date_from', range.date_from).set('date_to', range.date_to);
    }
    return params;
  }
}
