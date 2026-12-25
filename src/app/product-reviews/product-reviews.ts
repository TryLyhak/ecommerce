import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { Product } from '../models/product.model';
import {
  Review,
  ReviewInput,
  ReviewStatus,
  ReviewSummary,
} from '../models/review.model';
import { ReviewService } from '../services/review.service';
import { AuthService } from '../services/auth.service';
import { StarRating } from '../star-rating/star-rating';
import { showToast } from '../utils/toast';
import { apiErrorMessage } from '../utils/api-error';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { Pagination } from '../ui/pagination/pagination';
import { injectSignInQuery } from '../utils/sign-in-query';
// What a customer sees next to their own review (translation keys)
const STATUS_LABELS: Record<ReviewStatus, string> = {
  pending: 'reviews.status.pending',
  approved: 'reviews.status.approved',
  hidden: 'reviews.status.hidden',
};

@Component({
  selector: 'app-product-reviews',
  imports: [PluralKeyPipe, LocalDatePipe, ReactiveFormsModule, FORM_ERRORS, RouterLink, StarRating, TranslocoPipe, Pagination],
  templateUrl: './product-reviews.html',
  styleUrl: './product-reviews.css',
})
export class ProductReviews {
  // The product page passes the product in
  readonly product = input.required<Product>();
  /** false: the page already names this part (e.g. the "Reviews" accordion title) */
  readonly showTitle = input(true);

  private reviewService = inject(ReviewService);
  private fb = inject(FormBuilder);
  auth = inject(AuthService);
  // "Sign in" comes back to this product page afterwards
  readonly signInQuery = injectSignInQuery();

  readonly pickerStars = [1, 2, 3, 4, 5]; // the stars of the form
  readonly barStars = [5, 4, 3, 2, 1]; // the bars above the list

  // The list of approved reviews
  reviews = signal<Review[]>([]);
  summary = signal<ReviewSummary>({ average: 0, count: 0, distribution: {} });
  currentPage = signal(1);
  lastPage = signal(1);
  loading = signal(true);
  errorMessage = signal('');

  // My own review and whether I may write one
  mine = signal<Review | null>(null);
  hasPurchased = signal(false);

  // The form
  formOpen = signal(false);
  saving = signal(false);
  formRating = signal(0);
  hoverRating = signal(0);
  ratingError = signal('');

  form = this.fb.nonNullable.group({
    title: ['', [Validators.maxLength(100)]],
    comment: ['', [Validators.maxLength(2000)]],
  });

  // Only these two decide when the reviews load again. A new product object for the same
  // product (new prices) or a new user object (a language change) is not a reason to close
  // a half-written review.
  private readonly slug = computed(() => this.product().slug);
  private readonly userId = computed(() => this.auth.user()?.id ?? null);

  constructor() {
    // Runs again when another product is shown, or when someone signs in or out
    effect(() => {
      this.slug();
      const userId = this.userId();

      untracked(() => {
        this.formOpen.set(false);
        this.loadReviews(1);
        this.loadMine(userId !== null);
      });
    });
  }

  // ---- Loading ----

  loadReviews(page: number): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.reviewService
      .list(this.product().slug, page)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.reviews.set(response.data);
          this.summary.set(response.summary);
          this.currentPage.set(response.meta.current_page);
          this.lastPage.set(response.meta.last_page);
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  private loadMine(signedIn: boolean): void {
    if (!signedIn) {
      this.mine.set(null);
      this.hasPurchased.set(false);
      return;
    }

    this.reviewService.mine(this.product().id).subscribe({
      next: (response) => {
        this.mine.set(response.data);
        this.hasPurchased.set(response.has_purchased);
      },
      error: () => {
        this.mine.set(null);
        this.hasPurchased.set(false);
      },
    });
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.lastPage()) {
      this.loadReviews(page);
    }
  }

  // ---- The form ----

  // Open the form empty, or filled with my review when I edit it
  openForm(): void {
    const existing = this.mine();

    this.form.reset({
      title: existing?.title ?? '',
      comment: existing?.comment ?? '',
    });
    this.formRating.set(existing?.rating ?? 0);
    this.ratingError.set('');
    this.formOpen.set(true);
  }

  cancelForm(): void {
    this.formOpen.set(false);
  }

  setRating(stars: number): void {
    this.formRating.set(stars);
    this.ratingError.set('');
  }

  // The star reached with Tab: the chosen one, or the first while none is chosen
  readonly tabStar = computed(() => this.formRating() || 1);

  // Like radio buttons: the arrow keys, Home and End move to another star and choose it
  onStarKey(event: KeyboardEvent, stars: number): void {
    const count = this.pickerStars.length;
    const moves: Record<string, number> = {
      ArrowRight: stars + 1,
      ArrowDown: stars + 1,
      ArrowLeft: stars - 1,
      ArrowUp: stars - 1,
      Home: 1,
      End: count,
    };
    if (!(event.key in moves)) {
      return;
    }
    event.preventDefault(); // the arrows must not scroll the page
    const next = ((moves[event.key] - 1 + count) % count) + 1; // past the last star: back to the first
    this.setRating(next);
    const group = (event.currentTarget as HTMLElement).parentElement;
    group?.querySelectorAll<HTMLElement>('[role="radio"]')[next - 1]?.focus();
  }

  submit(): void {
    if (this.saving()) {
      return;
    }

    if (this.formRating() === 0) {
      this.ratingError.set('reviews.ratingRequired'); // a translation key
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const input: ReviewInput = {
      rating: this.formRating(),
      title: value.title.trim() || null,
      comment: value.comment.trim() || null,
    };

    const existing = this.mine();
    const request = existing
      ? this.reviewService.update(existing.id, input)
      : this.reviewService.create(this.product().id, input);

    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (response) => {
        this.mine.set(response.data);
        this.formOpen.set(false);
        showToast('success', response.message);
        this.loadReviews(1);
      },
      error: (err) => showToast('error', apiErrorMessage(err)),
    });
  }

  // ---- Deleting my review ----

  remove(): void {
    const existing = this.mine();
    if (!existing) {
      return;
    }

    Swal.fire({
      titleText: translate('reviews.deleteTitle'),
      text: translate('common.cannotUndo'),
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

      this.reviewService.remove(existing.id).subscribe({
        next: () => {
          this.mine.set(null);
          showToast('success', translate('reviews.deleted'));
          this.loadReviews(1);
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
    });
  }

  // ---- Showing things ----

  statusLabel(status: ReviewStatus): string {
    return STATUS_LABELS[status];
  }

  // The width of one bar of the 5-to-1 chart, as a percentage
  percent(stars: number): number {
    const summary = this.summary();
    if (summary.count === 0) {
      return 0;
    }
    return Math.round(
      ((summary.distribution[stars] ?? 0) / summary.count) * 100,
    );
  }
}
