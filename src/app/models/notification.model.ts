// One in-app notification from GET /notifications.
// The API sends no finished sentence: "key" + "params" are turned into text
// in the reader's language by the notificationText pipe.
export interface AppNotification {
  id: string; // a uuid
  key: string; // e.g. "order.status_changed" or "staff.stock.low"
  params: NotificationParams;
  read: boolean;
  read_at: string | null;
  created_at: string;
}

// The facts a notification can carry. Each key uses only some of them.
export interface NotificationParams {
  order_id?: number | null;
  order_number?: string | null;
  status?: string; // order.status_changed: confirmed, shipped, cancelled...
  reason?: string | null; // "expired" when the payment window passed
  total?: number;
  amount?: number;
  method?: string; // payment method: cod, khqr, aba, acleda
  payment_method?: string;
  customer_name?: string;
  kind?: string; // loyalty: earned, refunded, reversed, adjusted
  points?: number; // + added, - removed
  balance?: number;
  product_id?: number;
  product_name?: string;
  variant?: string | null; // "M / Black"
  stock?: number;
  threshold?: number;
  conversation_id?: number; // staff.chat.message
  payment_id?: number; // staff.payment.flagged
  preview?: string; // the start of the customer's message (their own words, not translated)
  review_id?: number; // staff.review.new
  rating?: number; // staff.review.new: 1 to 5 stars
}

// GET /notifications: a page of notifications + the unread count for the badge
export interface NotificationPage {
  data: AppNotification[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    unread_count: number;
  };
}
