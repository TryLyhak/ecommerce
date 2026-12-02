import {
  ORDER_STATUS_LABELS,
  init_order_model
} from "./chunk-GGB23XMG.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-KQMRQCMN.js";
import {
  AuthService,
  init_auth_service
} from "./chunk-DRWLM7X6.js";
import {
  RouterLink,
  init_router
} from "./chunk-ZMY5RSCM.js";
import {
  HttpClient,
  environment,
  init_environment,
  init_http
} from "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import {
  Component,
  CurrencyPipe,
  DatePipe,
  Injectable,
  __decorate,
  computed,
  finalize,
  init_common,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  map,
  signal
} from "./chunk-ZHB7FYOT.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-home\admin-home.html
var admin_home_default;
var init_admin_home = __esm({
  "angular:jit:template:src\\app\\admin\\admin-home\\admin-home.html"() {
    admin_home_default = `<div class="page-heading">\r
  <h1>Welcome back, {{ auth.user()?.name }}</h1>\r
  @if (canSeeDashboard()) {\r
    <button type="button" class="refresh-button" (click)="load()" [disabled]="loading()">\r
      {{ loading() ? 'Refreshing...' : 'Refresh' }}\r
    </button>\r
  }\r
</div>\r
\r
@if (canSeeDashboard()) {\r
  @if (errorMessage()) {\r
    <p class="state-text error">{{ errorMessage() }}</p>\r
  } @else {\r
    @if (dashboard(); as d) {\r
      <div class="stat-grid">\r
      <div class="stat-card">\r
        <span class="stat-label">Revenue</span>\r
        <strong class="stat-value">{{ d.revenue | currency }}</strong>\r
        <small>Money received (paid orders)</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Sales</span>\r
        <strong class="stat-value">{{ d.sales | currency }}</strong>\r
        <small>All orders except cancelled and returned</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Orders</span>\r
        <strong class="stat-value">{{ d.orders_total }}</strong>\r
        <small>{{ d.orders_pending }} pending</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Customers</span>\r
        <strong class="stat-value">{{ d.customers_total }}</strong>\r
        <small>Registered customers</small>\r
      </div>\r
      <div class="stat-card">\r
        <span class="stat-label">Products</span>\r
        <strong class="stat-value">{{ d.products_active }}</strong>\r
        <small>Active, of {{ d.products_total }} in total</small>\r
      </div>\r
      <div class="stat-card" [class.alert-card]="d.low_stock_count > 0">\r
        <span class="stat-label">Low stock</span>\r
        <strong class="stat-value">{{ d.low_stock_count }}</strong>\r
        <small>Active products to restock</small>\r
      </div>\r
    </div>\r
\r
    <section class="card">\r
      <h2>Last 7 days</h2>\r
      <div class="bars">\r
        @for (day of d.last_7_days; track day.date) {\r
          <div class="bar-col">\r
            <span class="bar-value">{{ day.sales | currency }}</span>\r
            <div class="bar-track">\r
              <div class="bar" [style.height.%]="barHeight(day.sales)"></div>\r
            </div>\r
            <span class="bar-label">{{ day.date | date: 'EEE d' }}</span>\r
            <small>{{ day.orders }} order(s)</small>\r
          </div>\r
        }\r
      </div>\r
      <p class="chart-note">Sales per day, without cancelled and returned orders.</p>\r
    </section>\r
\r
    <div class="two-columns">\r
      <section class="card">\r
        <h2>Recent orders</h2>\r
        @if (d.recent_orders.length === 0) {\r
          <p class="muted-text">No orders yet.</p>\r
        }\r
        @for (order of d.recent_orders; track order.id) {\r
          <div class="list-row">\r
            <div>\r
              @if (canOpenOrders()) {\r
                <a [routerLink]="['/admin/orders', order.id]" class="row-link">{{ order.order_number }}</a>\r
              } @else {\r
                <strong>{{ order.order_number }}</strong>\r
              }\r
              <small>{{ order.customer }} \xB7 {{ statusLabels[order.status] }}</small>\r
            </div>\r
            <strong>{{ order.total | currency }}</strong>\r
          </div>\r
        }\r
      </section>\r
\r
      <section class="card">\r
        <h2>Best sellers</h2>\r
        @if (d.best_sellers.length === 0) {\r
          <p class="muted-text">No sales yet.</p>\r
        }\r
        @for (item of d.best_sellers; track item.product_id) {\r
          <div class="list-row">\r
            <div>\r
              <strong>{{ item.name }}</strong>\r
              <small>{{ item.units }} sold</small>\r
            </div>\r
            <strong>{{ item.revenue | currency }}</strong>\r
          </div>\r
        }\r
      </section>\r
    </div>\r
\r
    <section class="card">\r
      <h2>Low stock</h2>\r
      @if (d.low_stock_items.length === 0) {\r
        <p class="muted-text">Nothing to restock right now.</p>\r
      }\r
      @for (product of d.low_stock_items; track product.id) {\r
        <div class="list-row">\r
          <div>\r
            @if (canEditProducts()) {\r
              <a [routerLink]="['/admin/products', product.id, 'edit']" class="row-link">{{ product.name }}</a>\r
            } @else {\r
              <strong>{{ product.name }}</strong>\r
            }\r
            <small>{{ product.sku || 'No SKU' }}</small>\r
          </div>\r
          <span class="stock-text" [class.out]="product.stock_quantity === 0">\r
            @if (product.stock_quantity === 0) { Out of stock } @else { {{ product.stock_quantity }} left }\r
            <small>warns at {{ product.low_stock_threshold }}</small>\r
          </span>\r
        </div>\r
      }\r
      @if (d.low_stock_count > d.low_stock_items.length) {\r
        <p class="muted-text">and {{ d.low_stock_count - d.low_stock_items.length }} more.</p>\r
      }\r
    </section>\r
\r
      <p class="updated-text">Updated {{ d.generated_at | date: 'medium' }}</p>\r
    } @else {\r
      <p class="state-text">Loading the dashboard...</p>\r
    }\r
  }\r
} @else {\r
  <p class="intro">\r
    This is the admin area. Pick a page from the menu. The dashboard figures are for roles that can view reports.\r
  </p>\r
}\r
\r
<section class="card access-card">\r
  <h2>Your access ({{ auth.permissions().length }} permissions)</h2>\r
  @if (auth.permissions().length > 0) {\r
    <div class="chips">\r
      @for (permission of auth.permissions(); track permission) {\r
        <span class="chip">{{ permission }}</span>\r
      }\r
    </div>\r
  } @else {\r
    <p class="intro">You have no admin permissions.</p>\r
  }\r
</section>`;
  }
});

