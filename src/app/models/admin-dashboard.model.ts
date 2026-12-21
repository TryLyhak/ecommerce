import { OrderStatus, PaymentStatus } from './order.model';

export interface DashboardOrder {
  id: number;
  order_number: string;
  customer: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  total: number;
  created_at: string;
}

export interface DashboardLowStock {
  id: number;
  name: string;
  name_km: string | null; // Khmer product name (with Khmer option values), null = show the English one
  sku: string | null;
  stock_quantity: number;
  low_stock_threshold: number;
}

export interface DashboardBestSeller {
  product_id: number;
  name: string;
  name_km: string | null;
  units: number;
  revenue: number;
}

// One bar of the 7-day chart
export interface DashboardDay {
  date: string; // e.g. 2026-11-28
  orders: number;
  sales: number;
}

export interface Dashboard {
  sales: number; // every order except cancelled and returned
  revenue: number; // only the money that was received
  orders_total: number;
  orders_pending: number;
  customers_total: number;
  products_active: number;
  products_total: number;
  low_stock_count: number;
  low_stock_items: DashboardLowStock[];
  recent_orders: DashboardOrder[];
  best_sellers: DashboardBestSeller[];
  last_7_days: DashboardDay[];
  generated_at: string;
}
