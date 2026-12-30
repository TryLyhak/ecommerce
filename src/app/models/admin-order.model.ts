import {
  OrderItem,
  OrderShipping,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  ReturnRequest,
  TimelineNoteKey,
} from './order.model';

export interface AdminOrderCustomer {
  id: number;
  name: string;
  email: string;
  phone: string | null;
}

export interface AdminOrderStatusEntry {
  from_status: OrderStatus | null;
  to_status: OrderStatus;
  note_key: TimelineNoteKey | null; // a note the system wrote: translated by the app
  note: string | null; // a note a staff member wrote (shown as written)
  changed_by: string | null; // the staff member's name (null = the customer or the system)
  created_at: string;
}

// A full refund of one payment (there are no partial refunds)
export interface AdminRefund {
  id: number;
  status: 'completed' | 'awaiting_manual'; // awaiting_manual = must still be sent in the PayWay portal
  channel: RefundChannel;
  amount: number;
  reason: string;
  restocked: boolean;
  created_by: string | null;
  created_at: string;
  completed_by: string | null;
  completed_at: string | null;
  portal_reference: string | null;
  completion_note: string | null;
}

// How the money goes back: the pretend bank, cash in hand, or by hand in the PayWay portal
export type RefundChannel = 'simulated' | 'cash' | 'payway_manual';

// What a refund would do to the order (decided by the server)
export interface RefundPlan {
  order_becomes: 'cancelled' | 'returned';
  restock: 'automatic' | 'choice'; // automatic = before shipping, the stock always comes back
  restock_default: boolean;
}

export interface AdminOrderPayment {
  id: number;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  is_sandbox: boolean;
  provider_reference: string | null;
  paid_at: string | null;
  confirmed_by: string | null; // who recorded the cash (cash on delivery)
  note: string | null;
  gateway: string | null; // simulated or payway (null for cash on delivery)
  refund_channel: RefundChannel;
  // Paid at the provider but not accepted: decided on the payment's own page
  flag: { reason: string; open: boolean; review_action: string | null } | null;
  can_refund: boolean; // paid, not refunded yet, and the order allows a refund
  refund: AdminRefund | null;
}

// The customer's return request, with who answered it (the name only on the order page)
export interface AdminReturnRequest extends ReturnRequest {
  decided_at: string | null;
  decided_by: string | null;
}

// An order as the admin API returns it
export interface AdminOrder {
  id: number;
  order_number: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  subtotal: number;
  delivery_fee: number;
  discount_total: number;
  coupon_code: string | null; // the coupon the customer used (null = none)
  loyalty_points_used: number; // points spent on this order
  loyalty_discount: number; // what those points were worth
  total: number;
  allowed_next_statuses: OrderStatus[]; // where this order may go next
  can_record_cod_payment: boolean; // true when cash can be recorded now
  refund_plan: RefundPlan | null; // null = no refund possible
  customer?: AdminOrderCustomer;
  shipping: OrderShipping;
  customer_note: string | null;
  created_at: string;
  // Only present on some endpoints
  return_request?: AdminReturnRequest | null; // null = the customer never asked
  items_count?: number; // the list
  items?: OrderItem[]; // the order page
  status_history?: AdminOrderStatusEntry[];
  payments?: AdminOrderPayment[];
  loyalty_points_earned?: number; // the order page: points the customer earned (after delivery)
}

// The filters the admin list accepts
export interface AdminOrderFilters {
  search?: string;
  status?: string;
  payment_status?: string;
  payment_method?: string;
  return_request?: string;
  sort?: string;
  page?: number;
  per_page?: number;
}
