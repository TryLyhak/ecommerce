import {
  AdminOrderService,
  init_admin_order_service
} from "./chunk-FYNSFZA5.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
  init_order_model
} from "./chunk-GGB23XMG.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-KQMRQCMN.js";
import {
  RouterLink,
  init_router
} from "./chunk-ZMY5RSCM.js";
import "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import {
  Component,
  CurrencyPipe,
  DatePipe,
  __decorate,
  computed,
  finalize,
  init_common,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  signal
} from "./chunk-ZHB7FYOT.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-orders\admin-orders.html
var admin_orders_default;
var init_admin_orders = __esm({
  "angular:jit:template:src\\app\\admin\\admin-orders\\admin-orders.html"() {
    admin_orders_default = `<div class="page-heading">\r
  <h1>Orders</h1>\r
  <span class="count-text">{{ total() }} order(s)</span>\r
</div>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Order number, name, email or phone"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Status</span>\r
    <select (change)="setStatus($event)">\r
      <option value="" [selected]="status() === ''">All statuses</option>\r
      @for (value of statuses; track value) {\r
        <option [value]="value" [selected]="status() === value">{{ statusLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Payment</span>\r
    <select (change)="setPaymentStatus($event)">\r
      <option value="" [selected]="paymentStatus() === ''">All payments</option>\r
      @for (value of paymentStatuses; track value) {\r
        <option [value]="value" [selected]="paymentStatus() === value">{{ paymentLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Method</span>\r
    <select (change)="setPaymentMethod($event)">\r
      <option value="" [selected]="paymentMethod() === ''">All methods</option>\r
      @for (value of methods; track value) {\r
        <option [value]="value" [selected]="paymentMethod() === value">{{ methodLabels[value] }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Sort by</span>\r
    <select (change)="setSort($event)">\r
      <option value="newest" [selected]="sort() === 'newest'">Newest</option>\r
      <option value="oldest" [selected]="sort() === 'oldest'">Oldest</option>\r
      <option value="total_desc" [selected]="sort() === 'total_desc'">Total: high to low</option>\r
      <option value="total_asc" [selected]="sort() === 'total_asc'">Total: low to high</option>\r
    </select>\r
  </label>\r
\r
  <button type="button" class="search-button" (click)="applySearch(searchBox.value)">Search</button>\r
  @if (hasFilters()) {\r
    <button type="button" class="clear-button" (click)="clearFilters(searchBox)">Clear filters</button>\r
  }\r
</div>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading orders...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (orders().length === 0) {\r
  <p class="state-text">No orders match these filters.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="orders-table">\r
      <thead>\r
        <tr>\r
          <th>Order</th>\r
          <th>Customer</th>\r
          <th>Date</th>\r
          <th>Items</th>\r
          <th>Status</th>\r
          <th>Payment</th>\r
          <th class="num">Total</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (order of orders(); track order.id) {\r
          <tr>\r
            <td>\r
              <a [routerLink]="['/admin/orders', order.id]" class="order-link">{{ order.order_number }}</a>\r
            </td>\r
            <td>\r
              {{ order.customer?.name }}\r
              <small>{{ order.customer?.email }}</small>\r
            </td>\r
            <td>{{ order.created_at | date: 'medium' }}</td>\r
            <td>{{ order.items_count }}</td>\r
            <td>\r
              <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
            </td>\r
            <td>\r
              {{ methodLabels[order.payment_method] }}\r
              <small>{{ paymentLabels[order.payment_status] }}</small>\r
            </td>\r
            <td class="num">{{ order.total | currency }}</td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
\r
  @if (lastPage() > 1) {\r
    <nav class="pagination-bar">\r
      <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
        <i class="bi bi-arrow-left"></i> Previous\r
      </button>\r
      <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
      <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
        Next <i class="bi bi-arrow-right"></i>\r
      </button>\r
    </nav>\r
  }\r
}`;
  }
});

