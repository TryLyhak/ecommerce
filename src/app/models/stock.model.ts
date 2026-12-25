// The stock history (GET /admin/stock-movements) and "Adjust stock"

// Why the stock changed, in the same order as the API (StockService::REASONS).
// Their names come from admin.stock.reasons.*
export const STOCK_REASONS = [
  'order_placed',
  'order_cancelled',
  'order_expired',
  'order_returned', // an unpaid order came back (e.g. Cash on Delivery refused)
  'refund_restock',
  'manual_adjust',
  'product_created',
  'variant_created',
  'variant_deleted', // an option with stock was deleted (and the product's old stock with the last option)
] as const;

export type StockReason = (typeof STOCK_REASONS)[number];

// One change of stock
export interface StockMovement {
  id: number;
  product: { id: number; name: string; name_km: string | null; sku: string | null } | null;
  variant_id: number | null;
  variant_label: string | null; // the option's name at that moment, e.g. "M / Black"
  change: number; // + added, - taken
  quantity_before: number;
  quantity_after: number;
  reason: StockReason;
  note: string | null; // the staff member's reason for a manual change
  order: { id: number; order_number: string } | null;
  staff: { id: number; name: string } | null; // null when an order changed the stock
  created_at: string;
}

// The filters the history list accepts (the days are Phnom Penh days)
export interface StockFilters {
  search?: string;
  product_id?: number | string;
  reason?: string;
  order?: string;
  date_from?: string;
  date_to?: string;
  page?: number;
  per_page?: number;
}

// What "Adjust stock" sends
export interface StockAdjustInput {
  variant_id?: number | null;
  change: number; // + adds, - removes
  expected_quantity: number; // the quantity on screen: if it changed meanwhile, nothing happens
  reason: string;
}
