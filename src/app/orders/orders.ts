import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, Location } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Order } from '../models/order.model';
import { OrderService } from '../services/order.service';
import { apiErrorMessage } from '../utils/api-error';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { Pagination } from '../ui/pagination/pagination';
import { orderStatusTone } from '../utils/status-tone';
@Component({
  selector: 'app-orders',
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, PageHeader, Breadcrumbs, EmptyState, Pagination],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  private orderService = inject(OrderService);
  private location = inject(Location);
  private router = inject(Router);

  // The colour of the status chip (the words say the status)
  readonly statusTone = orderStatusTone;

  // Signals: the template updates automatically when they change
  orders = signal<Order[]>([]);
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.load(1);
  }

  goBack(): void {
    if (history.state?.fromOrderDetail === true) {
      this.router.navigateByUrl('/product-page', { replaceUrl: true });
      return;
    }

    const navigationId = history.state?.navigationId;

    if (typeof navigationId === 'number' && navigationId > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/product-page', { replaceUrl: true });
  }

  load(page: number): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.orderService
      .list(page)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.orders.set(response.data);
          this.currentPage.set(response.meta.current_page);
          this.lastPage.set(response.meta.last_page);
          this.total.set(response.meta.total);
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // Used by the Previous / Next buttons
  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // How many items (quantities added up) are in an order
  itemCount(order: Order): number {
    return (order.items ?? []).reduce(
      (count, item) => count + item.quantity,
      0,
    );
  }
}
