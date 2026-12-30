import { formatDate } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AuditEntry } from '../../models/admin-audit.model';
import { StaffMember } from '../../models/admin-staff.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminAuditService } from '../../services/admin-audit.service';
import { AdminStaffService } from '../../services/admin-staff.service';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';
import { apiErrorMessage } from '../../utils/api-error';
import { SHOP_UTC_OFFSET } from '../../utils/shop-time';

import { pluralKey } from '../../utils/plural';
import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
// The actions we record, for the filter menu.
// Their names are translation keys: admin.audit.action.customer.activated and so on.
export const ACTIONS = [
  'product.created',
  'product.updated',
  'product.published',
  'product.archived',
  'product.unpublished',
  'product.deleted',
  'product.specs_updated',
  'product_variant.created',
  'product_variant.updated',
  'product_variant.deleted',
  'product_image.uploaded',
  'product_image.deleted',
  'product_image.main_set',
  'attribute.created',
  'attribute.updated',
  'attribute.deleted',
  'attribute_value.created',
  'attribute_value.updated',
  'attribute_value.deleted',
  'category.created',
  'category.updated',
  'category.deleted',
  'order.status_changed',
  'order.cod_recorded',
  'order.return_approved',
  'order.return_refused',
  'payment.refunded',
  'payment.refund_completed',
  'payment.flag_reviewed',
  'payment.confirmed_manually',
  'report.exported',
  'banner.created',
  'banner.updated',
  'banner.image_changed',
  'banner.reordered',
  'banner.deleted',
  'coupon.created',
  'coupon.updated',
  'coupon.deleted',
  'flash_sale.created',
  'flash_sale.updated',
  'flash_sale.deleted',
  'loyalty.adjusted',
  'customer.activated',
  'customer.deactivated',
  'staff.created',
  'staff.updated',
  'staff.roles_changed',
  'staff.activated',
  'staff.deactivated',
  'staff.password_reset',
  'review.status_changed',
  'review.deleted',
  'chat.assigned',
  'chat.closed',
  'chat.reopened',
  'delivery_zone.updated',
  'stock.adjusted',
  'system.timestamps_fixed',
  'system.catalog_reset',
];

// The areas for the "Area" filter (the same list as AuditLog::AREAS in the API).
// "product" also covers the product's options and images, and the option types (Size...) with their values.
export const AREAS: Record<string, string[]> = {
  product: ['product.', 'product_variant.', 'product_image.', 'attribute.', 'attribute_value.'],
  category: ['category.'],
  order: ['order.'],
  payment: ['payment.'],
  coupon: ['coupon.'],
  flash_sale: ['flash_sale.'],
  loyalty: ['loyalty.'],
  customer: ['customer.'],
  staff: ['staff.'],
  review: ['review.'],
  chat: ['chat.'],
  delivery_zone: ['delivery_zone.'],
  stock: ['stock.'],
  report: ['report.'],
  banner: ['banner.'],
  system: ['system.'],
};

// Fields that hold money, shown as $12.00
const MONEY_FIELDS = ['fee', 'free_delivery_min', 'price', 'sale_price', 'amount', 'min_subtotal', 'max_discount'];

// Fields that hold a date and time, shown in Phnom Penh time in the app's "medium" style
const DATE_FIELDS = ['starts_at', 'ends_at', 'expires_at'];

// One product of a flash sale, as the API records it (no product name is recorded)
interface FlashLine {
  product_id: number;
  discount_type: string;
  discount_value: number;
}

// A translated text, or the fallback when there is no key for it (e.g. a new action or field)
function translateOr(key: string, fallback: string): string {
  const text = translate(key);
  return text === key ? fallback : text;
}

