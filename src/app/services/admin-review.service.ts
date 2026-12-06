import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminReview,
  AdminReviewFilters,
  AdminReviewListResponse,
} from '../models/admin-review.model';
import { ReviewStatus } from '../models/review.model';

@Injectable({
  providedIn: 'root',
})
export class AdminReviewService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/reviews (needs reviews.moderate)
  list(filters: AdminReviewFilters = {}): Observable<AdminReviewListResponse> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<AdminReviewListResponse>(
      `${this.apiUrl}/admin/reviews`,
      { params },
    );
  }

  // PATCH /admin/reviews/{id}/status: approve, hide or set back to pending
  updateStatus(
    id: number,
    status: ReviewStatus,
  ): Observable<{ data: AdminReview }> {
    return this.http.patch<{ data: AdminReview }>(
      `${this.apiUrl}/admin/reviews/${id}/status`,
      { status },
    );
  }

  // DELETE /admin/reviews/{id}
  remove(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/admin/reviews/${id}`,
    );
  }
}
