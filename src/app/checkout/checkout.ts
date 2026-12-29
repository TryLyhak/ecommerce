import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, computed, inject, signal, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { finalize, forkJoin } from 'rxjs';
import { Address, DeliveryQuote } from '../models/address.model';
import { AddressService } from '../services/address.service';
import { CartStore } from '../services/cart-store.service';
import { CheckoutDraft } from '../services/checkout-draft.service';
import { DeliveryService } from '../services/delivery.service';
import { OrderService } from '../services/order.service';
import { apiErrorMessage, apiErrorMessages } from '../utils/api-error';
import { PaymentMethod, PaymentMode } from '../models/order.model';
import { PaymentService } from '../services/payment.service';
import { showToast } from '../utils/toast';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { ProvinceNamePipe } from '../pipes/province-name.pipe';
import { FieldErrorDirective } from '../directives/field-error.directive';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { Stepper } from '../ui/stepper/stepper';
import { ErrorSummary, FieldProblem } from '../ui/error-summary/error-summary';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';

// Which part of the page a refused field belongs to (the error summary links there)
const PART_FOR_FIELD: Record<string, string> = {
  address_id: 'part-address',
  payment_method: 'part-payment',
  coupon_code: 'coupon-code',
  redeem_points: 'redeem-points',
  customer_note: 'checkout-note',
};

