// Loyalty points. Every number here is decided by the server; the browser only shows it.

export type LoyaltyTransactionType =
  | 'earned'
  | 'redeemed'
  | 'refunded'
  | 'reversed'
  | 'expired'
  | 'adjusted';

// Friendly words for the history table
export const LOYALTY_TYPE_LABELS: Record<LoyaltyTransactionType, string> = {
  earned: 'Earned',
  redeemed: 'Used',
  refunded: 'Given back',
  reversed: 'Taken back',
  expired: 'Expired',
  adjusted: 'Adjusted',
};

// GET /loyalty: the balance and the rules of the programme
export interface LoyaltyInfo {
  enabled: boolean;
  balance: number; // can be below 0 after a returned order
  earn_rate: number; // points per $1 spent
  point_value: number; // dollars per point, e.g. 0.01
  min_redeem: number; // the fewest points per order
  max_redeem_percent: number; // points pay at most this % of the goods
  expiry_months: number | null; // null = points never expire
}

// The "loyalty" part of GET /delivery/quote
export interface QuoteLoyalty {
  enabled: boolean;
  balance: number;
  min_redeem: number;
  max_points: number; // the most points this cart can use right now
  point_value: number;
  points: number; // the points used in this quote (0 = none)
  amount: number; // what those points are worth in dollars
}

// One row of the points history
export interface LoyaltyTransaction {
  id: number;
  type: LoyaltyTransactionType;
  points: number; // + added, - removed
  balance_after: number;
  note: string | null;
  order?: { id: number; order_number: string } | null;
  created_by?: string | null; // admin history only: who made a manual change
  expires_at: string | null;
  created_at: string;
}
