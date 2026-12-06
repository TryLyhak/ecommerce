import { PaginatedResponse } from './product.model';

export type ReviewStatus = 'pending' | 'approved' | 'hidden';

// One review, as the Laravel API returns it
export interface Review {
  id: number;
  rating: number; // 1 to 5
  title: string | null;
  comment: string | null;
  status: ReviewStatus;
  reviewer: string; // "Sok D." (the full name and email stay private)
  created_at: string;
}

// The numbers above the list of reviews
export interface ReviewSummary {
  average: number;
  count: number;
  distribution: Record<number, number>; // how many reviews each star level has
}

// GET /products/{slug}/reviews
export type ReviewListResponse = PaginatedResponse<Review> & {
  summary: ReviewSummary;
};

// GET /products/{id}/my-review
export interface MyReviewResponse {
  data: Review | null;
  has_purchased: boolean; // true when the customer has a delivered order with this product
}

// What the review form sends
export interface ReviewInput {
  rating: number;
  title: string | null;
  comment: string | null;
}

// Returned after writing or editing a review
export interface ReviewSavedResponse {
  message: string;
  data: Review;
}
