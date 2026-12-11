import { Component, computed, input } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe } from '@jsverse/transloco';
import { formatKhqrAmount, parseKhqr } from '../../utils/khqr';

// The KHQR frame around PayWay's real QR: a red "KHQR" header, the merchant name, the amount
// and currency, a dashed line, then the QR. Everything else on the payment card (sandbox label,
// countdown, "check now", polling) is shared with ABA and stays in OrderDetail.
// The name, amount and currency are read from the QR text itself, so the card shows exactly
// what the customer's banking app will show. Display only: the server decides "paid".
@Component({
  selector: 'app-khqr-card',
  imports: [TranslocoPipe],
  templateUrl: './khqr-card.html',
  styleUrl: './khqr-card.css',
})
export class KhqrCard {
  // The KHQR text from the server (PayWay's qrString) and the picture drawn from it
  readonly payload = input.required<string>();
  readonly qrImage = input.required<string>();
  // Used when the QR text has no amount (it never crashes): the order's own amount in USD
  readonly fallbackAmount = input.required<number>();
  // PayWay's ABA Mobile link (already checked by OrderDetail), or null: then no link is shown
  readonly appLink = input<SafeUrl | null>(null);

  private details = computed(() => parseKhqr(this.payload()));

  merchantName = computed(() => this.details().merchantName);
  currency = computed(() => this.details().currency ?? 'USD');
  amountText = computed(() =>
    formatKhqrAmount(this.details().amount ?? this.fallbackAmount(), this.currency()),
  );
}
