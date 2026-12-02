import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import {
  AdminProduct,
  PRODUCT_STATUS_LABELS,
  ProductStatus,
} from '../../models/admin-product.model';
import { Category } from '../../models/product.model';
import { AdminProductService } from '../../services/admin-product.service';
import { AuthService } from '../../services/auth.service';
import { CatalogService } from '../../services/catalog.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-products',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts {
  private productService = inject(AdminProductService);
  private catalog = inject(CatalogService);
  private auth = inject(AuthService);

  // Friendly texts and the choices for the filter menus
  readonly statusLabels = PRODUCT_STATUS_LABELS;
  readonly statuses = Object.keys(PRODUCT_STATUS_LABELS) as ProductStatus[];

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
    this.load(1);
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

          // The last item of a page was removed: show the page before it
          if (response.data.length === 0 && page > 1) {
            this.load(page - 1);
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
    this.load(1);
  }

  setCategory(event: Event): void {
    this.categoryId.set(this.valueOf(event));
    this.load(1);
  }

  setSort(event: Event): void {
    this.sort.set(this.valueOf(event));
    this.load(1);
  }

  toggleLowStock(event: Event): void {
    this.lowStockOnly.set((event.target as HTMLInputElement).checked);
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
    this.categoryId.set('');
    this.lowStockOnly.set(false);
    this.sort.set('newest');
    this.load(1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }

  // The sale price counts only when it is lower than the normal price
  onSale(product: AdminProduct): boolean {
    return product.sale_price !== null && product.sale_price < product.price;
  }

  isLowStock(product: AdminProduct): boolean {
    return (
      product.stock_quantity > 0 &&
      product.stock_quantity <= product.low_stock_threshold
    );
  }

  // Publish or archive
  changeStatus(product: AdminProduct, status: ProductStatus): void {
    if (this.busyId() !== null) {
      return;
    }

    const texts: Record<
      string,
      { title: string; text: string; button: string; done: string }
    > = {
      active: {
        title: 'Publish this product?',
        text: `"${product.name}" will become visible in the shop.`,
        button: 'Yes, publish',
        done: 'Product published',
      },
      archived: {
        title: 'Archive this product?',
        text: `"${product.name}" will be hidden from the shop. Its order history is kept.`,
        button: 'Yes, archive',
        done: 'Product archived',
      },
    };
    const wording = texts[status];

    Swal.fire({
      title: wording.title,
      text: wording.text,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: wording.button,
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
            showToast('success', wording.done);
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
      title: 'Delete this product?',
      text: `"${product.name}" and its images will be removed for good. This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Keep it',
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
            showToast('success', 'Product deleted');
            this.load(this.currentPage());
          },
          // For example: "This product cannot be deleted because it is used in other records. Archive it instead."
          error: (err) =>
            Swal.fire({
              icon: 'info',
              title: 'Could not delete',
              text: apiErrorMessage(err),
            }),
        });
    });
  }

  private valueOf(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