// angular:jit:style:src\app\admin\admin-home\admin-home.css
var admin_home_default2;
var init_admin_home2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-home\\admin-home.css"() {
    admin_home_default2 = "/* src/app/admin/admin-home/admin-home.css */\n.page-heading {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.refresh-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.9rem;\n}\n.refresh-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin-bottom: 1.5rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.stat-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));\n  margin-bottom: 1.25rem;\n}\n.stat-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding: 1.1rem 1.2rem;\n}\n.stat-label {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.stat-value {\n  color: var(--ink);\n  font-size: 1.6rem;\n}\n.stat-card small {\n  color: var(--muted);\n  font-size: 0.74rem;\n}\n.alert-card {\n  border-color: #e9b9b1;\n}\n.alert-card .stat-value {\n  color: #c0392b;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  margin-bottom: 1.25rem;\n  padding: 1.3rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 1rem;\n}\n.two-columns {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.two-columns .card {\n  margin-bottom: 0;\n}\n.two-columns + .card {\n  margin-top: 1.25rem;\n}\n.bars {\n  align-items: flex-end;\n  display: grid;\n  gap: 0.6rem;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n}\n.bar-col {\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  text-align: center;\n}\n.bar-value {\n  color: var(--ink);\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.bar-track {\n  align-items: flex-end;\n  background: #f4f1eb;\n  border-radius: 8px;\n  display: flex;\n  height: 140px;\n  overflow: hidden;\n  width: 100%;\n}\n.bar {\n  background: var(--accent);\n  border-radius: 8px 8px 0 0;\n  width: 100%;\n}\n.bar-label {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.bar-col small {\n  color: var(--muted);\n  font-size: 0.68rem;\n}\n.chart-note {\n  color: var(--muted);\n  font-size: 0.74rem;\n  margin: 1rem 0 0;\n}\n.list-row {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.55rem 0;\n}\n.list-row + .list-row {\n  border-top: 1px solid var(--line);\n}\n.list-row div {\n  display: flex;\n  flex-direction: column;\n}\n.list-row small {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.row-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.stock-text {\n  color: #b86e00;\n  font-size: 0.85rem;\n  font-weight: 700;\n  text-align: right;\n}\n.stock-text.out {\n  color: #c0392b;\n}\n.stock-text small {\n  color: var(--muted);\n  display: block;\n  font-weight: 400;\n}\n.muted-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 0;\n}\n.updated-text {\n  color: var(--muted);\n  font-size: 0.74rem;\n  text-align: right;\n}\n.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.chip {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.75rem;\n  padding: 0.25rem 0.7rem;\n}\n@media (max-width: 767px) {\n  .two-columns {\n    grid-template-columns: 1fr;\n  }\n  .bars {\n    gap: 0.3rem;\n  }\n  .bar-value {\n    font-size: 0.6rem;\n  }\n}\n/*# sourceMappingURL=admin-home.css.map */\n";
  }
});

