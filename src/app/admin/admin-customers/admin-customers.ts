import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AdminCustomer } from '../../models/admin-customer.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { apiErrorMessage } from '../../utils/api-error';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
@Component({
  selector: 'app-admin-customers',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, AdminFilters, Pagination],
  templateUrl: './admin-customers.html',
})
export class AdminCustomers {
  private customerService = inject(AdminCustomerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Signals: the template updates automatically when they change
  customers = signal<AdminCustomer[]>([]);
  search = signal('');
  activeFilter = signal(''); // '' = all accounts, '1' = active, '0' = deactivated
  sort = signal('newest');
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');

  hasFilters = computed(
    () => !!(this.search() || this.activeFilter() || this.sort() !== 'newest'),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    // The filters and page live in the address, so Back, a reload and a shared link keep them
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(valueFromUrl(params, 'search'));
      this.activeFilter.set(valueFromUrl(params, 'is_active', ['1', '0']));
      this.sort.set(valueFromUrl(params, 'sort', ['newest', 'oldest', 'name', 'ordered_desc']) || 'newest');
      this.load(pageFromUrl(params));
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.customerService
      .list({
        search: this.search(),
        is_active: this.activeFilter(),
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
          this.customers.set(response.data);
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
  setActiveFilter(event: Event): void {
    this.activeFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  setSort(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.writeUrl(1);
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.search.set('');
    this.activeFilter.set('');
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
        is_active: this.activeFilter(),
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
}
