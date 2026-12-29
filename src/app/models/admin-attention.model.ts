// GET /admin/attention-counts: work that waits for the staff.
// A count that is missing means "this person may not see it" (that is not the same as 0).
export interface AttentionCounts {
  orders?: number; // new orders to handle
  payments?: number; // flagged payments and refunds still to send
  reviews?: number; // reviews to check
}

export type AttentionKey = keyof AttentionCounts;