@Component({
  selector: 'app-admin-audit',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [LocalDatePipe, RouterLink, TranslocoPipe, AdminFilters, Pagination],
  templateUrl: './admin-audit.html',
  styleUrl: './admin-audit.css',
})
export class AdminAudit {
  private auditService = inject(AdminAuditService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private staffService = inject(AdminStaffService);
  private auth = inject(AuthService);
  private language = inject(LanguageService);

  // The areas, and the actions of the chosen area (all of them when no area is chosen)
  readonly areas = Object.keys(AREAS);
  readonly actions = computed(() => {
    const prefixes = AREAS[this.areaFilter()];
    return prefixes
      ? ACTIONS.filter((action) => prefixes.some((prefix) => action.startsWith(prefix)))
      : ACTIONS;
  });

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
  areaFilter = signal('');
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
        this.areaFilter() ||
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

    // The filters and page live in the address, so Back, a reload and a shared link keep them
    this.route.queryParamMap.subscribe((params) => {
      const day = /^\d{4}-\d{2}-\d{2}$/;
      const from = valueFromUrl(params, 'date_from', day);
      const to = valueFromUrl(params, 'date_to', day);
      const datesOk = !from || !to || to >= from; // the same rule as the date fields
      this.search.set(valueFromUrl(params, 'search'));
      this.areaFilter.set(valueFromUrl(params, 'area', this.areas));
      this.actionFilter.set(valueFromUrl(params, 'action', this.actions())); // an action of that area
      this.actorFilter.set(valueFromUrl(params, 'user_id', /^\d+$/));
      this.dateFrom.set(datesOk ? from : '');
      this.dateTo.set(datesOk ? to : '');
      this.load(pageFromUrl(params));
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.auditService
      .list({
        search: this.search(),
        area: this.areaFilter(),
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

  // Any filter change starts again from page 1.
  // A new area also clears the action, which may belong to another area.
  setArea(event: Event): void {
    this.areaFilter.set((event.target as HTMLSelectElement).value);
    this.actionFilter.set('');
    this.writeUrl(1);
  }

  setAction(event: Event): void {
    this.actionFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  setActor(event: Event): void {
    this.actorFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  setDates(from: string, to: string): void {
    if (from && to && to < from) {
      this.dateError.set('admin.audit.dateError'); // a translation key, so it follows a language switch
      return;
    }

    this.dateError.set('');
    this.dateFrom.set(from);
    this.dateTo.set(to);
    this.writeUrl(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.writeUrl(1);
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
    this.areaFilter.set('');
    this.actionFilter.set('');
    this.actorFilter.set('');
    this.dateFrom.set('');
    this.dateTo.set('');
    this.dateError.set('');
    this.writeUrl(1);
  }

  // A filter change only writes the address; ngOnInit's subscription then loads the list
  private writeUrl(page: number): void {
    writeListUrl(
      this.router,
      this.route,
      {
        search: this.search(),
        area: this.areaFilter(),
        action: this.actionFilter(),
        user_id: this.actorFilter(),
        date_from: this.dateFrom(),
        date_to: this.dateTo(),
      },
      page,
      () => this.load(page),
    );
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.writeUrl(page);
  }

  // ---- Showing an entry ----

  // The template calls these on every render, so the texts follow a language switch
  actionLabel(action: string): string {
    return translateOr(`admin.audit.action.${action}`, action);
  }

  areaLabel(area: string): string {
    return translateOr(`admin.audit.area.${area}`, area);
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
        const label = this.fieldLabel(entry.action, field);
        lines.push(`${label}: ${this.formatChange(entry, field, change.from, 'from')} → ${this.formatChange(entry, field, change.to, 'to')}`);
      }
    }

    if (entry.action === 'staff.roles_changed') {
      const roles = translate('admin.audit.roles');
      lines.push(
        `${roles}: ${this.formatRoles(metadata['from'])} → ${this.formatRoles(metadata['to'])}`,
      );
    }

    if (entry.action === 'staff.created') {
      lines.push(`${translate('admin.audit.roles')}: ${this.formatRoles(metadata['roles'])}`);
    }

    if (entry.action === 'product.deleted') {
      lines.push(`${translate('admin.audit.product')}: ${this.formatValue('name', metadata['name'])}`);
      lines.push(`SKU: ${this.formatValue('sku', metadata['sku'])}`);
      lines.push(
        `${translate('admin.audit.productNumber')}: ${this.formatValue('id', metadata['product_id'])}`,
      );
    }

    if (entry.action === 'review.status_changed') {
      const from = this.reviewStatus(metadata['from']);
      const to = this.reviewStatus(metadata['to']);
      lines.push(`${translate('admin.common.status')}: ${from} → ${to}`);
    }

    if (entry.action === 'review.deleted') {
      lines.push(translate(pluralKey('admin.audit.rating', metadata['rating'] as number), { count: metadata['rating'] }));
    }

    // Published / archived / back to draft: the product status before and after
    if (['product.published', 'product.archived', 'product.unpublished'].includes(entry.action)) {
      const from = translateOr(`admin.products.status.${metadata['from']}`, String(metadata['from']));
      const to = translateOr(`admin.products.status.${metadata['to']}`, String(metadata['to']));
      lines.push(`${translate('admin.common.status')}: ${from} → ${to}`);
    }

    if (entry.action === 'order.status_changed') {
      const from = translateOr(`orders.status.${metadata['from']}`, String(metadata['from']));
      const to = translateOr(`orders.status.${metadata['to']}`, String(metadata['to']));
      lines.push(`${translate('admin.audit.order')}: ${this.formatValue('order_number', metadata['order_number'])}`);
      lines.push(`${translate('admin.common.status')}: ${from} → ${to}`);
      if (metadata['note']) {
        lines.push(`${translate('admin.audit.note')}: ${metadata['note']}`);
      }
    }

    if (entry.action === 'order.cod_recorded') {
      lines.push(`${translate('admin.audit.order')}: ${this.formatValue('order_number', metadata['order_number'])}`);
      lines.push(`${translate('admin.audit.amount')}: ${this.formatValue('amount', metadata['amount'])}`);
    }

    if (entry.action.startsWith('product_variant.') && metadata['options']) {
      lines.push(
        `${translate('admin.audit.option')}: ${metadata['options']} (SKU ${this.formatValue('sku', metadata['sku'])})`,
      );
    }

    // Flash sales: the dates of a new sale, and each product with its discount
    if (entry.action.startsWith('flash_sale.')) {
      if (entry.action === 'flash_sale.created') {
        for (const field of ['starts_at', 'ends_at']) {
          if (metadata[field]) {
            lines.push(`${this.fieldLabel(entry.action, field)}: ${this.formatValue(field, metadata[field])}`);
          }
        }
      }
      lines.push(...this.flashProductLines(metadata['products']));
    }

    // Option types (Size...) and their values: the names the API recorded
    if (entry.action === 'attribute.created' || entry.action === 'attribute.deleted') {
      lines.push(`${translate('admin.audit.optionType')}: ${this.formatValue('name', metadata['name'])}`);
    }
    if (entry.action === 'attribute_value.created' || entry.action === 'attribute_value.deleted') {
      lines.push(`${translate('admin.audit.optionType')}: ${this.formatValue('name', metadata['attribute'])}`);
      lines.push(`${this.fieldLabel(entry.action, 'value')}: ${this.formatValue('value', metadata['value'])}`);
    }

    // Edits of long texts (e.g. a description) keep no old/new values: name the changed fields
    const fields = metadata['fields'];
    const productsShown = entry.action.startsWith('flash_sale.') && !!metadata['products'] ? 1 : 0;
    const valuesShown = (changes && typeof changes === 'object' ? Object.keys(changes).length : 0) + productsShown;
    if (Array.isArray(fields) && fields.length > valuesShown) {
      const names = fields.map((field) => this.fieldLabel(entry.action, String(field)));
      lines.push(translate('admin.audit.changedFields', { fields: names.join(', ') }));
    }

    return lines;
  }

  // The label of a field. A coupon's or flash sale's "value" is its discount value.
  private fieldLabel(action: string, field: string): string {
    const isDiscount = field === 'value' && (action.startsWith('coupon.') || action.startsWith('flash_sale.'));
    const key = isDiscount ? 'discount_value' : field;
    return translateOr(`admin.audit.field.${key}`, field);
  }

  // One side ("from" or "to") of a recorded change
  private formatChange(entry: AuditEntry, field: string, value: unknown, side: 'from' | 'to'): string {
    // A coupon value is dollars or a percent: shown as such only when the entry also
    // recorded the discount type. Otherwise it stays a plain number (never a guess).
    if (field === 'value' && entry.action.startsWith('coupon.')) {
      const changes = entry.metadata?.['changes'] as Record<string, { from: unknown; to: unknown }> | undefined;
      const type = changes?.['discount_type']?.[side];
      if (typeof type === 'string') {
        return this.discountText(type, value);
      }
    }
    return this.formatValue(field, value);
  }

  // 20 -> "20%" for a percent discount, "$20.00" for a fixed one
  private discountText(type: string, value: unknown): string {
    if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
      return this.formatValue('value', value);
    }
    return type === 'percent' ? `${Number(value)}%` : `$${Number(value).toFixed(2)}`;
  }

  // The flash sale products: a list (new sale) or {from, to} (an edit)
  private flashProductLines(products: unknown): string[] {
    const lineOf = (item: FlashLine) =>
      translate('admin.audit.flashProduct', {
        id: item.product_id,
        discount: this.discountText(item.discount_type, item.discount_value),
      });

    if (Array.isArray(products)) {
      return [translate('admin.audit.productsList'), ...(products as FlashLine[]).map(lineOf)];
    }
    if (products && typeof products === 'object') {
      const { from, to } = products as { from?: FlashLine[]; to?: FlashLine[] };
      // A side with no products says "none", so its heading is never left empty
      const linesOf = (list?: FlashLine[]) =>
        list?.length ? list.map(lineOf) : [translate('admin.audit.none')];
      return [
        translate('admin.audit.productsBefore'),
        ...linesOf(from),
        translate('admin.audit.productsAfter'),
        ...linesOf(to),
      ];
    }
    return [];
  }

  private formatValue(field: string, value: unknown): string {
    if (value === null || value === undefined || value === '') {
      return translate('admin.audit.empty');
    }
    if (typeof value === 'boolean') {
      return translate(value ? 'admin.audit.yes' : 'admin.audit.no');
    }
    // Dates: Phnom Penh time in the app's "medium" style, in the chosen language
    if (DATE_FIELDS.includes(field) && typeof value === 'string' && !Number.isNaN(Date.parse(value))) {
      return formatDate(value, 'medium', this.language.lang(), SHOP_UTC_OFFSET);
    }
    // A coupon's fixed / percent, with the words of the coupon form
    if (field === 'discount_type' && (value === 'fixed' || value === 'percent')) {
      return translate(`admin.coupons.${value}`);
    }
    // Money: the API sends numbers, or decimal text such as "19.90"
    if (MONEY_FIELDS.includes(field) && !Number.isNaN(Number(value))) {
      return `$${Number(value).toFixed(2)}`;
    }
    return String(value);
  }

  private formatRoles(value: unknown): string {
    if (!Array.isArray(value) || value.length === 0) {
      return translate('admin.audit.none');
    }
    return value
      .map((role) => translateOr(`admin.roles.${role}`, String(role)))
      .join(', ');
  }

  private reviewStatus(value: unknown): string {
    return translateOr(`admin.reviews.status.${value}`, String(value));
  }
}
