import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AdminPayment, FlagAction } from '../../models/admin-payment.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { moneyIn, openFlagDialog } from '../flag-dialogs';
import { TranslatedTitleStrategy } from '../../i18n/translated-title.strategy';
import { paymentStatusTone } from '../../utils/status-tone';

// One payment: its facts, its refund and the diary of what the payment provider said.
// A FLAGGED payment (paid at the provider, not accepted) is decided here: review, confirm or refund.
// Other refunds are done from the order page.
@Component({
  selector: 'app-admin-payment-detail',
  host: { class: 'admin-new admin-list admin-detail' },
  imports: [CurrencyPipe, LocalDatePipe, PluralKeyPipe, RouterLink, TranslocoPipe],
  templateUrl: './admin-payment-detail.html',
  styleUrl: './admin-payment-detail.css',
})
export class AdminPaymentDetail {
  // Colour of the status chip (the text always says the status too)
  readonly payTone = paymentStatusTone;

  private paymentService = inject(AdminPaymentService);
  private route = inject(ActivatedRoute);
  private auth = inject(AuthService);

  payment = signal<AdminPayment | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');
  busy = signal(false);

  readonly moneyIn = moneyIn;

  // The permission each decision needs (confirm by hand: super_admin only)
  private readonly permissionFor: Record<FlagAction, string> = {
    review: 'payments.verify',
    confirm: 'payments.confirm_manual',
    refund: 'payments.refund',
  };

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

  // The decisions the server allows now AND this user's role may make, in a fixed order
  flagActions(payment: AdminPayment): FlagAction[] {
    return (['confirm', 'refund', 'review'] as FlagAction[]).filter(
      (action) => payment.flag_actions.includes(action) && this.auth.hasPermission(this.permissionFor[action]),
    );
  }

  async decide(action: FlagAction): Promise<void> {
    const payment = this.payment();
    if (!payment || this.busy()) {
      return;
    }

    this.busy.set(true);
    try {
      if (await openFlagDialog(action, payment, this.paymentService)) {
        showToast('success', translate('admin.flag.done.' + action));
        this.load(payment.id, false);
      }
    } finally {
      this.busy.set(false);
    }
  }

  private load(id: number, showLoading = true): void {
    this.loading.set(showLoading);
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
