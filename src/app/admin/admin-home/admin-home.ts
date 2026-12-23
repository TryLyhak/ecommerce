import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { Dashboard } from '../../models/admin-dashboard.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { orderStatusTone } from '../../utils/status-tone';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { LocalizedPipe } from '../../pipes/localized.pipe';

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
