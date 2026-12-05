// A category as the admin API returns it (staff see switched-off ones too)
export interface AdminCategory {
  id: number;
  parent_id: number | null;
  name: string;
  name_km: string | null;
  slug: string;
  description: string | null;
  image: string | null;
  sort_order: number;
  is_active: boolean;
  products_count?: number; // the products directly in this category
  children?: AdminCategory[]; // only on top-level categories
}

// What the form sends to the API (only the fields you send are changed on an edit)
export interface AdminCategoryInput {
  name?: string;
  name_km?: string | null;
  slug?: string; // left out when empty: the server builds or keeps it
  description?: string | null;
  parent_id?: number | null;
  sort_order?: number;
  is_active?: boolean;
}
