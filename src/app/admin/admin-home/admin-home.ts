import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AttentionKey } from '../../models/admin-attention.model';
import { Dashboard } from '../../models/admin-dashboard.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminAttentionService } from '../../services/admin-attention.service';
import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { orderStatusTone } from '../../utils/status-tone';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { LocalizedPipe } from '../../pipes/localized.pipe';

// The "Needs attention" cards: each opens the list where the work is.
// permission = who may open that list (the same as its menu item).
const ATTENTION_CARDS: {
  key: AttentionKey;
  icon: string;
  link: string;
  params: Record<string, string> | null;
  permission: string;
}[] = [
  { key: 'orders', icon: 'bi-receipt', link: '/admin/orders', params: { attention: '1' }, permission: 'orders.view' },
  // This page itself shows a bar for flagged payments and one for refunds that must be sent
  { key: 'payments', icon: 'bi-credit-card', link: '/admin/payments', params: null, permission: 'payments.view' },
  // This page opens on its "Pending" tab
  { key: 'reviews', icon: 'bi-star', link: '/admin/reviews', params: null, permission: 'reviews.moderate' },
];

@Component({
  selector: 'app-admin-home',
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, LocalizedPipe],
  templateUrl: './admin-home.html',
  styleUrl: './admin-home.css',
  // "admin-new": the class every admin page has (the shared admin CSS starts its rules with it)
  host: { class: 'admin-new' },
})
export class AdminHome {
  readonly auth = inject(AuthService);
  private dashboardService = inject(AdminDashboardService);

  private attention = inject(AdminAttentionService);

  // Only the counts the API sent to this person: without permission there is no card at all.
  // Empty while loading or when the counts cannot be loaded, so a wrong 0 is never shown.
  readonly attentionCards = computed(() => {
    const counts = this.attention.counts();
    return ATTENTION_CARDS.filter((card) => this.auth.hasPermission(card.permission)).flatMap((card) => {
      const count = counts[card.key];
      return count === undefined ? [] : [{ ...card, count }];
    });
  });
  readonly nothingWaits = computed(() => this.attentionCards().every((card) => card.count === 0));

  // What this person may see and open (the API checks everything again)
  readonly canSeeDashboard = computed(() =>
    this.auth.hasPermission('reports.view'),
  );
  readonly canOpenOrders = computed(() =>
    this.auth.hasPermission('orders.view'),
  );
  readonly canEditProducts = computed(() =>
    this.auth.hasPermission('products.update'),
  );

  // The colour of an order status chip (the same map as the shop's order pages)
  readonly statusTone = orderStatusTone;

  // Signals: the template updates automatically when they change
  dashboard = signal<Dashboard | null>(null);
  loading = signal(false);
  errorMessage = signal('');

  // The highest daily sales: the tallest bar of the chart
  maxDaySales = computed(() =>
    Math.max(
      0,
      ...(this.dashboard()?.last_7_days.map((day) => day.sales) ?? []),
    ),
  );

  ngOnInit(): void {
    // The permissions are already loaded here: the admin guard waits for them
    if (this.canSeeDashboard()) {
      this.load();
    }
  }

  // The Refresh button: the figures and the "Needs attention" counts
  refresh(): void {
    this.load();
    this.attention.refresh();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.dashboardService
      .get()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (dashboard) => this.dashboard.set(dashboard),
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // The height of a chart bar, as a percentage of the tallest one
  barHeight(sales: number): number {
    const max = this.maxDaySales();

    if (max <= 0 || sales <= 0) {
      return 0;
    }
    return Math.max(3, Math.round((sales / max) * 100)); // a tiny day still shows a small bar
  }
}
