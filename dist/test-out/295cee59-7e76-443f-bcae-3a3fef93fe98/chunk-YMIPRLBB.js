import {
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  init_order_model
} from "./chunk-GGB23XMG.js";
import {
  apiErrorMessage,
  init_api_error
} from "./chunk-KQMRQCMN.js";
import {
  Router,
  RouterLink,
  init_router
} from "./chunk-ZMY5RSCM.js";
import {
  HttpClient,
  HttpParams,
  environment,
  init_environment,
  init_http
} from "./chunk-YM5LHGCA.js";
import {
  Component,
  CurrencyPipe,
  DatePipe,
  Injectable,
  Location,
  __decorate,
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

// src/app/services/order.service.ts
var OrderService;
var init_order_service = __esm({
  "src/app/services/order.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    OrderService = class OrderService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // A new unique key for each checkout page visit.
      // If the same key is sent twice (a double-click or a retry), the server creates only one order.
      newIdempotencyKey() {
        if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
          return crypto.randomUUID();
        }
        return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
      }
      // POST /checkout
      checkout(request) {
        return this.http.post(`${this.apiUrl}/checkout`, request);
      }
      // GET /orders (the customer's own orders, newest first, 10 per page)
      list(page = 1) {
        const params = new HttpParams().set("page", page);
        return this.http.get(`${this.apiUrl}/orders`, {
          params
        });
      }
      // GET /orders/{id}: one order with its items, status history and payments
      get(id) {
        return this.http.get(`${this.apiUrl}/orders/${id}`).pipe(map((response) => response.data));
      }
      // POST /orders/{id}/cancel (only a pending, unpaid order)
      cancel(id) {
        return this.http.post(`${this.apiUrl}/orders/${id}/cancel`, {}).pipe(map((response) => response.data));
      }
      // POST /payments/sandbox/{reference}/simulate
      // A demo button: it works only in test mode on a developer machine.
      simulatePayment(reference) {
        return this.http.post(`${this.apiUrl}/payments/sandbox/${reference}/simulate`, {});
      }
    };
    OrderService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], OrderService);
  }
});

// angular:jit:template:src\app\orders\orders.html
var orders_default;
var init_orders = __esm({
  "angular:jit:template:src\\app\\orders\\orders.html"() {
    orders_default = `<main class="orders-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <div class="orders-heading">\r
    <p class="eyebrow">Your account</p>\r
    <h1>My orders</h1>\r
  </div>\r
\r
  @if (loading()) {\r
    <p class="text-center py-5">Loading your orders...</p>\r
  } @else if (errorMessage()) {\r
    <p class="text-center py-5 text-danger">{{ errorMessage() }}</p>\r
  } @else if (orders().length === 0) {\r
    <section class="empty-orders">\r
      <div class="empty-icon"><i class="bi bi-receipt"></i></div>\r
      <h2>No orders yet</h2>\r
      <p>When you place an order, it will appear here.</p>\r
      <a routerLink="/product-page" class="primary-link">Explore products</a>\r
    </section>\r
  } @else {\r
    <div class="order-list">\r
      @for (order of orders(); track order.id) {\r
        <a class="order-card" [routerLink]="['/orders', order.id]">\r
          <div class="order-top">\r
            <strong>{{ order.order_number }}</strong>\r
            <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
          </div>\r
          <p class="order-meta">\r
            {{ order.created_at | date: 'medium' }} \xB7 {{ itemCount(order) }} item(s)\r
          </p>\r
          <div class="order-bottom">\r
            <span class="payment-text">{{ paymentLabels[order.payment_status] }}</span>\r
            <strong>{{ order.total | currency }}</strong>\r
          </div>\r
        </a>\r
      }\r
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
  }\r
</main>`;
  }
});

// angular:jit:style:src\app\orders\orders.css
var orders_default2;
var init_orders2 = __esm({
  "angular:jit:style:src\\app\\orders\\orders.css"() {
    orders_default2 = "/* src/app/orders/orders.css */\n.orders-heading h1 {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.order-list {\n  display: grid;\n  gap: 1rem;\n}\n.order-card,\n.empty-orders {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.order-card {\n  color: inherit;\n  display: block;\n  padding: 1.15rem 1.3rem;\n  text-decoration: none;\n  transition: box-shadow 0.2s ease, transform 0.2s ease;\n}\n.order-card:hover {\n  box-shadow: 0 14px 30px rgb(23 32 51 / 0.1);\n  transform: translateY(-2px);\n}\n.order-top,\n.order-bottom {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n}\n.order-top strong,\n.order-bottom strong {\n  color: var(--ink);\n}\n.order-meta {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: 0.35rem 0 0.7rem;\n}\n.payment-text {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.empty-orders {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.primary-link {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=orders.css.map */\n";
  }
});

// src/app/orders/orders.ts
var Orders;
var init_orders3 = __esm({
  "src/app/orders/orders.ts"() {
    "use strict";
    init_tslib_es6();
    init_orders();
    init_orders2();
    init_core();
    init_common();
    init_router();
    init_esm();
    init_order_model();
    init_order_service();
    init_api_error();
    Orders = class Orders2 {
      orderService = inject(OrderService);
      location = inject(Location);
      router = inject(Router);
      // Friendly texts for the screen (never show the raw codes)
      statusLabels = ORDER_STATUS_LABELS;
      paymentLabels = PAYMENT_STATUS_LABELS;
      // Signals: the template updates automatically when they change
      orders = signal([]);
      currentPage = signal(1);
      lastPage = signal(1);
      total = signal(0);
      loading = signal(true);
      errorMessage = signal("");
      ngOnInit() {
        this.load(1);
      }
      goBack() {
        const navigationId = history.state?.navigationId;
        if (typeof navigationId === "number" && navigationId > 1) {
          this.location.back();
          return;
        }
        this.router.navigateByUrl("/account");
      }
      load(page) {
        this.loading.set(true);
        this.errorMessage.set("");
        this.orderService.list(page).pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (response) => {
            this.orders.set(response.data);
            this.currentPage.set(response.meta.current_page);
            this.lastPage.set(response.meta.last_page);
            this.total.set(response.meta.total);
          },
          error: (err) => this.errorMessage.set(apiErrorMessage(err))
        });
      }
      // Used by the Previous / Next buttons
      goToPage(page) {
        if (page < 1 || page > this.lastPage()) {
          return;
        }
        this.load(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      // How many items (quantities added up) are in an order
      itemCount(order) {
        return (order.items ?? []).reduce((count, item) => count + item.quantity, 0);
      }
    };
    Orders = __decorate([
      Component({
        selector: "app-orders",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: orders_default,
        styles: [orders_default2]
      })
    ], Orders);
  }
});

export {
  OrderService,
  init_order_service,
  Orders,
  init_orders3 as init_orders
};
//# sourceMappingURL=chunk-YMIPRLBB.js.map
