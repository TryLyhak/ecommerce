import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, Location } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Order } from '../models/order.model';
import { OrderService } from '../services/order.service';
import { apiErrorMessage } from '../utils/api-error';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { Pagination } from '../ui/pagination/pagination';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';
import { orderStatusTone } from '../utils/status-tone';
@Component({
  selector: 'app-orders',
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, PageHeader, Breadcrumbs, EmptyState, Pagination, LoadError],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  private orderService = inject(OrderService);
  private location = inject(Location);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // The colour of the status chip (the words say the status)
  readonly statusTone = orderStatusTone;

  // Signals: the template updates automatically when they change
  orders = signal<Order[]>([]);
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)

  ngOnInit(): void {
    // The page lives in the address (?page=2), so Back from an order shows the same page
    this.route.queryParamMap.subscribe((params) => this.load(this.pageInAddress(params)));
  }

  // ?page= in the address; a missing or broken page means page 1
  private pageInAddress(params = this.route.snapshot.queryParamMap): number {
    const page = Number(params.get('page'));
    return Number.isInteger(page) && page > 1 ? page : 1;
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
          // After a "Try again" that worked, the button is gone: focus the page title
          if (this.retried()) {
            this.retried.set(false);
            focusMainHeading();
          }
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // "Try again" after the list could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.load(this.pageInAddress()); // the page asked for (currentPage only changes once a load works)
  }

  // Used by the Previous / Next buttons
  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    // The router then loads that page and scrolls to the top
    // replaceUrl: paging is not a Back step (the page's Back button still leaves the list)
    this.router.navigate([], { relativeTo: this.route, queryParams: { page: page > 1 ? page : null }, replaceUrl: true });
  }

  // How many items (quantities added up) are in an order
  itemCount(order: Order): number {
    return (order.items ?? []).reduce(
      (count, item) => count + item.quantity,
      0,
    );
  }
}
