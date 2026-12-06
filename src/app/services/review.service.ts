import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  MyReviewResponse,
  ReviewInput,
  ReviewListResponse,
  ReviewSavedResponse,
} from '../models/review.model';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // The approved reviews of a product (public)
  list(slug: string, page = 1): Observable<ReviewListResponse> {
    return this.http.get<ReviewListResponse>(
      `${this.apiUrl}/products/${slug}/reviews`,
      {
        params: { page },
      },
    );
  }

  // My own review of a product, and whether I have bought it (needs login)
  mine(productId: number): Observable<MyReviewResponse> {
    return this.http.get<MyReviewResponse>(
      `${this.apiUrl}/products/${productId}/my-review`,
    );
  }

  create(
    productId: number,
    input: ReviewInput,
  ): Observable<ReviewSavedResponse> {
    return this.http.post<ReviewSavedResponse>(
      `${this.apiUrl}/products/${productId}/reviews`,
      input,
    );
  }

  update(
    reviewId: number,
    input: ReviewInput,
  ): Observable<ReviewSavedResponse> {
    return this.http.patch<ReviewSavedResponse>(
      `${this.apiUrl}/reviews/${reviewId}`,
      input,
    );
  }

  remove(reviewId: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/reviews/${reviewId}`,
    );
  }
}
