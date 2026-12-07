import { Address } from './address.model';
import { OrderStatus, PaymentMethod, PaymentStatus } from './order.model';

// A customer as the admin API returns it
export interface AdminCustomer {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  language: 'en' | 'km';
  is_active: boolean;
  created_at: string;
  orders_count: number; // every order of this customer
  total_ordered: number; // the money value, without cancelled and returned orders
  last_order_at: string | null;
}

// One order in a customer's recent orders
export interface AdminCustomerOrder {
  id: number;
  order_number: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  total: number;
  created_at: string;
}

// A customer's own page: the profile plus addresses and the 10 newest orders
export interface AdminCustomerProfile extends AdminCustomer {
  addresses: Address[];
  recent_orders: AdminCustomerOrder[];
  loyalty_balance: number; // the points balance (the history has its own endpoint)
}

// The filters the admin list accepts
export interface AdminCustomerFilters {
  search?: string;
  is_active?: string; // '1' = active, '0' = deactivated, '' = all
  sort?: string;
  page?: number;
  per_page?: number;
}
