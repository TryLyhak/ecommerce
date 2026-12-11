import {
  OrderItem,
  OrderShipping,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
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
  note: string | null;
  changed_by: string | null; // the staff member's name (null = the customer or the system)
  created_at: string;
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
  customer?: AdminOrderCustomer;
  shipping: OrderShipping;
  customer_note: string | null;
  created_at: string;
  // Only present on some endpoints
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
  sort?: string;
  page?: number;
  per_page?: number;
}
