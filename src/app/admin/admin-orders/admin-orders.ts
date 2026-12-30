import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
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
  styleUrl: './admin-orders.css',
})
export class AdminOrders {
  private orderService = inject(AdminOrderService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // The colour of a status chip
  readonly statusTone = orderStatusTone;

  // The choices for the filter menus (their names come from orders.status.* and so on)
  readonly statuses = ORDER_STATUSES;
  readonly returnFilters = ['requested', 'approved'] as const; // delivered orders with a return request
  readonly paymentStatuses = PAYMENT_STATUSES;
  readonly methods = PAYMENT_METHODS;

  // Signals: the template updates automatically when they change
  orders = signal<AdminOrder[]>([]);
  search = signal('');
  status = signal('');
  paymentStatus = signal('');
  paymentMethod = signal('');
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
        this.sort() !== 'newest'
      ),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;
  private wantedPage = 1; // the page in the address

  // The sorts the API knows; anything else in the address means the default
  private readonly sorts = ['newest', 'oldest', 'total_desc', 'total_asc'];

  constructor() {
    // The server sent new menu numbers (a new order, or another staff member changed one):
    // load the same list again, quietly. The first numbers come while the list loads anyway.
    const counts = inject(AdminAttentionService).counts;
    let first = true;
    effect(() => {
      if (Object.keys(counts()).length === 0) {
        return; // no numbers yet, or not allowed
      }
      if (first) {
        first = false;
        return;
      }
      untracked(() => this.load(this.wantedPage, true));
    });
  }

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
    this.status.set(pick('status', [...this.statuses, ...this.returnFilters.map((value) => `return_${value}`)]));
    this.paymentStatus.set(pick('payment_status', this.paymentStatuses));
    this.paymentMethod.set(pick('payment_method', this.methods));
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

  // quietly: the list stays on the screen until the new one is there, and a failure changes nothing
  load(page: number, quietly = false): void {
    const requestNumber = ++this.requestNumber;
    this.wantedPage = page;
    if (!quietly) {
      this.loading.set(true);
      this.errorMessage.set('');
    }

    // "return_requested" and "return_approved" sit in the status menu, but are their own filter in the API
    const returns = this.returnFilters.find((value) => this.status() === `return_${value}`) ?? '';

    this.orderService
      .list({
        search: this.search(),
        status: returns ? '' : this.status(),
        return_request: returns,
        payment_status: this.paymentStatus(),
        payment_method: this.paymentMethod(),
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
          this.errorMessage.set('');
          this.orders.set(response.data);
          this.currentPage.set(response.meta.current_page);
          this.lastPage.set(response.meta.last_page);
          this.total.set(response.meta.total);

          // This page became empty meanwhile (its last orders moved out of the filter): go to the last page
          if (quietly && response.data.length === 0 && page > response.meta.last_page) {
            this.goToPage(response.meta.last_page);
          }
        },
        error: (err) => {
          // (a quiet load may have taken over from one the staff member is waiting for)
          if (requestNumber === this.requestNumber && (!quietly || this.loading())) {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // A new order: the shop must confirm it now. The same rule as the number in the menu
  // (Order::scopeNeedsAttention in the API). An unpaid online order still waits for the customer.
  isNew(order: AdminOrder): boolean {
    return order.status === 'pending' && (order.payment_method === 'cod' || order.payment_status === 'paid');
  }

  // The customer still has the order and asked to send it back ('' = no open request)
  openReturn(order: AdminOrder): 'requested' | 'approved' | '' {
    const status = order.return_request?.status;
    return order.status === 'delivered' && status && status !== 'refused' ? status : '';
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

  applySearch(text: string): void {
    this.updateUrl({ search: text.trim() });
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.updateUrl({ search: null, status: null, payment_status: null, payment_method: null, sort: null });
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
