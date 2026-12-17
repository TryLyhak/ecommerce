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
}

export interface OrderStatusEntry {
  from_status: OrderStatus | null;
  to_status: OrderStatus;
  note: string | null;
  created_at: string;
}

export interface OrderPayment {
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  paid_at: string | null;
  is_sandbox: boolean;
  merchant_reference: string | null;
  qr_payload: string | null;
  gateway: PaymentGateway | null; // who created the payment: the pretend bank or PayWay
  deeplink: string | null;        // opens the ABA Mobile app (PayWay only)
}

// simulated = a pretend bank (demo button); payway = ABA PayWay (real QR, sandbox or live)
export type PaymentGateway = 'simulated' | 'payway';

// The server's payment mode. Anything but production shows a "sandbox" label.
export type PaymentMode = 'simulated' | 'sandbox' | 'production';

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
