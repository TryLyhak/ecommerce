export type CouponType = 'percent' | 'fixed';

// One word for the state of a coupon (worked out by the server)
export type CouponStatus =
  | 'active'
  | 'inactive'
  | 'scheduled'
  | 'expired'
  | 'used_up';

export const COUPON_STATUS_LABELS: Record<CouponStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  scheduled: 'Scheduled',
  expired: 'Expired',
  used_up: 'Fully used',
};

// A coupon as the admin API returns it
export interface AdminCoupon {
  id: number;
  code: string;
  description: string | null;
  type: CouponType;
  value: number; // 10 means 10% (percent) or $10 (fixed)
  min_subtotal: number | null;
  max_discount: number | null; // upper limit of a percent discount
  starts_at: string | null;
  expires_at: string | null;
  usage_limit: number | null;
  per_customer_limit: number | null;
  is_active: boolean;
  status: CouponStatus;
  used_count: number; // uses that still stand (cancelled orders give theirs back)
  created_at: string;
}

// What the form sends. The code can only be set when creating.
export interface CouponInput {
  code?: string;
  description: string | null;
  type: CouponType;
  value: number;
  min_subtotal: number | null;
  max_discount: number | null;
  starts_at: string | null;
  expires_at: string | null;
  usage_limit: number | null;
  per_customer_limit: number | null;
  is_active: boolean;
}

export interface CouponFilters {
  search?: string;
  status?: string;
  page?: number;
}
