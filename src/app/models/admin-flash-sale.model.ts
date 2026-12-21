export type FlashDiscountType = 'percent' | 'fixed';

// One word for the state of a flash sale (worked out by the server)
export type FlashSaleStatus = 'live' | 'scheduled' | 'ended' | 'inactive';

// Its name on screen comes from the translation files: admin.flash.status.*

// One product inside a flash sale, as the admin API returns it
export interface AdminFlashSaleProduct {
  product_id: number;
  name: string;
  name_km: string | null;
  sku: string | null;
  status: string;
  has_variants: boolean;
  price: number;
  discount_type: FlashDiscountType;
  discount_value: number; // 20 means 20% (percent) or $20 (fixed)
  flash_price: number; // the product price after the discount (server's calculation)
}

// A flash sale as the admin API returns it
export interface AdminFlashSale {
  id: number;
  name: string;
  name_km: string | null; // admin only: the shop shows the English name
  description: string | null;
  starts_at: string; // ISO time in UTC
  ends_at: string;
  is_active: boolean;
  status: FlashSaleStatus;
  products_count: number;
  order_items_count: number; // more than 0 = it cannot be deleted
  products?: AdminFlashSaleProduct[]; // only in the detail and after saving
  created_at: string;
}

// What the form sends when creating or editing
export interface FlashSaleInput {
  name: string;
  name_km: string | null;
  description: string | null;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
  products: {
    product_id: number;
    discount_type: FlashDiscountType;
    discount_value: number;
  }[];
}

export interface FlashSaleFilters {
  search?: string;
  status?: string;
  page?: number;
}
