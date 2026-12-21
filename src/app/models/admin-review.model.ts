import { PaginatedResponse } from './product.model';
import { ReviewStatus } from './review.model';

// One review as staff see it (with the reviewer's email and the product)
export interface AdminReview {
  id: number;
  rating: number;
  title: string | null;
  comment: string | null;
  status: ReviewStatus;
  reviewer: { id: number; name: string; email: string } | null; // null if the account was deleted
  product: { id: number; name: string; name_km: string | null; slug: string } | null;
  created_at: string;
  updated_at: string;
}

// How many reviews wait in each status (for the tabs)
export interface ReviewCounts {
  pending: number;
  approved: number;
  hidden: number;
}

// GET /admin/reviews
export type AdminReviewListResponse = PaginatedResponse<AdminReview> & {
  counts: ReviewCounts;
};

export interface AdminReviewFilters {
  status?: ReviewStatus | '';
  search?: string;
  page?: number;
  per_page?: number;
}
