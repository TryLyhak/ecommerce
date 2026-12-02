import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminOrder } from '../../models/admin-order.model';
import {
  ORDER_STATUS_LABELS,
  OrderStatus,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
  PaymentMethod,
  PaymentStatus,
} from '../../models/order.model';
import { AdminOrderService } from '../../services/admin-order.service';
import { apiErrorMessage } from '../../utils/api-error';

@Component({
  selector: 'app-admin-orders',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders {
  private orderService = inject(AdminOrderService);

  // Friendly texts and the choices for the filter menus
  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly paymentLabels = PAYMENT_STATUS_LABELS;
  readonly methodLabels = PAYMENT_METHOD_LABELS;
  readonly statuses = Object.keys(ORDER_STATUS_LABELS) as OrderStatus[];
  readonly paymentStatuses = Object.keys(
    PAYMENT_STATUS_LABELS,
  ) as PaymentStatus[];
  readonly methods = Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[];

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

  ngOnInit(): void {
    this.load(1);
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

  // Any filter change starts again from page 1
  setStatus(event: Event): void {
    this.status.set(this.valueOf(event));
    this.load(1);
  }

  setPaymentStatus(event: Event): void {
    this.paymentStatus.set(this.valueOf(event));
    this.load(1);
  }

  setPaymentMethod(event: Event): void {
    this.paymentMethod.set(this.valueOf(event));
    this.load(1);
  }

  setSort(event: Event): void {
    this.sort.set(this.valueOf(event));
    this.load(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.load(1);
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.search.set('');
    this.status.set('');
    this.paymentStatus.set('');
    this.paymentMethod.set('');
    this.sort.set('newest');
    this.load(1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }

  private valueOf(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
