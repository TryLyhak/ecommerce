import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AdminOrder } from '../../models/admin-order.model';
import {
  ORDER_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
} from '../../models/order.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminOrderService } from '../../services/admin-order.service';
import { AdminAttentionService } from '../../services/admin-attention.service';
import { apiErrorMessage } from '../../utils/api-error';
import { focusMainHeading } from '../../utils/focus-main-heading';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { orderStatusTone } from '../../utils/status-tone';
import { Pagination } from '../../ui/pagination/pagination';
import { AdminFilters } from '../admin-filters/admin-filters';
import { keepScrollPlace } from '../list-url';

@Component({
  selector: 'app-admin-orders',
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, AdminFilters, Pagination],
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  templateUrl: './admin-orders.html',
})
export class AdminOrders {
  private orderService = inject(AdminOrderService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // How many orders wait for the staff: the same number as the menu badge (0 without permission)
  private attention = inject(AdminAttentionService);
  readonly waiting = computed(() => this.attention.counts().orders ?? 0);

  // The colour of a status chip
  readonly statusTone = orderStatusTone;

  // The choices for the filter menus (their names come from orders.status.* and so on)
  readonly statuses = ORDER_STATUSES;
  readonly paymentStatuses = PAYMENT_STATUSES;
  readonly methods = PAYMENT_METHODS;

  // Signals: the template updates automatically when they change
  orders = signal<AdminOrder[]>([]);
  search = signal('');
  status = signal('');
  paymentStatus = signal('');
  paymentMethod = signal('');
  onlyWaiting = signal(false); // ?attention=1: only the orders that wait for the staff
  sort = signal('newest');
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');

  hasFilters = computed(
    () =>
      !!(
        this.search() ||
        this.status() ||
        this.paymentStatus() ||
        this.paymentMethod() ||
        this.onlyWaiting() ||
        this.sort() !== 'newest'
      ),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  // The sorts the API knows; anything else in the address means the default
  private readonly sorts = ['newest', 'oldest', 'total_desc', 'total_asc'];

  ngOnInit(): void {
    // The filters live in the address (?status=shipped&page=2...), so Back, refresh
    // and a shared link keep them. Runs on first load and on every change.
    this.route.queryParamMap.subscribe((params) => {
      this.readFilters(params);
      const page = Number(params.get('page'));
      this.load(Number.isInteger(page) && page > 1 ? page : 1);
    });
  }

  // Address -> signals. Unknown values are ignored (someone may edit the address by hand).
  private readFilters(params: ParamMap): void {
    const pick = (name: string, allowed: readonly string[]) => {
      const value = params.get(name) ?? '';
      return allowed.includes(value) ? value : '';
    };
    this.search.set(params.get('search')?.trim() ?? '');
    this.status.set(pick('status', this.statuses));
    this.paymentStatus.set(pick('payment_status', this.paymentStatuses));
    this.paymentMethod.set(pick('payment_method', this.methods));
    this.onlyWaiting.set(pick('attention', ['1']) === '1');
    this.sort.set(pick('sort', this.sorts) || 'newest');
  }

  // Changes only the given parts of the address. A null (or empty) value removes that part.
  // A filter change starts again on page 1, unless the page itself is what changes.
  private updateUrl(changes: Record<string, string | number | null>): void {
    const clean = Object.fromEntries(
      Object.entries(changes).map(([key, value]) => [key, value === '' ? null : value]),
    );
    keepScrollPlace(this.router); // a filter change does not jump to the top
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: null, ...clean },
      queryParamsHandling: 'merge',
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.orderService
      .list({
        search: this.search(),
        status: this.status(),
        payment_status: this.paymentStatus(),
        payment_method: this.paymentMethod(),
        attention: this.onlyWaiting() ? '1' : '',
        sort: this.sort(),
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
          this.orders.set(response.data);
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

  // Each change writes the address; the queryParamMap subscription above then loads the list
  setStatus(event: Event): void {
    this.updateUrl({ status: this.valueOf(event) });
  }

  setPaymentStatus(event: Event): void {
    this.updateUrl({ payment_status: this.valueOf(event) });
  }

  setPaymentMethod(event: Event): void {
    this.updateUrl({ payment_method: this.valueOf(event) });
  }

  setSort(event: Event): void {
    const sort = this.valueOf(event);
    this.updateUrl({ sort: sort === 'newest' ? null : sort });
  }

  // The bar's one button. "Show them" clears the other filters, so the list has exactly the orders
  // the bar counted. "Show all orders" only takes this filter away.
  toggleWaiting(searchBox: HTMLInputElement): void {
    if (!this.onlyWaiting()) {
      searchBox.value = '';
      this.updateUrl({ attention: '1', search: null, status: null, payment_status: null, payment_method: null });
      return;
    }
    this.updateUrl({ attention: null });
    if (this.waiting() === 0) {
      focusMainHeading(); // the bar and its button disappear: keep the keyboard focus on the page
    }
  }

  applySearch(text: string): void {
    this.updateUrl({ search: text.trim() });
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.updateUrl({ search: null, status: null, payment_status: null, payment_method: null, attention: null, sort: null });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page > 1 ? page : null },
      queryParamsHandling: 'merge',
    });
  }

  private valueOf(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
