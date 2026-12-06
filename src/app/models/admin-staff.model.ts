export interface StaffRole {
  name: string;
  display_name: string;
}

// A staff member as the admin API returns it
export interface StaffMember {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  is_you: boolean; // true for the signed-in person's own row
  created_at: string;
  roles: StaffRole[];
}

// One staff role with what it may do (the roles overview)
export interface RoleOverview {
  name: string;
  display_name: string;
  description: string | null;
  users_count: number;
  permissions: string[];
}

// What the form sends to the API
export interface StaffInput {
  name?: string;
  email?: string;
  phone?: string | null;
  password?: string; // only when creating an account
  roles?: string[];
  is_active?: boolean;
}

// The filters the staff list accepts
export interface StaffFilters {
  search?: string;
  role?: string;
  is_active?: string; // '1' = active, '0' = deactivated, '' = all
  page?: number;
  per_page?: number;
}
