import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AdminPayment } from '../../models/admin-payment.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { apiErrorMessage } from '../../utils/api-error';
import { TranslatedTitleStrategy } from '../../i18n/translated-title.strategy';

// One payment: its facts, its refund and the diary of what the payment provider said.
// Read only: refunds are done from the order page.
@Component({
  selector: 'app-admin-payment-detail',
  imports: [CurrencyPipe, LocalDatePipe, PluralKeyPipe, RouterLink, TranslocoPipe],
  templateUrl: './admin-payment-detail.html',
  styleUrl: './admin-payment-detail.css',
})
export class AdminPaymentDetail {
  private paymentService = inject(AdminPaymentService);
  private route = inject(ActivatedRoute);

  payment = signal<AdminPayment | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');

  constructor() {
    // Tab title: the payment's reference, e.g. "Payment SS-PAY-123 | Scott Shop Admin"
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const payment = this.payment();
      return payment
        ? () => translate('admin.titles.paymentNumber', { number: payment.merchant_reference ?? '#' + payment.id })
        : null;
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.load(id);
    });
  }

  private load(id: number): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.errorMessage.set('');

    this.paymentService.get(id).subscribe({
      next: (payment) => {
        this.payment.set(payment);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          this.notFound.set(true);
        } else {
          this.errorMessage.set(apiErrorMessage(err));
        }
        this.loading.set(false);
      },
    });
  }

  // A known diary type gets a friendly name; anything new is shown as it is
  eventName(type: string): string {
    const key = 'admin.payments.event.' + type;
    const text = translate(key);
    return text === key ? type : text;
  }
}
