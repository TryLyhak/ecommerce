import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  EMPTY,
  catchError,
  exhaustMap,
  filter,
  finalize,
  interval,
} from 'rxjs';
import * as QRCode from 'qrcode';
import Swal from 'sweetalert2';
import { environment } from '../../environments/environment';
import {
  Order,
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../models/order.model';
import { OrderService } from '../services/order.service';
import { apiErrorMessage } from '../utils/api-error';
import { showToast } from '../utils/toast';

@Component({
  selector: 'app-order-detail',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css',
})
export class OrderDetail {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private destroyRef = inject(DestroyRef);

  // Friendly texts for the screen (never show the raw codes)
  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly paymentLabels = PAYMENT_STATUS_LABELS;
  readonly methodLabels = PAYMENT_METHOD_LABELS;

  // The demo "simulate payment" button exists only outside production builds
  readonly canSimulate = !environment.production;

  // Signals: the template updates automatically when they change
  order = signal<Order | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');
  cancelling = signal(false);
  justPlaced = signal(false); // true right after checkout, to show the "Thank you" banner
  simulating = signal(false);
  qrImage = signal(''); // the QR code drawn as a picture
  now = signal(Date.now()); // updated every second, for the countdown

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
        (payment) => payment.status === 'pending' && payment.method !== 'cod',
      ) ?? null
    );
  });

  // Seconds left to pay. This is only for display: the server decides when the time is really up.
  secondsLeft = computed(() => {
    const expires = this.order()?.payment_expires_at;
    if (!expires) {
      return 0;
    }
    return Math.max(
      0,
      Math.floor((new Date(expires).getTime() - this.now()) / 1000),
    );
  });

  // The countdown as minutes:seconds, e.g. 14:05
  countdown = computed(() => {
    const total = this.secondsLeft();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  });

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

    // A tick every second for the countdown (stops by itself when the page closes)
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.now.set(Date.now()));

    // While an online payment is pending, ask the server for the order every 4 seconds.
    // exhaustMap waits for an answer before sending the next request.
    interval(4000)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter(() => this.pendingOnlinePayment() !== null),
        exhaustMap(() => {
          const id = this.order()?.id;
          if (!id) {
            return EMPTY;
          }
          return this.orderService.get(id).pipe(catchError(() => EMPTY));
        }),
      )
      .subscribe((order) => this.applyOrder(order));
  }

  private load(id: number): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.errorMessage.set('');

    this.orderService
      .get(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => this.applyOrder(order),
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
  private applyOrder(next: Order): void {
    const before = this.order();
    this.order.set(next);
    this.updateQrImage();

    // Only compare two versions of the same order
    if (before && before.id === next.id) {
      if (before.payment_status !== 'paid' && next.payment_status === 'paid') {
        showToast('success', 'Payment received. Thank you!');
      }
      if (before.status !== 'cancelled' && next.status === 'cancelled') {
        showToast('warning', 'This order was cancelled.');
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

  cancelOrder(): void {
    const order = this.order();

    if (!order || !order.can_cancel || this.cancelling()) {
      return;
    }

    Swal.fire({
      title: 'Cancel this order?',
      text: `Order ${order.order_number} will be cancelled.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, cancel it',
      cancelButtonText: 'Keep my order',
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
            showToast('success', 'Order cancelled');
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