@Component({
  selector: 'app-checkout',
  imports: [
    CurrencyPipe,
    RouterLink,
    TranslocoPipe,
    LocalizedPipe,
    ProvinceNamePipe,
    FieldErrorDirective,
    PageHeader,
    Breadcrumbs,
    EmptyState,
    Stepper,
    ErrorSummary,
    LoadError,
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnDestroy {
  private router = inject(Router);
  private draft = inject(CheckoutDraft);
  private addressService = inject(AddressService);
  private deliveryService = inject(DeliveryService);
  private orderService = inject(OrderService);
  private paymentService = inject(PaymentService);

  // The payment methods on the page. The server says which of them work right now.
  // Their names and hints are translation keys: orders.method.<value> and checkout.paymentHint.<value>
  readonly paymentOptions: { value: PaymentMethod }[] = [
    { value: 'cod' },
    { value: 'khqr' },
    { value: 'aba' },
    { value: 'acleda' },
  ];
  availableMethods = signal<PaymentMethod[]>(['cod']);
  sandboxMode = signal(false);
  paymentMode = signal<PaymentMode>('simulated');
  paymentMethod = signal<PaymentMethod>('cod');

  readonly cart = inject(CartStore);

  // Signals: the template updates automatically when they change
  addresses = signal<Address[]>([]);
  selectedAddressId = signal<number | null>(null);
  quote = signal<DeliveryQuote | null>(null); // the discount, fee and total, worked out by the server
  quoteLoading = signal(false);
  quoteError = signal('');
  quoteCanRetry = signal(false); // asking again can help (no connection, server error, too many requests)
  quoteRetried = signal(false); // "Try again" was pressed for the fee (for the keyboard focus)
  pageLoading = signal(true);
  loadError = signal('');
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)
  private orderPlaced = false;
  note = signal('');
  placing = signal(false);
  errors = signal<string[]>([]);

  // The same reasons for the error summary, each one linked to the part of the page it is about
  problems = signal<FieldProblem[]>([]);
  private errorSummary = viewChild(ErrorSummary);

  // ---- The total changed while the customer was on this page ----
  // The total on the screen when the server refused the order (null = nothing to agree to)
  private refusedTotal = signal<number | null>(null);
  // Set when the new quote has a different total: "Place order" stays off until the customer agrees
  totalChange = computed(() => {
    const before = this.refusedTotal();
    const quote = this.quote();
    return before !== null && quote !== null && quote.total !== before ? { before, now: quote.total } : null;
  });

  // The stepper only shows progress (0 Address, 1 Delivery, 2 Payment, 3 Review):
  // no address yet -> 0; waiting for the server's delivery fee -> 1; then a payment method is
  // always chosen (cash by default), so the customer is at the review.
  currentStep = computed(() => {
    if (this.selectedAddressId() === null) {
      return 0;
    }
    return this.quote() === null ? 1 : 3;
  });

  // ---- Coupon ----
  couponInput = signal(''); // what the customer is typing
  appliedCoupon = signal<string | null>(null); // the code the server accepted
  couponError = signal('');
  applyingCoupon = signal(false);

  // ---- Loyalty points ----
  pointsInput = signal(''); // what the customer is typing
  appliedPoints = signal<number | null>(null); // the points the server accepted
  pointsError = signal('');
  applyingPoints = signal(false);

  // The points box: shown when the programme is on and the customer can use points (or already does)
  loyalty = computed(() => this.quote()?.loyalty ?? null);
  showPointsBox = computed(() => {
    const info = this.loyalty();
    return !!info && info.enabled && (info.balance >= info.min_redeem || !!this.appliedPoints());
  });
  // What the whole balance is worth, e.g. 1250 points x $0.01 = $12.50
  balanceValue = computed(() => {
    const info = this.loyalty();
    return info ? Math.max(0, info.balance) * info.point_value : 0;
  });

  // One key per visit of this page. If the same key is sent twice
  // (a double-click or a retry), the server creates only one order.
  private idempotencyKey = this.orderService.newIdempotencyKey();

  // Used to ignore an old answer when the customer switches address quickly
  private quoteRequest = 0;

  // The Place order button works only when everything is ready
  canPlaceOrder = computed(
    () =>
      this.selectedAddressId() !== null &&
      this.quote() !== null &&
      this.totalChange() === null &&
      !this.quoteLoading() &&
      !this.applyingCoupon() &&
      !this.applyingPoints() &&
      !this.cart.hasIssues() &&
      this.cart.lines().length > 0 &&
      !this.placing(),
  );

  ngOnInit(): void {
    // Back from another page (e.g. "Add address"): the coupon, points and note chosen before.
    // The first quote sends them to the server, which checks them again.
    const saved = this.draft.read();
    if (saved) {
      this.appliedCoupon.set(saved.coupon);
      this.appliedPoints.set(saved.points);
      this.note.set(saved.note);
    }

    this.loadPage();

    // Ask the server which payment methods work right now
    this.paymentService.getMethods().subscribe({
      next: (info) => {
        this.availableMethods.set(info.methods);
        this.sandboxMode.set(info.sandbox);
        this.paymentMode.set(info.mode);
      },
      // If we cannot ask, offer only cash
      error: () => this.availableMethods.set(['cod']),
    });
  }

  // Leaving the page without ordering: remember the choices for when the customer comes back
  ngOnDestroy(): void {
    if (!this.orderPlaced) {
      this.draft.save({ coupon: this.appliedCoupon(), points: this.appliedPoints(), note: this.note() });
    }
  }

  // "Try again" after the page (or the cart) could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.loadPage();
  }

  private loadPage(): void {
    this.pageLoading.set(true);
    this.loadError.set('');

    // Load a fresh cart and the saved addresses together
    forkJoin({
      cart: this.cart.refresh(),
      addresses: this.addressService.list(),
    })
      .pipe(finalize(() => this.pageLoading.set(false)))
      .subscribe({
        next: ({ addresses }) => {
          this.addresses.set(addresses);

          // Start with the default address (the API lists it first)
          const chosen =
            addresses.find((address) => address.is_default) ?? addresses[0];
          if (chosen) {
            this.selectAddress(chosen.id);
          }
          // After a "Try again" that worked, the button is gone: focus the page title
          if (this.retried() && !this.cart.loadError()) {
            this.retried.set(false);
            focusMainHeading();
          }
        },
        error: (err) => this.loadError.set(apiErrorMessage(err)),
      });
  }

  selectAddress(id: number): void {
    this.selectedAddressId.set(id);
    this.loadQuote();
  }

  selectPayment(method: PaymentMethod): void {
    if (this.availableMethods().includes(method)) {
      this.paymentMethod.set(method);
    }
  }

  onNoteInput(event: Event): void {
    this.note.set((event.target as HTMLTextAreaElement).value);
  }

  onCouponInput(event: Event): void {
    this.couponInput.set((event.target as HTMLInputElement).value);
    this.couponError.set('');
  }

  // Ask the server to check the code. It answers with the new quote, or with a reason.
  applyCoupon(): void {
    const code = this.couponInput().trim();
    const addressId = this.selectedAddressId();

    if (!code || addressId === null || this.applyingCoupon()) {
      return;
    }

    this.applyingCoupon.set(true);
    this.couponError.set('');
    // An older quote answer that is still on its way must not overwrite this one, and this
    // answer is ignored if the customer changes the address meanwhile (a newer request)
    const requestNumber = ++this.quoteRequest;

    this.deliveryService
      .getQuote(addressId, code, this.appliedPoints())
      .pipe(finalize(() => this.applyingCoupon.set(false)))
      .subscribe({
        next: (quote) => {
          if (requestNumber !== this.quoteRequest) {
            return;
          }
          this.quote.set(quote);
          this.quoteLoading.set(false);
          this.quoteError.set(''); // an earlier failed fee must not hide the new total
          this.appliedCoupon.set(quote.discount?.code ?? code.toUpperCase());
          this.couponInput.set('');
          showToast('success', translate('checkout.couponToast'));
        },
        error: (err) => {
          if (requestNumber !== this.quoteRequest) {
            return;
          }
          // The coupon made the goods smaller, so the points no longer fit:
          // drop the points, say why, and try the coupon again
          if (this.appliedPoints() && this.isPointsError(err)) {
            this.dropPoints(err);
            // Start again after finalize() has switched "Checking..." off
            queueMicrotask(() => this.applyCoupon());
            return;
          }
          this.couponError.set(apiErrorMessage(err));
          this.afterRefusal();
        },
      });
  }

  // ---- Loyalty points ----

  onPointsInput(event: Event): void {
    this.pointsInput.set((event.target as HTMLInputElement).value);
    this.pointsError.set('');
  }

  // Fill in the most points this order can use (the server's number)
  useMaxPoints(): void {
    const max = this.loyalty()?.max_points ?? 0;
    this.pointsInput.set(max > 0 ? String(max) : '');
    this.pointsError.set('');
  }

  // Ask the server to check the points. It answers with the new quote, or with a reason.
  applyPoints(): void {
    const points = Math.floor(Number(this.pointsInput()));
    const addressId = this.selectedAddressId();

    if (!points || points <= 0 || addressId === null || this.applyingPoints()) {
      return;
    }

    this.applyingPoints.set(true);
    this.pointsError.set('');
    // An older quote answer must not overwrite this one; this one is ignored after a newer request
    const requestNumber = ++this.quoteRequest;

    this.deliveryService
      .getQuote(addressId, this.appliedCoupon(), points)
      .pipe(finalize(() => this.applyingPoints.set(false)))
      .subscribe({
        next: (quote) => {
          if (requestNumber !== this.quoteRequest) {
            return;
          }
          this.quote.set(quote);
          this.quoteLoading.set(false);
          this.appliedPoints.set(quote.loyalty.points);
          this.pointsInput.set('');
          showToast('success', translate('checkout.pointsToast'));
        },
        // For example "Use at least 100 points." (nothing else changes)
        error: (err) => {
          if (requestNumber !== this.quoteRequest) {
            return;
          }
          this.pointsError.set(apiErrorMessage(err));
          this.afterRefusal();
        },
      });
  }

  // The coupon or the points were refused. This request replaced any quote that was still
  // loading, so never leave "Calculating..." on screen (Place order would stay off):
  // keep the quote we have, or ask again for one (without the refused coupon or points).
  private afterRefusal(): void {
    if (this.quote()) {
      this.quoteLoading.set(false);
    } else {
      this.loadQuote();
    }
  }

  removePoints(): void {
    this.appliedPoints.set(null);
    this.pointsError.set('');
    this.loadQuote();
  }

  // The server refused the points: forget them and show its message
  private dropPoints(err: unknown): void {
    this.pointsError.set(apiErrorMessage(err));
    this.appliedPoints.set(null);
  }

  // True when the server refused because of the points
  private isPointsError(err: unknown): boolean {
    return err instanceof HttpErrorResponse && !!err.error?.errors?.redeem_points;
  }

  removeCoupon(): void {
    this.appliedCoupon.set(null);
    this.couponError.set('');
    this.loadQuote();
  }

  // "Try again" after the delivery fee could not be loaded. The address, coupon, points and note stay.
  retryQuote(): void {
    this.loadQuote(true);
  }

  // The customer agrees to the new total. "Place order" works again and sends this total.
  agreeToNewTotal(): void {
    this.refusedTotal.set(null);
    // This button is gone now: move the keyboard focus to the "Place order" button on the screen
    // (computers show the one in the summary, phones the one in the bar at the bottom)
    setTimeout(() => {
      const buttons = Array.from(document.querySelectorAll<HTMLElement>('.place-button, .place-bar-button'));
      buttons.find((button) => button.getClientRects().length > 0)?.focus();
    });
  }

  // Ask the server for the discount, the delivery fee and the total for the chosen address
  private loadQuote(retried = false): void {
    const addressId = this.selectedAddressId();

    if (addressId === null || this.cart.lines().length === 0) {
      this.quote.set(null);
      return;
    }

    const requestNumber = ++this.quoteRequest;
    this.quoteLoading.set(true);
    this.quoteError.set('');
    this.quoteRetried.set(retried);
    this.quote.set(null);

    this.deliveryService.getQuote(addressId, this.appliedCoupon(), this.appliedPoints()).subscribe({
      next: (quote) => {
        if (requestNumber === this.quoteRequest) {
          this.quote.set(quote);
          this.quoteLoading.set(false);
          if (this.totalChange()) {
            // Unless the reasons of the refused order (the error summary) already have the focus
            if (this.problems().length === 0) {
              setTimeout(() => document.getElementById('total-change')?.focus());
            }
            return;
          }
          // The same total as before the refusal: nothing to agree to
          this.refusedTotal.set(null);
          if (retried) {
            this.focusDeliveryHeading();
          }
        }
      },
      error: (err) => {
        if (requestNumber !== this.quoteRequest) {
          return;
        }

        // The coupon is not valid any more (the cart changed, it expired...):
        // drop it, say why, and ask again without it
        if (this.appliedCoupon() && this.isCouponError(err)) {
          this.couponError.set(apiErrorMessage(err));
          this.appliedCoupon.set(null);
          this.loadQuote(retried);
          return;
        }

        // The points do not fit any more (the cart or the balance changed): drop them too
        if (this.appliedPoints() && this.isPointsError(err)) {
          this.dropPoints(err);
          this.loadQuote(retried);
          return;
        }

        this.quoteError.set(apiErrorMessage(err));
        this.quoteCanRetry.set(this.isTemporaryError(err));
        this.quoteLoading.set(false);
      },
    });
  }

  // The "Try again" button is gone after it worked: put the keyboard focus on the Delivery heading,
  // unless the customer has already moved to another part of the page
  private focusDeliveryHeading(): void {
    setTimeout(() => {
      if (document.activeElement === document.body) {
        document.getElementById('part-delivery')?.focus();
      }
    });
  }

  // True when the same question can get a better answer later: no connection (0), too many
  // requests (429) or a server error (5xx). "We do not deliver there" (422) stays the same.
  private isTemporaryError(err: unknown): boolean {
    return err instanceof HttpErrorResponse && (err.status === 0 || err.status === 429 || err.status >= 500);
  }

  // True when the server refused because its total is not the one on the screen
  private isTotalChangedError(err: unknown): boolean {
    return err instanceof HttpErrorResponse && err.error?.code === 'checkout_total_changed';
  }

  // True when the server refused because of the coupon (not because of the address)
  private isCouponError(err: unknown): boolean {
    return err instanceof HttpErrorResponse && !!err.error?.errors?.coupon_code;
  }

  placeOrder(): void {
    const addressId = this.selectedAddressId();
    const quote = this.quote();

    // The button is switched off in these cases, but we check again anyway
    if (addressId === null || quote === null || !this.canPlaceOrder()) {
      return;
    }

    this.placing.set(true);
    this.errors.set([]);
    this.problems.set([]);

    const note = this.note().trim();

    this.orderService
      .checkout({
        address_id: addressId,
        payment_method: this.paymentMethod(),
        customer_note: note || undefined,
        coupon_code: this.appliedCoupon() ?? undefined,
        redeem_points: this.appliedPoints() ?? undefined,
        expected_total: quote.total, // what the customer sees now; the server compares it with its own total
        idempotency_key: this.idempotencyKey,
      })
      .pipe(finalize(() => this.placing.set(false)))
      .subscribe({
        next: (response) => {
          // The order is placed: forget the coupon, points and note chosen for it
          this.orderPlaced = true;
          this.draft.clear();
          // The server emptied the cart, so reload it to show an empty cart
          this.cart.refresh().subscribe();
          // Go to the order page, which shows a "Thank you" banner
          this.router.navigate(['/orders', response.data.id], {
            queryParams: { placed: 1 },
          });
        },
        error: (err) => {
          // The points were refused (e.g. the balance changed in another tab): drop them
          if (this.isPointsError(err)) {
            this.dropPoints(err);
          }

          // Nothing was changed on the server. Reload the real cart and fee. When the new total is
          // different (for any reason, also an expired coupon), the customer must agree to it first.
          this.refusedTotal.set(quote.total);
          // Show why the order was refused. A changed total has its own message (#total-change).
          if (!this.isTotalChangedError(err)) {
            this.errors.set(apiErrorMessages(err));
            this.problems.set(this.toProblems(err));
          }
          this.cart.refresh().subscribe(() => this.loadQuote());
          // Move the keyboard focus to the summary of reasons (it scrolls into view too)
          setTimeout(() => this.errorSummary()?.focus());
        },
      });
  }

  // The refused order's reasons, each with the id of the part it is about.
  // The words are the same as apiErrorMessages() gives; anything else links to the review part.
  private toProblems(err: unknown): FieldProblem[] {
    const fields = err instanceof HttpErrorResponse ? err.error?.errors : null;
    if (err instanceof HttpErrorResponse && err.status === 422 && fields && typeof fields === 'object') {
      const problems = Object.entries(fields as Record<string, string[]>).flatMap(([field, messages]) =>
        messages.map((message) => ({ fieldId: PART_FOR_FIELD[field] ?? 'part-review', message })),
      );
      if (problems.length > 0) {
        return problems;
      }
    }
    return this.errors().map((message) => ({ fieldId: 'part-review', message }));
  }
}
