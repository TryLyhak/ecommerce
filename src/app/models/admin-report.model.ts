// The admin reports (GET /admin/reports/{type}). The server works out every number;
// this app only shows them. Days are Phnom Penh days (YYYY-MM-DD).

export const REPORT_TYPES = ['sales', 'orders', 'products', 'inventory', 'customers'] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

// Inventory is the stock right now: it has no date range
export const DATED_REPORTS: readonly ReportType[] = ['sales', 'orders', 'products', 'customers'];

// The longest range one report may cover (the server checks it too)
export const MAX_REPORT_DAYS = 366;

// How a column is written: money with 2 decimals, a whole number, a day, a time, or text
export type ColumnKind = 'text' | 'int' | 'money' | 'date' | 'datetime';

export interface ReportColumn {
  key: string; // translated as admin.reports.col.<key>
  kind: ColumnKind;
}

export type ReportRow = Record<string, string | number | null>;

export interface Report {
  type: ReportType;
  date_from: string | null; // null for inventory
  date_to: string | null;
  columns: ReportColumn[];
  rows: ReportRow[];
  truncated: boolean; // more rows than the screen shows: the CSV has them all
  summary: Record<string, number>; // translated as admin.reports.summary.<key>
  generated_at: string;
}

// Money-like summary values (the others are counts)
export const MONEY_SUMMARY_KEYS = [
  'subtotal', 'discounts', 'delivery_fees', 'sales', 'paid', 'total', 'revenue', 'stock_value', 'total_spent',
];
