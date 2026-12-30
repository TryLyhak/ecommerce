import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyPipe } from '@angular/common';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import {
  EMPTY,
  catchError,
  exhaustMap,
  filter,
  finalize,
  interval,
  switchMap,
} from 'rxjs';
import * as QRCode from 'qrcode';
import Swal from 'sweetalert2';
import { environment } from '../../environments/environment';
import { Order, OrderItem } from '../models/order.model';
import { OrderService } from '../services/order.service';
import { ClockService } from '../services/clock.service';
import { apiErrorMessage } from '../utils/api-error';
import { moneyText, orderTimeline } from '../utils/order-timeline';
import { KhqrCard } from './khqr-card/khqr-card';
import { ReturnRequestCard } from './return-request/return-request';
import { showToast } from '../utils/toast';
import { showMergeNotice } from '../utils/merge-notice';
import { CartStore } from '../services/cart-store.service';
import { TranslatedTitleStrategy } from '../i18n/translated-title.strategy';
import { ProvinceNamePipe } from '../pipes/province-name.pipe';
import { EmptyState } from '../ui/empty-state/empty-state';
import { orderStatusTone } from '../utils/status-tone';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';

@Component({
  selector: 'app-order-detail',
  imports: [CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, LocalizedPipe, KhqrCard, ReturnRequestCard, ProvinceNamePipe, EmptyState, LoadError],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css',
})
export class OrderDetail {
  // The colour of the status chip (the words say the status)
  readonly statusTone = orderStatusTone;

  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private destroyRef = inject(DestroyRef);
  private cart = inject(CartStore);
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);
  // The shop's clock (server time when known), so a phone clock that is wrong cannot end the
  // payment time early (and hide the QR) or show extra minutes
  private clock = inject(ClockService);

  // Friendly texts for the screen (never show the raw codes)


  // Signals: the template updates automatically when they change
  order = signal<Order | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)
  private orderId = 0;
  cancelling = signal(false);
  buyingAgain = signal(false);
  // "Buy again" is for orders that are over (delivered, cancelled or returned)
  canBuyAgain = computed(() => ['delivered', 'cancelled', 'returned'].includes(this.order()?.status ?? ''));
  justPlaced = signal(false); // true right after checkout, to show the "Thank you" banner
  simulating = signal(false);
  checking = signal(false); // the "I have paid, check now" button is waiting
  qrImage = signal(''); // the QR code drawn as a picture

  private lastQrText = '';

  // The online payment that is still waiting to be paid (null if there is none)
  pendingOnlinePayment = computed(() => {
    const order = this.order();

    if (
      !order ||
      order.status !== 'pending' ||
      order.payment_status !== 'pending' ||
      order.payment_method === 'cod'
    ) {
      return null;
    }

    return (
      (order.payments ?? []).find(
        // A payment under review was already paid by the customer: no QR, no waiting
        (payment) => payment.status === 'pending' && payment.method !== 'cod' && !payment.under_review,
      ) ?? null
    );
  });

  // The customer paid, but staff are checking the payment (it did not match automatically)
  paymentUnderReview = computed(() => (this.order()?.payments ?? []).some((payment) => payment.under_review));

  // Status changes, payments and refunds together, oldest first
  timeline = computed(() => {
    const order = this.order();
    return order ? orderTimeline(order) : [];
  });

  // The payments worth listing: received, closed, refunded or under review
  // (a payment still waiting for the money is shown in the "Pay" card instead)
  paymentHistory = computed(() =>
    (this.order()?.payments ?? []).filter((payment) => payment.status !== 'pending' || payment.under_review),
  );

  readonly moneyText = moneyText;

  // Put the same products in the cart again, at today's prices, and open the cart
  buyAgain(): void {
    const items = this.order()?.items ?? [];
    if (this.buyingAgain() || items.length === 0) {
      return;
    }

    // Bought with an option (e.g. "XL") that the shop has deleted since: leave it out,
    // or the customer could get the product without the option
    const optionGone = (item: OrderItem) => !!item.variant_options?.length && !item.variant_id;
    const wanted = items.filter((item) => !optionGone(item));
    const leftOut = items.filter(optionGone).map((item) => ({ product_id: item.product_id, reason: 'option_deleted' }));
    if (wanted.length === 0) {
      showToast('error', translate('orders.buyAgainNone'));
      return;
    }

    const orderPage = this.router.url;
    this.buyingAgain.set(true);
    this.cart
      .addMany(wanted.map((item) => ({ product_id: item.product_id, variant_id: item.variant_id ?? null, quantity: item.quantity })))
      .pipe(finalize(() => this.buyingAgain.set(false)))
      .subscribe({
        next: (result) => {
          if (result.merged === 0) {
            showToast('error', translate('orders.buyAgainNone'));
            return;
          }
          showMergeNotice({ ...result, skipped: [...result.skipped, ...leftOut] }, translate('orders.buyAgainDone'));
          // Not when the customer already went on to another page
          if (this.router.url === orderPage) {
            void this.router.navigateByUrl('/cart');
          }
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  // True when PayWay made the payment: the server must ASK PayWay whether it is paid
  isPayWay = computed(() => this.pendingOnlinePayment()?.gateway === 'payway');

  // The demo "simulate payment" button: only the pretend bank, and never in a production build
  canSimulate = computed(() => {
    const payment = this.pendingOnlinePayment();
    return !environment.production && !!payment?.is_sandbox && payment.gateway !== 'payway';
  });

  // The "Open in ABA Mobile" link. Angular blocks unknown link types (it would show "unsafe:"),
  // so we allow exactly one: a link that starts with abamobilebank:// and comes from our server.
  abaAppLink = computed<SafeUrl | null>(() => {
    const link = this.pendingOnlinePayment()?.deeplink ?? '';
    return link.startsWith('abamobilebank://') ? this.sanitizer.bypassSecurityTrustUrl(link) : null;
  });

  // A real PayWay KHQR: shown in the KHQR frame (the simulated KHQR keeps the plain fake QR)
  showKhqrCard = computed(() => this.isPayWay() && this.pendingOnlinePayment()?.method === 'khqr');

  // The big "Open in ABA Mobile" button is for ABA payments. KHQR shows a small link inside its card.
  abaButtonLink = computed(() => (this.showKhqrCard() || this.paymentExpired() ? null : this.abaAppLink()));

  // The payment time is over (on this screen). The QR is hidden and polling stops; the server
  // still decides: the expiry job asks PayWay one last time before it cancels the order.
  paymentExpired = computed(
    () => this.pendingOnlinePayment() !== null && !!this.order()?.payment_expires_at && this.secondsLeft() === 0,
  );

  // Seconds left to pay. This is only for display: the server decides when the time is really up.
  secondsLeft = computed(() => {
    const expires = this.order()?.payment_expires_at;
    if (!expires) {
      return 0;
    }
    return Math.max(
      0,
      // clock.now() updates every second, so the countdown moves by itself
      Math.floor((new Date(expires).getTime() - this.clock.now()) / 1000),
    );
  });

  // The countdown as minutes:seconds, e.g. 14:05
  countdown = computed(() => {
    const total = this.secondsLeft();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  });

  constructor() {
    // Tab title: the order number, e.g. "Order SS-20261213-EQ6P5P | Scott Shop"
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const order = this.order();
      return order ? () => translate('titles.orderNumber', { number: order.order_number }) : null;
    });
  }

  ngOnInit(): void {
    this.justPlaced.set(
      this.route.snapshot.queryParamMap.get('placed') === '1',
    );

    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.load(id);
    });

    // While an online payment is pending, ask the server for the order every 4 seconds.
    // For PayWay the server first asks PayWay itself (it works even without a callback).
    // exhaustMap waits for an answer before sending the next request.
    interval(4000)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        // Only while a payment is waiting and its time is not over (paid or cancelled = no pending payment)
        filter(() => this.pendingOnlinePayment() !== null && !this.paymentExpired()),
        exhaustMap(() => {
          const id = this.order()?.id;
          if (!id) {
            return EMPTY;
          }
          const fresh = this.isPayWay()
            ? this.orderService.checkPayment(id).pipe(switchMap(() => this.orderService.get(id)))
            : this.orderService.get(id);
          return fresh.pipe(catchError(() => EMPTY));
        }),
      )
      .subscribe((order) => this.applyOrder(order));
  }

  // "Try again" after the order could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.load(this.orderId);
  }

  load(id: number): void {
    this.orderId = id;
    this.loading.set(true);
    this.notFound.set(false);
    this.errorMessage.set('');

    this.orderService
      .get(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => {
          this.applyOrder(order);
          // After a "Try again" that worked, the button is gone: focus the page title
          if (this.retried()) {
            this.retried.set(false);
            focusMainHeading();
          }
        },
        error: (err) => {
          // The API answers 404 for an order that does not exist or belongs to someone else
          if (err instanceof HttpErrorResponse && err.status === 404) {
            this.notFound.set(true);
          } else {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // Shows a new version of the order, and tells the customer if something important changed
  applyOrder(next: Order): void {
    const before = this.order();
    this.order.set(next);
    this.updateQrImage();

    // Only compare two versions of the same order
    if (before && before.id === next.id) {
      if (before.payment_status !== 'paid' && next.payment_status === 'paid') {
        showToast('success', translate('orders.paidToast'));
      }
      if (before.status !== 'cancelled' && next.status === 'cancelled') {
        showToast('warning', translate('orders.cancelledToast'));
      }
    }
  }

  // Draws the QR code picture in the browser. The payment text is never sent to another website.
  private updateQrImage(): void {
    const text = this.pendingOnlinePayment()?.qr_payload ?? '';

    if (text === this.lastQrText) {
      return;
    }
    this.lastQrText = text;

    if (!text) {
      this.qrImage.set('');
      return;
    }

    QRCode.toDataURL(text, { width: 240, margin: 1 })
      .then((url) => {
        // Ignore the result if the text changed while the picture was being made
        if (text === this.lastQrText) {
          this.qrImage.set(url);
        }
      })
      .catch(() => this.qrImage.set(''));
  }

  // True when any payment of this order is a test payment
  isSandbox(order: Order): boolean {
    return (order.payments ?? []).some((payment) => payment.is_sandbox);
  }

  // Demo only: the sandbox "bank" confirms this customer's own payment
  simulatePayment(): void {
    const payment = this.pendingOnlinePayment();
    const order = this.order();

    if (!payment?.merchant_reference || !order || this.simulating()) {
      return;
    }

    this.simulating.set(true);

    this.orderService
      .simulatePayment(payment.merchant_reference)
      .pipe(finalize(() => this.simulating.set(false)))
      .subscribe({
        // Reload the order quietly: the page then shows it as paid
        next: () =>
          this.orderService
            .get(order.id)
            .subscribe((fresh) => this.applyOrder(fresh)),
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  // "I have paid, check now": the server asks PayWay at once (it decides, not the browser)
  checkNow(): void {
    const order = this.order();
    if (!order || this.checking()) {
      return;
    }

    this.checking.set(true);
    this.orderService
      .checkPayment(order.id)
      .pipe(
        switchMap(() => this.orderService.get(order.id)),
        finalize(() => this.checking.set(false)),
      )
      .subscribe({
        next: (fresh) => {
          this.applyOrder(fresh);
          if (fresh.payment_status !== 'paid') {
            showToast('info', translate('orders.notPaidYet'));
          }
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  cancelOrder(): void {
    const order = this.order();

    if (!order || !order.can_cancel || this.cancelling()) {
      return;
    }

    Swal.fire({
      titleText: translate('orders.cancelTitle'),
      text: translate('orders.cancelText', { number: order.order_number }),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('orders.cancelConfirm'),
      cancelButtonText: translate('orders.keepOrder'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.cancelling.set(true);

      this.orderService
        .cancel(order.id)
        .pipe(finalize(() => this.cancelling.set(false)))
        .subscribe({
          next: (updated) => {
            this.applyOrder(updated);
            this.justPlaced.set(false);
            showToast('success', translate('orders.cancelledDone'));
          },
          error: (err) => {
            // For example, staff confirmed the order a moment ago: show why, then the real status
            showToast('error', apiErrorMessage(err));
            this.load(order.id);
          },
        });
    });
  }
}
