import { Category, ProductImage } from './product.model';

export type ProductStatus = 'draft' | 'active' | 'archived';

// Every status, in order (for menus). Their names come from admin.products.status.*
export const PRODUCT_STATUSES: ProductStatus[] = ['draft', 'active', 'archived'];

// A product as the admin API returns it (staff see everything)
export interface AdminProduct {
  id: number;
  category_id: number;
  name: string;
  name_km: string | null;
  slug: string;
  description: string | null;
  description_km: string | null;
  brand: string | null;
  price: number;
  sale_price: number | null;
  sku: string | null;
  stock_quantity: number; // the product's own stock field (simple products)
  total_stock: number; // what to show: own stock, or the total of the active options
  is_low_stock: boolean; // decided by the server (any active option at or under the warning level)
  low_stock_threshold: number;
  is_featured: boolean;
  has_variants: boolean;
  status: ProductStatus;
  main_image: string | null;
  images?: ProductImage[];
  category?: Category;
  created_at: string;
  updated_at: string;
}

// The filters the admin list accepts
export interface AdminProductFilters {
  search?: string;
  status?: string;
  category_id?: string | number;
  low_stock?: number; // 1 = only products at or below their warning level
  sort?: string;
  page?: number;
  per_page?: number;
}

// What the product form sends to the API
export interface AdminProductInput {
  category_id: number;
  name: string;
  name_km: string | null;
  slug?: string;              // left out when empty: the server builds it from the name
  description: string | null;
  description_km: string | null;
  brand: string | null;
  price: number;
  sale_price: number | null;
  sku: string | null;
  stock_quantity?: number; // only when creating: after that, stock changes through "Adjust stock"
  low_stock_threshold: number;
  is_featured: boolean;
  has_variants?: boolean;     // only sent by the variants screen when the admin switches variants on or off
  status: ProductStatus;
}
