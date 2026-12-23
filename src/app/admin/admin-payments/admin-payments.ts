import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import {
  AdminPayment,
  AdminPaymentFilters,
  FLAG_FILTERS,
  PAYMENT_GATEWAYS,
  REFUND_FILTERS,
} from '../../models/admin-payment.model';
import { PAYMENT_METHODS, PAYMENT_STATUSES } from '../../models/order.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { apiErrorMessage } from '../../utils/api-error';

import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
import { paymentStatusTone } from '../../utils/status-tone';
// Every payment, newest first, with its order, customer and refund (needs payments.view)
@Component({
  selector: 'app-admin-payments',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [CurrencyPipe, LocalDatePipe, PluralKeyPipe, RouterLink, TranslocoPipe, AdminFilters, Pagination],
  templateUrl: './admin-payments.html',
  styleUrl: './admin-payments.css',
})
export class AdminPayments {
  // The colour of a payment status chip
  readonly statusTone = paymentStatusTone;

  private paymentService = inject(AdminPaymentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // The choices of the filter menus
  readonly statuses = PAYMENT_STATUSES;
  readonly methods = PAYMENT_METHODS;
  readonly gateways = PAYMENT_GATEWAYS;
  readonly refundFilters = REFUND_FILTERS;
  readonly flagFilters = FLAG_FILTERS;
  private readonly sorts = ['newest', 'oldest', 'amount_desc', 'amount_asc'];

  // The filters (they live in the address, so Back, refresh and a shared link keep them)
  search = signal('');
  status = signal('');
  method = signal('');
  gateway = signal('');
  refund = signal('');
  flag = signal('');
  dateFrom = signal('');
  dateTo = signal('');
  sort = signal('newest');

  payments = signal<AdminPayment[]>([]);
  awaitingRefunds = signal(0); // refunds approved but not sent in the PayWay portal yet
  openFlags = signal(0); // flagged payments waiting for a staff decision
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
        this.method() ||
        this.gateway() ||
        this.refund() ||
        this.flag() ||
        this.dateFrom() ||
        this.dateTo() ||
        this.sort() !== 'newest'
      ),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.readFilters(params);
      const page = Number(params.get('page'));
      this.load(Number.isInteger(page) && page > 1 ? page : 1);
    });
  }

  // Address -> signals. Unknown values are ignored (someone may edit the address by hand).
  private readFilters(params: ParamMap): void {
    const oneOf = (name: string, allowed: readonly string[]) => {
      const value = params.get(name) ?? '';
      return allowed.includes(value) ? value : '';
    };
    const day = (name: string) => {
      const value = params.get(name) ?? '';
      return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
    };

    this.search.set(params.get('search')?.trim() ?? '');
    this.status.set(oneOf('status', this.statuses));
    this.method.set(oneOf('method', this.methods));
    this.gateway.set(oneOf('gateway', this.gateways));
    this.refund.set(oneOf('refund', this.refundFilters));
    this.flag.set(oneOf('flag', this.flagFilters));
    this.dateFrom.set(day('date_from'));
    this.dateTo.set(day('date_to'));
    this.sort.set(oneOf('sort', this.sorts) || 'newest');
  }

  private load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    const filters: AdminPaymentFilters = {
      search: this.search(),
      status: this.status(),
      method: this.method(),
      gateway: this.gateway(),
      refund: this.refund(),
      flag: this.flag(),
      date_from: this.dateFrom(),
      date_to: this.dateTo(),
      sort: this.sort() === 'newest' ? undefined : this.sort(),
      page,
    };

    this.paymentService
      .list(filters)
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
          this.payments.set(response.data);
          this.awaitingRefunds.set(response.meta.awaiting_refunds);
          this.openFlags.set(response.meta.open_flags);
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

  // Each change writes the address; the subscription above then loads the list
  applySearch(text: string): void {
    this.updateUrl({ search: text.trim() });
  }

  setFilter(name: 'status' | 'method' | 'gateway' | 'refund' | 'flag' | 'sort', event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.updateUrl({ [name]: name === 'sort' && value === 'newest' ? null : value });
  }

  setDates(from: string, to: string): void {
    this.updateUrl({ date_from: from, date_to: to });
  }

  // The reminder's button: only the refunds still to send in PayWay
  showAwaitingRefunds(): void {
    this.updateUrl({ refund: 'awaiting_manual', status: null });
  }

  // The warning's button: only the flagged payments still waiting for a decision
  showOpenFlags(): void {
    this.updateUrl({ flag: 'open', status: null, refund: null });
  }

  clearFilters(...boxes: HTMLInputElement[]): void {
    boxes.forEach((box) => (box.value = ''));
    this.updateUrl({
      search: null,
      status: null,
      method: null,
      gateway: null,
      refund: null,
      flag: null,
      date_from: null,
      date_to: null,
      sort: null,
    });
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

  // Changes only the given parts of the address. A null (or empty) value removes that part.
  // A filter change starts again on page 1.
  private updateUrl(changes: Record<string, string | null>): void {
    const clean = Object.fromEntries(
      Object.entries(changes).map(([key, value]) => [key, value === '' ? null : value]),
    );
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: null, ...clean },
      queryParamsHandling: 'merge',
    });
  }
}
