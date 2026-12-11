import { Pipe, PipeTransform, inject } from '@angular/core';
import { formatCurrency } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { AppNotification } from '../models/notification.model';
import { LanguageService } from '../services/language.service';

// Turns a notification's key + params into a sentence in the chosen language.
// Example: {{ notification | notificationText }}
//   key "order.status_changed", params {order_number: "SS-1", status: "shipped"}
//   -> "Your order SS-1 is now: Shipped."  /  "ការបញ្ជាទិញ SS-1 របស់អ្នកឥឡូវ៖ បានបញ្ជូនចេញ។"
//
// Customer texts are in public/i18n (notifications.msg.*),
// staff texts in the admin scope (admin.notifications.msg.*).
@Pipe({
  name: 'notificationText',
  pure: false, // runs again when the language changes or a translation file arrives
})
export class NotificationTextPipe implements PipeTransform {
  private transloco = inject(TranslocoService);
  private language = inject(LanguageService);

  transform(notification: AppNotification): string {
    this.language.lang(); // read the language, so a switch shows the new text

    const p = notification.params;
    const textKey = this.textKeyFor(notification);

    const text = this.transloco.translate(textKey, {
      order_number: p.order_number ?? '',
      customer_name: p.customer_name ?? '',
      // Prices stay "$12.50" in both languages (as in the rest of the shop)
      total: this.money(p.total),
      amount: this.money(p.amount),
      // Words that already have a translation: the status and the payment method
      status: p.status ? this.transloco.translate(`orders.status.${p.status}`) : '',
      method: this.methodName(p.method ?? p.payment_method),
      points: Math.abs(p.points ?? 0),
      balance: p.balance ?? 0,
      product: p.variant ? `${p.product_name} (${p.variant})` : (p.product_name ?? ''),
      stock: p.stock ?? 0,
      preview: p.preview ?? '',
    });

    // A missing text comes back as its own key (e.g. staff texts in the shop, where the
    // admin file is not loaded, or a new key from a newer API): show a general sentence.
    return text === textKey ? this.transloco.translate('notifications.msg.generic') : text;
  }

  // Which text to use. Dots in the API key become underscores: "order.placed" -> "order_placed".
  private textKeyFor(notification: AppNotification): string {
    const { key, params } = notification;

    if (key === 'order.status_changed' && params.reason === 'expired') {
      return 'notifications.msg.order_status_changed_expired';
    }
    if (key === 'loyalty.points_changed') {
      // earned / refunded / reversed, and adjusted becomes "added" or "removed"
      const kind = params.kind === 'adjusted'
        ? ((params.points ?? 0) < 0 ? 'adjusted_remove' : 'adjusted_add')
        : params.kind;
      return `notifications.msg.loyalty_${kind}`;
    }
    if (key === 'staff.stock.low' && params.stock === 0) {
      return 'admin.notifications.msg.staff_stock_out';
    }

    const name = key.replaceAll('.', '_');
    return key.startsWith('staff.')
      ? `admin.notifications.msg.${name}`
      : `notifications.msg.${name}`;
  }

  private money(value: number | undefined): string {
    return value === undefined ? '' : formatCurrency(value, 'en-US', '$', 'USD');
  }

  private methodName(method: string | undefined): string {
    if (!method) {
      return '';
    }
    const key = `orders.method.${method}`;
    const name = this.transloco.translate(key);
    return name === key ? method.toUpperCase() : name;
  }
}
