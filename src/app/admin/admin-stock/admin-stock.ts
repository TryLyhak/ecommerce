import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { STOCK_REASONS, StockFilters, StockMovement } from '../../models/stock.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { AdminStockService } from '../../services/admin-stock.service';
import { apiErrorMessage } from '../../utils/api-error';

// The stock history: every change of stock, newest first (needs inventory.view)
import { LocalizedPipe, localizedField } from '../../pipes/localized.pipe';
import { LanguageService } from '../../services/language.service';

import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
@Component({
  selector: 'app-admin-stock',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [LocalDatePipe, PluralKeyPipe, RouterLink, TranslocoPipe, LocalizedPipe, AdminFilters, Pagination],
  templateUrl: './admin-stock.html',
  styleUrl: './admin-stock.css',
})
export class AdminStock {
  private stockService = inject(AdminStockService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private language = inject(LanguageService);

  readonly reasons = STOCK_REASONS;

  // The filters (they live in the address, so Back, refresh and a shared link keep them)
  search = signal('');
  reason = signal('');
  order = signal('');
  productId = signal('');
  dateFrom = signal('');
  dateTo = signal('');

  movements = signal<StockMovement[]>([]);
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');

  hasFilters = computed(
    () => !!(this.search() || this.reason() || this.order() || this.productId() || this.dateFrom() || this.dateTo()),
  );

  // The product of the "Product: ..." filter (its name comes from the first row, in Khmer when there is one)
  productName = computed(() => {
    const id = Number(this.productId());
    const product = this.movements().find((row) => row.product?.id === id)?.product;
    return product ? localizedField(product, 'name', this.language.lang()) : `#${id}`;
  });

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
    const day = (name: string) => {
      const value = params.get(name) ?? '';
      return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
    };
    const reason = params.get('reason') ?? '';
    const productId = params.get('product_id') ?? '';

    this.search.set(params.get('search')?.trim() ?? '');
    this.reason.set((STOCK_REASONS as readonly string[]).includes(reason) ? reason : '');
    this.order.set(params.get('order')?.trim() ?? '');
    this.productId.set(/^\d+$/.test(productId) ? productId : '');
    this.dateFrom.set(day('date_from'));
    this.dateTo.set(day('date_to'));
  }

  private load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    const filters: StockFilters = {
      search: this.search(),
      reason: this.reason(),
      order: this.order(),
      product_id: this.productId(),
      date_from: this.dateFrom(),
      date_to: this.dateTo(),
      page,
    };

    this.stockService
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
          this.movements.set(response.data);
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
  applySearch(text: string, orderNumber: string): void {
    this.updateUrl({ search: text.trim(), order: orderNumber.trim() });
  }

  setReason(event: Event): void {
    this.updateUrl({ reason: (event.target as HTMLSelectElement).value });
  }

  setDates(from: string, to: string): void {
    this.updateUrl({ date_from: from, date_to: to });
  }

  removeProductFilter(): void {
    this.updateUrl({ product_id: null });
  }

  clearFilters(...boxes: HTMLInputElement[]): void {
    boxes.forEach((box) => (box.value = ''));
    this.updateUrl({ search: null, reason: null, order: null, product_id: null, date_from: null, date_to: null });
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
