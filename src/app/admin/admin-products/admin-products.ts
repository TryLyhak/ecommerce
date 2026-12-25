import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import {
  AdminProduct,
  PRODUCT_STATUSES,
  ProductStatus,
} from '../../models/admin-product.model';
import { Category } from '../../models/product.model';
import { AdminProductService } from '../../services/admin-product.service';
import { AuthService } from '../../services/auth.service';
import { CatalogService } from '../../services/catalog.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { LocalizedPipe } from '../../pipes/localized.pipe';
import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
import { recordStatusTone } from '../../utils/status-tone';
@Component({
  selector: 'app-admin-products',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [PluralKeyPipe, CurrencyPipe, RouterLink, TranslocoPipe, LocalizedPipe, AdminFilters, Pagination],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts {
  // The colour of a status chip
  readonly statusTone = recordStatusTone;

  private productService = inject(AdminProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private catalog = inject(CatalogService);
  private auth = inject(AuthService);

  // The choices for the status menu (their names come from admin.products.status.*)
  readonly statuses = PRODUCT_STATUSES;

  // What this person may do (the API checks every action again)
  readonly canUpdate = computed(() =>
    this.auth.hasPermission('products.update'),
  );
  readonly canDelete = computed(() =>
    this.auth.hasPermission('products.delete'),
  );
  readonly canCreate = computed(() =>
    this.auth.hasPermission('products.create'),
  );

  // Signals: the template updates automatically when they change
  products = signal<AdminProduct[]>([]);
  categories = signal<Category[]>([]);
  search = signal('');
  status = signal('');
  categoryId = signal('');
  lowStockOnly = signal(false);
  sort = signal('newest');
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');
  busyId = signal<number | null>(null); // the product whose change is being sent

  hasFilters = computed(
    () =>
      !!(
        this.search() ||
        this.status() ||
        this.categoryId() ||
        this.lowStockOnly() ||
        this.sort() !== 'newest'
      ),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    this.catalog.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error('Error loading categories:', err),
    });
    // The filters and page live in the address, so Back, a reload and a shared link keep them
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(valueFromUrl(params, 'search'));
      this.status.set(valueFromUrl(params, 'status', this.statuses));
      this.categoryId.set(valueFromUrl(params, 'category_id', /^\d+$/));
      this.lowStockOnly.set(params.get('low_stock') === '1');
      this.sort.set(valueFromUrl(params, 'sort', ['newest', 'oldest', 'name', 'stock_asc']) || 'newest');
      this.load(pageFromUrl(params));
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService
      .list({
        search: this.search(),
        status: this.status(),
        category_id: this.categoryId(),
        low_stock: this.lowStockOnly() ? 1 : undefined,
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

          // An empty page after page 1 (the last item was removed, or an old link to
          // ?page=999): show the last page that has products, in one step
          if (response.data.length === 0 && page > 1) {
            this.load(Math.max(1, Math.min(page - 1, response.meta.last_page)));
            return;
          }

          this.products.set(response.data);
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
  setStatusFilter(event: Event): void {
    this.status.set(this.valueOf(event));
    this.writeUrl(1);
  }

  setCategory(event: Event): void {
    this.categoryId.set(this.valueOf(event));
    this.writeUrl(1);
  }

  setSort(event: Event): void {
    this.sort.set(this.valueOf(event));
    this.writeUrl(1);
  }

  toggleLowStock(event: Event): void {
    this.lowStockOnly.set((event.target as HTMLInputElement).checked);
    this.writeUrl(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.writeUrl(1);
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.search.set('');
    this.status.set('');
    this.categoryId.set('');
    this.lowStockOnly.set(false);
    this.sort.set('newest');
    this.writeUrl(1);
  }

  // A filter change only writes the address; ngOnInit's subscription then loads the list
  private writeUrl(page: number): void {
    writeListUrl(
      this.router,
      this.route,
      {
        search: this.search(),
        status: this.status(),
        category_id: this.categoryId(),
        low_stock: this.lowStockOnly() ? '1' : '',
        sort: this.sort() === 'newest' ? '' : this.sort(),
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

  // The sale price counts only when it is lower than the normal price
  onSale(product: AdminProduct): boolean {
    return product.sale_price !== null && product.sale_price < product.price;
  }

  // The server decides (for a product with options: any active option at or under the warning level).
  // Out of stock gets its own label, so "Low" is only for products that still have some.
  isLowStock(product: AdminProduct): boolean {
    return product.total_stock > 0 && product.is_low_stock;
  }

  // Publish or archive
  changeStatus(product: AdminProduct, status: ProductStatus): void {
    if (this.busyId() !== null) {
      return;
    }

    // The texts live in admin.products.publish.* and admin.products.archive.*
    const group = status === 'active' ? 'admin.products.publish' : 'admin.products.archive';
    const done = translate(`${group}.done`);

    Swal.fire({
      titleText: translate(`${group}.title`),
      text: translate(`${group}.text`, { name: product.name }),
      icon: 'question',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      confirmButtonText: translate(`${group}.button`),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busyId.set(product.id);

      this.productService
        .setStatus(product.id, status)
        .pipe(finalize(() => this.busyId.set(null)))
        .subscribe({
          next: () => {
            showToast('success', done);
            this.load(this.currentPage());
          },
          error: (err) => showToast('error', apiErrorMessage(err)),
        });
    });
  }

  // Delete for good (the server refuses if the product was ever ordered)
  deleteProduct(product: AdminProduct): void {
    if (this.busyId() !== null) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.products.deleteTitle'),
      text: translate('admin.products.deleteText', { name: product.name }),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('admin.order.keepIt'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busyId.set(product.id);

      this.productService
        .remove(product.id)
        .pipe(finalize(() => this.busyId.set(null)))
        .subscribe({
          next: () => {
            showToast('success', translate('admin.products.deleted'));
            this.load(this.currentPage());
          },
          // For example: "This product cannot be deleted because it is used in other records. Archive it instead."
          error: (err) =>
            Swal.fire({
              icon: 'info',
              titleText: translate('admin.products.couldNotDelete'),
              text: apiErrorMessage(err),
              confirmButtonText: translate('common.ok'),
            }),
        });
    });
  }

  private valueOf(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
