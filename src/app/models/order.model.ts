export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'ready_to_ship'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentStatus =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'failed'
  | 'cancelled'
  | 'refund_pending'
  | 'refunded';
export type PaymentMethod = 'cod' | 'khqr' | 'aba' | 'acleda';

// Every value, in order (for filter menus). Their names on screen come from the
// translation files: orders.status.*, orders.payment.* and orders.method.* (public/i18n).
export const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'processing',
  'ready_to_ship',
  'shipped',
  'delivered',
  'cancelled',
  'returned',
];

export const PAYMENT_STATUSES: PaymentStatus[] = [
  'pending',
  'processing',
  'paid',
  'failed',
  'cancelled',
  'refund_pending',
  'refunded',
];

export const PAYMENT_METHODS: PaymentMethod[] = ['cod', 'khqr', 'aba', 'acleda'];

// One option chosen at purchase time, e.g. Size: M (a copy, so old orders never change)
export interface OrderItemOption {
  attribute: string;
  attribute_km: string | null;
  value: string;
  value_km: string | null;
}

export interface OrderItem {
  id: number;
  product_id: number;
  product_slug?: string | null; // for the link to the product page (null: the shop no longer shows it)
  variant_id?: number | null;
  product_name: string; // a copy taken when the order was placed
  product_sku: string | null; // for a variant: the SKU of the variant
  variant_options?: OrderItemOption[] | null; // null for a product without variants
  unit_price: number; // the price when the order was placed
  quantity: number;
  line_total: number;
}

export interface OrderShipping {
  name: string;
  phone: string;
  province: string;
  district: string | null;
  address_line: string;
  zone: string | null;
  zone_km?: string | null; // only on the admin order page: the zone's Khmer name
}

export interface OrderStatusEntry {
  from_status: OrderStatus | null;
  to_status: OrderStatus;
  note_key: TimelineNoteKey | null; // a note written by the system: translated by the app
  note: string | null; // a note written by staff for the customer (shown as written)
  created_at: string;
}

// The system's own timeline notes (orders.timelineNote.* in the translation files)
export type TimelineNoteKey = 'placed' | 'cancelled_by_customer' | 'expired' | 'cancelled_by_staff';

// A refund as the customer sees it (never the staff reason or names)
export interface OrderRefund {
  status: 'approved' | 'refunded'; // approved = the money still has to be sent back
  amount: number;
  currency: string;
  approved_at: string | null; // only when there was a waiting step (PayWay)
  refunded_at: string | null;
}

export interface OrderPayment {
  id: number;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  paid_at: string | null;
  is_sandbox: boolean;
  merchant_reference: string | null;
  qr_payload: string | null;
  gateway: PaymentGateway | null; // who created the payment: the pretend bank or PayWay
  deeplink: string | null;        // opens the ABA Mobile app (PayWay only)
  under_review: boolean;          // the customer paid, but staff are checking the payment
  refund: OrderRefund | null;
}

// simulated = a pretend bank (demo button); payway = ABA PayWay (real QR, sandbox or live)
export type PaymentGateway = 'simulated' | 'payway';

// The server's payment mode. Anything but production shows a "sandbox" label.
export type PaymentMode = 'simulated' | 'sandbox' | 'production';

// Why a customer wants to send an order back (the same list as the server)
export const RETURN_REASONS = ['damaged', 'wrong_item', 'not_as_described', 'changed_mind'] as const;
export type ReturnReason = (typeof RETURN_REASONS)[number];

// The customer's question "may I send this order back?" and the shop's answer
export interface ReturnRequest {
  reason: ReturnReason;
  note: string | null;
  status: 'requested' | 'approved' | 'refused';
  staff_message: string | null;
  created_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  payment_expires_at: string | null;
  can_cancel: boolean;
  subtotal: number;
  delivery_fee: number;
  discount_total: number;
  coupon_code?: string | null;
  loyalty_points_used?: number; // points used on this order
  loyalty_discount?: number; // what those points were worth
  loyalty_points_earned?: number; // only in the order detail (0 until delivered)
  total: number;
  shipping: OrderShipping;
  customer_note: string | null;
  created_at: string;
  // Only on one order's own page: may the customer ask for a return, until when, and what they asked
  can_request_return?: boolean;
  return_until?: string | null;
  return_request?: ReturnRequest | null;
  // Only present on some endpoints
  items?: OrderItem[];
  status_history?: OrderStatusEntry[];
  payments?: OrderPayment[];
}

// What the checkout page sends to POST /checkout
export interface CheckoutRequest {
  address_id: number;
  payment_method: PaymentMethod;
  customer_note?: string;
  coupon_code?: string;
  redeem_points?: number; // loyalty points to use (the server checks the limits)
  // The total on the screen. The server never uses it as the price: when its own total is
  // different, it refuses the order (422, code "checkout_total_changed") so the customer can agree first.
  expected_total: number;
  idempotency_key: string;
}

// Returned by POST /checkout
export interface OrderResponse {
  message: string;
  data: Order;
}

// Returned by GET /payments/methods
export interface PaymentMethodsInfo {
  mode: PaymentMode;
  sandbox: boolean;           // true = test mode, no real money
  methods: PaymentMethod[];   // the methods that work right now
}
