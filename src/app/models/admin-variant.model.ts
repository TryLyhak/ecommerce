// One value of an option, e.g. "M" or "Black"
export interface AttributeValueItem {
  id: number;
  value: string;
  value_km: string | null;
}

// One option type of the library, e.g. "Size", with its values
export interface ProductAttribute {
  id: number;
  name: string;
  name_km: string | null;
  slug: string;
  values: AttributeValueItem[];
}

// One chosen option of a variant, e.g. Size: M
export interface VariantOption {
  attribute_id: number;
  attribute: string;
  attribute_km: string | null; // Khmer names, null = show the English one
  value_id: number;
  value: string;
  value_km: string | null;
}

// A variant as the admin API returns it (staff see the exact stock)
export interface AdminVariant {
  id: number;
  product_id: number;
  sku: string;
  price: number | null; // null = the variant uses the product price
  sale_price: number | null;
  effective_price: number; // the normal price that applies to this variant
  current_price: number; // the price the customer pays right now
  on_sale: boolean;
  stock_quantity: number;
  is_active: boolean;
  options: VariantOption[];
  created_at: string;
  updated_at: string;
}

// What the variant form sends
export interface AdminVariantInput {
  sku: string;
  price: number | null;
  sale_price: number | null;
  stock_quantity?: number; // only when creating: after that, stock changes through "Adjust stock"
  is_active: boolean;
  attribute_value_ids: number[];
}