// angular:jit:style:src\app\admin\admin-orders\admin-orders.css
var admin_orders_default2;
var init_admin_orders2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-orders\\admin-orders.css"() {
    admin_orders_default2 = "/* src/app/admin/admin-orders/admin-orders.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input,\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 260px;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.orders-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.orders-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.orders-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.8rem 1rem;\n  vertical-align: top;\n}\n.orders-table tr:last-child td {\n  border-bottom: 0;\n}\n.orders-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.order-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-orders.css.map */\n";
  }
});

// src/app/admin/admin-orders/admin-orders.ts
var AdminOrders;
var init_admin_orders3 = __esm({
  "src/app/admin/admin-orders/admin-orders.ts"() {
    init_tslib_es6();
    init_admin_orders();
    init_admin_orders2();
    init_core();
    init_common();
    init_router();
    init_esm();
    init_order_model();
    init_admin_order_service();
    init_api_error();
    AdminOrders = class AdminOrders2 {
      orderService = inject(AdminOrderService);
      // Friendly texts and the choices for the filter menus
      statusLabels = ORDER_STATUS_LABELS;
      paymentLabels = PAYMENT_STATUS_LABELS;
      methodLabels = PAYMENT_METHOD_LABELS;
      statuses = Object.keys(ORDER_STATUS_LABELS);
      paymentStatuses = Object.keys(PAYMENT_STATUS_LABELS);
      methods = Object.keys(PAYMENT_METHOD_LABELS);
      // Signals: the template updates automatically when they change
      orders = signal([]);
      search = signal("");
      status = signal("");
      paymentStatus = signal("");
      paymentMethod = signal("");
      sort = signal("newest");
      currentPage = signal(1);
      lastPage = signal(1);
      total = signal(0);
      loading = signal(true);
      errorMessage = signal("");
      hasFilters = computed(() => !!(this.search() || this.status() || this.paymentStatus() || this.paymentMethod() || this.sort() !== "newest"));
      // Used to ignore an old answer when the filters change quickly
      requestNumber = 0;
      ngOnInit() {
        this.load(1);
      }
      load(page) {
        const requestNumber = ++this.requestNumber;
        this.loading.set(true);
        this.errorMessage.set("");
        this.orderService.list({
          search: this.search(),
          status: this.status(),
          payment_status: this.paymentStatus(),
          payment_method: this.paymentMethod(),
          sort: this.sort(),
          page
        }).pipe(finalize(() => {
          if (requestNumber === this.requestNumber) {
            this.loading.set(false);
          }
        })).subscribe({
          next: (response) => {
            if (requestNumber !== this.requestNumber) {
              return;
            }
            this.orders.set(response.data);
            this.currentPage.set(response.meta.current_page);
            this.lastPage.set(response.meta.last_page);
            this.total.set(response.meta.total);
          },
          error: (err) => {
            if (requestNumber === this.requestNumber) {
              this.errorMessage.set(apiErrorMessage(err));
            }
          }
        });
      }
      // Any filter change starts again from page 1
      setStatus(event) {
        this.status.set(this.valueOf(event));
        this.load(1);
      }
      setPaymentStatus(event) {
        this.paymentStatus.set(this.valueOf(event));
        this.load(1);
      }
      setPaymentMethod(event) {
        this.paymentMethod.set(this.valueOf(event));
        this.load(1);
      }
      setSort(event) {
        this.sort.set(this.valueOf(event));
        this.load(1);
      }
      applySearch(text) {
        this.search.set(text.trim());
        this.load(1);
      }
      clearFilters(searchBox) {
        searchBox.value = "";
        this.search.set("");
        this.status.set("");
        this.paymentStatus.set("");
        this.paymentMethod.set("");
        this.sort.set("newest");
        this.load(1);
      }
      goToPage(page) {
        if (page < 1 || page > this.lastPage()) {
          return;
        }
        this.load(page);
      }
      valueOf(event) {
        return event.target.value;
      }
    };
    AdminOrders = __decorate([
      Component({
        selector: "app-admin-orders",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: admin_orders_default,
        styles: [admin_orders_default2]
      })
    ], AdminOrders);
  }
});
init_admin_orders3();
export {
  AdminOrders
};
//# sourceMappingURL=chunk-7MKG67PZ.js.map