// src/app/services/admin-dashboard.service.ts
var AdminDashboardService;
var init_admin_dashboard_service = __esm({
  "src/app/services/admin-dashboard.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    AdminDashboardService = class AdminDashboardService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /admin/dashboard (needs reports.view)
      get() {
        return this.http.get(`${this.apiUrl}/admin/dashboard`).pipe(map((response) => response.data));
      }
    };
    AdminDashboardService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AdminDashboardService);
  }
});

// src/app/admin/admin-home/admin-home.ts
var AdminHome;
var init_admin_home3 = __esm({
  "src/app/admin/admin-home/admin-home.ts"() {
    init_tslib_es6();
    init_admin_home();
    init_admin_home2();
    init_core();
    init_common();
    init_router();
    init_esm();
    init_order_model();
    init_admin_dashboard_service();
    init_auth_service();
    init_api_error();
    AdminHome = class AdminHome2 {
      auth = inject(AuthService);
      dashboardService = inject(AdminDashboardService);
      statusLabels = ORDER_STATUS_LABELS;
      // What this person may see and open (the API checks everything again)
      canSeeDashboard = computed(() => this.auth.hasPermission("reports.view"));
      canOpenOrders = computed(() => this.auth.hasPermission("orders.view"));
      canEditProducts = computed(() => this.auth.hasPermission("products.update"));
      // Signals: the template updates automatically when they change
      dashboard = signal(null);
      loading = signal(false);
      errorMessage = signal("");
      // The highest daily sales: the tallest bar of the chart
      maxDaySales = computed(() => Math.max(0, ...this.dashboard()?.last_7_days.map((day) => day.sales) ?? []));
      ngOnInit() {
        if (this.canSeeDashboard()) {
          this.load();
        }
      }
      load() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.dashboardService.get().pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (dashboard) => this.dashboard.set(dashboard),
          error: (err) => this.errorMessage.set(apiErrorMessage(err))
        });
      }
      // The height of a chart bar, as a percentage of the tallest one
      barHeight(sales) {
        const max = this.maxDaySales();
        if (max <= 0 || sales <= 0) {
          return 0;
        }
        return Math.max(3, Math.round(sales / max * 100));
      }
    };
    AdminHome = __decorate([
      Component({
        selector: "app-admin-home",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: admin_home_default,
        styles: [admin_home_default2]
      })
    ], AdminHome);
  }
});
init_admin_home3();
export {
  AdminHome
};
//# sourceMappingURL=chunk-ZZTKMDG7.js.map
