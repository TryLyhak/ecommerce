import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuditEntry } from '../../models/admin-audit.model';
import { StaffMember } from '../../models/admin-staff.model';
import { AdminAuditService } from '../../services/admin-audit.service';
import { AdminStaffService } from '../../services/admin-staff.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';

// Friendly names of the actions we record
const ACTION_LABELS: Record<string, string> = {
  'customer.activated': 'Customer activated',
  'customer.deactivated': 'Customer deactivated',
  'staff.created': 'Staff created',
  'staff.updated': 'Staff edited',
  'staff.roles_changed': 'Roles changed',
  'staff.activated': 'Staff activated',
  'staff.deactivated': 'Staff deactivated',
  'staff.password_reset': 'Password reset',
  'delivery_zone.updated': 'Delivery zone changed',
  'product.deleted': 'Product deleted',
  'review.status_changed': 'Review status changed',
  'review.deleted': 'Review deleted',
};

const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Administrator',
  store_manager: 'Store Manager',
  product_manager: 'Product Manager',
  order_staff: 'Order Staff',
  customer_support: 'Customer Support',
};

// Friendly names of the fields that appear in "old to new" details
const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  name_km: 'Name in Khmer',
  fee: 'Delivery fee',
  free_delivery_min: 'Free delivery from',
  is_active: 'Active',
};

@Component({
  selector: 'app-admin-audit',
  imports: [DatePipe, RouterLink],
  templateUrl: './admin-audit.html',
  styleUrl: './admin-audit.css',
})
export class AdminAudit {
  private auditService = inject(AdminAuditService);
  private staffService = inject(AdminStaffService);
  private auth = inject(AuthService);

  // The actions for the filter menu
  readonly actions = Object.entries(ACTION_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  // What this person may open from here (the API checks again)
  readonly canOpenCustomers = computed(() =>
    this.auth.hasPermission('customers.view'),
  );
  readonly canOpenDelivery = computed(() =>
    this.auth.hasPermission('settings.manage'),
  );

  // Signals: the template updates automatically when they change
  entries = signal<AuditEntry[]>([]);
  staff = signal<StaffMember[]>([]);
  search = signal('');
  actionFilter = signal('');
  actorFilter = signal('');
  dateFrom = signal('');
  dateTo = signal('');
  dateError = signal('');
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');
  openIds = signal<number[]>([]); // the entries whose details are open

  hasFilters = computed(
    () =>
      !!(
        this.search() ||
        this.actionFilter() ||
        this.actorFilter() ||
        this.dateFrom() ||
        this.dateTo()
      ),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    // The staff list fills the "who did it" menu. If it cannot be loaded, the menu is simply left out.
    this.staffService.list({ per_page: 100 }).subscribe({
      next: (response) => this.staff.set(response.data),
      error: () => this.staff.set([]),
    });

    this.load(1);
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.auditService
      .list({
        search: this.search(),
        action: this.actionFilter(),
        user_id: this.actorFilter(),
        date_from: this.dateFrom(),
        date_to: this.dateTo(),
        page,
      })
      .pipe(
        finalize(() => {
          if (requestNumber === this.requestNumber) {
            this.loading.set(false);
          }
        }),
      )
      .subscribe({
        next: (response) => {
          if (requestNumber !== this.requestNumber) {
            return;
          }
          this.entries.set(response.data);
          this.currentPage.set(response.meta.current_page);
          this.lastPage.set(response.meta.last_page);
          this.total.set(response.meta.total);
        },
        error: (err) => {
          if (requestNumber === this.requestNumber) {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // Any filter change starts again from page 1
  setAction(event: Event): void {
    this.actionFilter.set((event.target as HTMLSelectElement).value);
    this.load(1);
  }

  setActor(event: Event): void {
    this.actorFilter.set((event.target as HTMLSelectElement).value);
    this.load(1);
  }

  setDates(from: string, to: string): void {
    if (from && to && to < from) {
      this.dateError.set('The end date cannot be before the start date.');
      return;
    }

    this.dateError.set('');
    this.dateFrom.set(from);
    this.dateTo.set(to);
    this.load(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.load(1);
  }

  clearFilters(
    searchBox: HTMLInputElement,
    from: HTMLInputElement,
    to: HTMLInputElement,
  ): void {
    searchBox.value = '';
    from.value = '';
    to.value = '';
    this.search.set('');
    this.actionFilter.set('');
    this.actorFilter.set('');
    this.dateFrom.set('');
    this.dateTo.set('');
    this.dateError.set('');
    this.load(1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }

  // ---- Showing an entry ----

  actionLabel(action: string): string {
    return ACTION_LABELS[action] ?? action;
  }

  isOpen(id: number): boolean {
    return this.openIds().includes(id);
  }

  toggle(id: number): void {
    this.openIds.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }

  // The details of an entry as plain sentences
  detailLines(entry: AuditEntry): string[] {
    const metadata = entry.metadata;
    const lines: string[] = [];

    if (!metadata) {
      return lines;
    }

    // "Old value to new value" for each field that changed
    const changes = metadata['changes'];
    if (changes && typeof changes === 'object') {
      for (const [field, change] of Object.entries(
        changes as Record<string, { from: unknown; to: unknown }>,
      )) {
        const label = FIELD_LABELS[field] ?? field;
        lines.push(
          `${label}: ${this.formatValue(field, change.from)} → ${this.formatValue(field, change.to)}`,
        );
      }
    }

    if (entry.action === 'staff.roles_changed') {
      lines.push(
        `Roles: ${this.formatRoles(metadata['from'])} → ${this.formatRoles(metadata['to'])}`,
      );
    }

    if (entry.action === 'staff.created') {
      lines.push(`Roles: ${this.formatRoles(metadata['roles'])}`);
    }

    if (entry.action === 'product.deleted') {
      lines.push(`Product: ${this.formatValue('name', metadata['name'])}`);
      lines.push(`SKU: ${this.formatValue('sku', metadata['sku'])}`);
      lines.push(
        `Product number: ${this.formatValue('id', metadata['product_id'])}`,
      );
    }
        if (entry.action === 'review.status_changed') {
          lines.push(`Status: ${metadata['from']} → ${metadata['to']}`);
        }

        if (entry.action === 'review.deleted') {
          lines.push(`Rating: ${metadata['rating']} star(s)`);
        }

    return lines;
  }

  private formatValue(field: string, value: unknown): string {
    if (value === null || value === undefined || value === '') {
      return 'empty';
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    if (
      typeof value === 'number' &&
      (field === 'fee' || field === 'free_delivery_min')
    ) {
      return `$${value.toFixed(2)}`;
    }
    return String(value);
  }

  private formatRoles(value: unknown): string {
    if (!Array.isArray(value) || value.length === 0) {
      return 'none';
    }
    return value
      .map((role) => ROLE_LABELS[String(role)] ?? String(role))
      .join(', ');
  }
}
