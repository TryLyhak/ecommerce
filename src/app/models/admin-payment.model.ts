import { AdminRefund, RefundChannel } from './admin-order.model';
import { OrderStatus, PaymentMethod, PaymentStatus } from './order.model';

// Who handled an online payment (cash on delivery has none)
export const PAYMENT_GATEWAYS = ['simulated', 'payway'] as const;
export type PaymentGateway = (typeof PAYMENT_GATEWAYS)[number];

// Why the provider said "paid" but we did not accept it automatically
export const FLAG_REASONS = ['paid_after_cancel', 'wrong_currency', 'no_amount', 'amount_mismatch', 'not_accepted'] as const;
export type FlagReason = (typeof FLAG_REASONS)[number];

// What a staff member can decide on a flagged payment (the server says which are possible now)
export type FlagAction = 'review' | 'confirm' | 'refund';

// The flag filter of the payments list: open = waiting for a staff decision
export const FLAG_FILTERS = ['open', 'resolved', 'any'] as const;

// A flagged payment: paid at the provider, but not accepted. It stays unpaid until staff decide.
export interface PaymentFlag {
  reason: FlagReason;
  open: boolean;
  flagged_at: string;
  message: string | null; // the server's technical note (English)
  received_amount: number | null; // what the provider said was paid
  received_currency: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
  review_action: 'reviewed' | 'refunded' | 'confirmed' | null;
  review_note: string | null;
}

// The refund filter of the payments list
export const REFUND_FILTERS = ['awaiting_manual', 'completed', 'any', 'none'] as const;

// One line of the diary with the payment provider: only safe fields (the server picks them)
export interface AdminPaymentEvent {
  id: number;
  type: string; // purchase, check, callback, close or refused
  result: string | null; // e.g. "00 Success!", "unreachable", "needs staff"
  http_status: number | null;
  details: { key: string; value: string }[];
  created_at: string;
}

// A payment as the admin payments list and detail show it
export interface AdminPayment {
  id: number;
  method: PaymentMethod;
  gateway: PaymentGateway | null;
  status: PaymentStatus;
  amount: number;
  currency: string;
  is_sandbox: boolean;
  merchant_reference: string | null; // our own number for the payment
  provider_reference: string | null; // the bank's transaction number
  provider_status: string | null; // the last status the provider told us
  paid_at: string | null;
  checked_at: string | null; // when we last asked the provider
  confirmed_by: string | null; // staff who recorded the cash (cash on delivery)
  note: string | null;
  created_at: string;
  order: { id: number; order_number: string; status: OrderStatus; payment_status: PaymentStatus } | null;
  customer: { id: number; name: string; email: string } | null;
  flag: PaymentFlag | null;
  flag_actions: FlagAction[];
  refund_channel: RefundChannel;
  refund: AdminRefund | null;
  events?: AdminPaymentEvent[]; // the detail only
}

// The filters the list accepts (the days are Phnom Penh days)
export interface AdminPaymentFilters {
  search?: string;
  status?: string;
  method?: string;
  gateway?: string;
  refund?: string;
  flag?: string;
  date_from?: string;
  date_to?: string;
  sort?: string;
  page?: number;
  per_page?: number;
}
