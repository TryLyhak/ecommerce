// Shapes of the JSON returned by the Laravel API (/api/v1)

export interface Category {
  id: number;
  parent_id: number | null;
  name: string;
  name_km: string | null;
  slug: string;
  description: string | null;
  image: string | null;
  children?: Category[]; // only present on the /categories endpoint
}

export interface ProductImage {
  id: number;
  url: string;
  alt_text: string | null;
  is_main: boolean;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

// The flash sale that gives a product (or variant) its price right now.
// null when there is no flash sale, or when the normal sale price is cheaper.
export interface FlashSaleInfo {
  id: number;
  name: string;
  ends_at: string; // ISO time: the countdown runs to this moment
}

// One chosen option of a variant, e.g. Size: M
export interface VariantOption {
  attribute_id: number;
  attribute: string; // "Size"
  attribute_km: string | null; // Khmer name, when the shop filled it in
  value_id: number;
  value: string; // "M"
  value_km: string | null;
}

// One variant as the public API returns it (no exact stock number)
export interface ProductVariant {
  id: number;
  sku: string;
  price: number | null; // null = uses the product price
  sale_price: number | null;
  current_price: number; // the price the customer pays right now
  on_sale: boolean;
  flash_sale?: FlashSaleInfo | null;
  stock_status: StockStatus;
  is_active?: boolean;
  options: VariantOption[];
}

export interface Product {
  id: number;
  name: string;
  name_km: string | null;
  slug: string;
  description: string | null;
  description_km: string | null;
  brand: string | null;
  price: number;
  sale_price: number | null;
  current_price: number; // the price the customer pays right now (a flash price is included)
  on_sale: boolean;
  flash_sale?: FlashSaleInfo | null;
  stock_status: StockStatus;
  is_featured: boolean;
  rating_average?: number; // average of the approved reviews (0 when there are none)
  reviews_count?: number; // how many approved reviews
  has_variants?: boolean; // true when the product comes in options
  variants?: ProductVariant[]; // only sent when has_variants is true
  main_image: string | null;
  images?: ProductImage[];
  category?: Category;
}

// Laravel wraps lists in "data" and adds page information in "meta"
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

// GET /products/{slug} returns the product plus related products
export interface ProductDetailResponse {
  data: Product;
  related: Product[];
}

// Filters the product list endpoint accepts
export interface ProductFilters {
  search?: string;
  category?: string; // category slug
  brand?: string;
  min_price?: number;
  max_price?: number;
  sort?: 'newest' | 'price_asc' | 'price_desc';
  page?: number;
  per_page?: number;
}

// GET /flash-sales/active: one live flash sale with its products
export interface FlashSale {
  id: number;
  name: string;
  description: string | null;
  starts_at: string;
  ends_at: string;
  products: Product[]; // current_price already holds the flash price
}

export interface ActiveFlashSalesResponse {
  data: FlashSale[];
  meta: { server_time: string }; // to correct a wrong clock on the customer's device
}
