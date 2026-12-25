import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminReview, ReviewCounts } from '../../models/admin-review.model';
import { ReviewStatus } from '../../models/review.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminReviewService } from '../../services/admin-review.service';
import { StarRating } from '../../star-rating/star-rating';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

type StatusFilter = ReviewStatus | '';
import { LocalizedPipe } from '../../pipes/localized.pipe';

import { Pagination } from '../../ui/pagination/pagination';
import { Tabs } from '../../ui/tabs/tabs';
import { recordStatusTone } from '../../utils/status-tone';
@Component({
  selector: 'app-admin-reviews',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [Tabs, LocalDatePipe, RouterLink, StarRating, TranslocoPipe, LocalizedPipe, Pagination],
  templateUrl: './admin-reviews.html',
  styleUrl: './admin-reviews.css',
})
export class AdminReviews {
  // The colour of a status chip
  readonly statusTone = recordStatusTone;

  private reviewService = inject(AdminReviewService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Signals: the template updates automatically when they change
  reviews = signal<AdminReview[]>([]);
  counts = signal<ReviewCounts>({ pending: 0, approved: 0, hidden: 0 });
  statusFilter = signal<StatusFilter>('pending'); // staff start with the reviews that wait for them
  search = signal('');
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');
  busyId = signal<number | null>(null); // the review being changed right now

  // The "All" tab shows the sum of the three statuses
  allCount = computed(() => {
    const counts = this.counts();
    return counts.pending + counts.approved + counts.hidden;
  });

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    // The filters and page live in the address, so Back, a reload and a shared link keep them
    this.route.queryParamMap.subscribe((params) => {
      // No status in the address = the Pending tab (the default); "all" = no status filter
      const status = valueFromUrl(params, 'status', ['pending', 'approved', 'hidden', 'all']);
      this.statusFilter.set((status === 'all' ? '' : status || 'pending') as StatusFilter);
      this.search.set(valueFromUrl(params, 'search'));
      this.load(pageFromUrl(params));
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.reviewService
      .list({ status: this.statusFilter(), search: this.search(), page })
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
          this.reviews.set(response.data);
          this.counts.set(response.counts);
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
  // A tab was chosen: the "all" tab means no status filter
  onTab(id: string): void {
    this.setStatus((id === 'all' ? '' : id) as StatusFilter);
  }

  setStatus(status: StatusFilter): void {
    this.statusFilter.set(status);
    this.writeUrl(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.writeUrl(1);
  }

  // A filter change only writes the address; ngOnInit's subscription then loads the list
  private writeUrl(page: number): void {
    writeListUrl(
      this.router,
      this.route,
      {
        status: this.statusFilter() === 'pending' ? '' : this.statusFilter() || 'all',
        search: this.search(),
      },
      page,
      () => this.load(page),
    );
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.lastPage()) {
      this.writeUrl(page);
    }
  }

  // ---- Actions ----

  changeStatus(review: AdminReview, status: ReviewStatus): void {
    if (this.busyId() !== null) {
      return;
    }

    this.busyId.set(review.id);
    this.reviewService
      .updateStatus(review.id, status)
      .pipe(finalize(() => this.busyId.set(null)))
      .subscribe({
        next: () => {
          showToast('success', translate(`admin.reviews.done.${status}`));
          // Reload: the review may belong to another tab now, and the counts change
          this.load(this.currentPage());
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  remove(review: AdminReview): void {
    if (this.busyId() !== null) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.reviews.deleteTitle'),
      text: translate('admin.reviews.deleteText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('common.delete'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busyId.set(review.id);
      this.reviewService
        .remove(review.id)
        .pipe(finalize(() => this.busyId.set(null)))
        .subscribe({
          next: () => {
            showToast('success', translate('admin.reviews.deleted'));
            // If this was the last review of the page, go one page back
            const page =
              this.reviews().length === 1 && this.currentPage() > 1
                ? this.currentPage() - 1
                : this.currentPage();
            this.load(page);
          },
          error: (err) => showToast('error', apiErrorMessage(err)),
        });
    });
  }
}
