// The person who did something (empty if that account no longer exists)
export interface AuditActor {
  id: number;
  name: string;
  email: string;
}

// One entry of the audit trail
export interface AuditEntry {
  id: number;
  action: string; // e.g. "customer.deactivated"
  description: string; // a sentence a person can read
  subject_type: string | null; // e.g. "user", "delivery_zone"
  subject_id: number | null;
  metadata: Record<string, unknown> | null; // details, e.g. old and new values
  ip_address: string | null;
  created_at: string;
  actor?: AuditActor | null;
  by_system?: boolean; // written by a command or the shop itself ("System"), not by a person
}

// The filters the audit list accepts
export interface AuditFilters {
  search?: string;
  area?: string; // a group of actions, e.g. "product" (products, options and images)
  action?: string;
  user_id?: string | number;
  date_from?: string;
  date_to?: string;
  page?: number;
  per_page?: number;
}
