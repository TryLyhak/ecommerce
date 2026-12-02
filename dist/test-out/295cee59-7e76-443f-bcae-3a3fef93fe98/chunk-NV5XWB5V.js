import {
  AdminOrderService,
  init_admin_order_service
} from "./chunk-FYNSFZA5.js";
import {
  init_toast,
  require_sweetalert2_all,
  showToast
} from "./chunk-A2JB6WHQ.js";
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
  AuthService,
  init_auth_service
} from "./chunk-DRWLM7X6.js";
import {
  ActivatedRoute,
  RouterLink,
  init_router
} from "./chunk-ZMY5RSCM.js";
import {
  HttpErrorResponse,
  init_http
} from "./chunk-YM5LHGCA.js";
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
  __esm,
  __toESM
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-order-detail\admin-order-detail.html
var admin_order_detail_default;
var init_admin_order_detail = __esm({
  "angular:jit:template:src\\app\\admin\\admin-order-detail\\admin-order-detail.html"() {
    admin_order_detail_default = `<a routerLink="/admin/orders" class="back-link"><i class="bi bi-arrow-left"></i> All orders</a>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading the order...</p>\r
} @else if (notFound()) {\r
  <section class="card text-center">\r
    <h2>Order not found</h2>\r
  </section>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else {\r
  @if (order(); as o) {\r
    <div class="order-heading">\r
      <div>\r
        <h1>{{ o.order_number }}</h1>\r
        <p class="order-date">Placed on {{ o.created_at | date: 'medium' }}</p>\r
      </div>\r
      <div class="badges">\r
        <span class="status-badge status-{{ o.status }}">{{ statusLabels[o.status] }}</span>\r
        <span class="pay-badge">{{ methodLabels[o.payment_method] }} \xB7 {{ paymentLabels[o.payment_status] }}</span>\r
      </div>\r
    </div>\r
\r
    <div class="order-layout">\r
      <div class="column">\r
        <section class="card">\r
          <h2>Items</h2>\r
          @for (item of o.items ?? []; track item.id) {\r
            <div class="item-row">\r
              <div>\r
                <strong>{{ item.product_name }}</strong>\r
                <small>{{ item.product_sku || 'No SKU' }} \xB7 {{ item.unit_price | currency }} \xD7 {{ item.quantity }}</small>\r
              </div>\r
              <strong>{{ item.line_total | currency }}</strong>\r
            </div>\r
          }\r
        </section>\r
\r
        <section class="card">\r
          <h2>Progress</h2>\r
          <ol class="timeline">\r
            @for (entry of o.status_history ?? []; track $index) {\r
              <li>\r
                <strong>{{ statusLabels[entry.to_status] }}</strong>\r
                <small>\r
                  {{ entry.created_at | date: 'medium' }}\r
                  \xB7 {{ entry.changed_by ? 'by ' + entry.changed_by : 'customer or system' }}\r
                </small>\r
                @if (entry.note) {\r
                  <small class="timeline-note">{{ entry.note }}</small>\r
                }\r
              </li>\r
            }\r
          </ol>\r
        </section>\r
\r
        <section class="card">\r
          <h2>Payments</h2>\r
          @for (payment of o.payments ?? []; track payment.id) {\r
            <div class="payment-row">\r
              <div>\r
                <strong>{{ methodLabels[payment.method] }}</strong>\r
                @if (payment.is_sandbox) {\r
                  <em class="sandbox-tag">Sandbox</em>\r
                }\r
                <small>\r
                  {{ paymentLabels[payment.status] }}\r
                  @if (payment.paid_at) { \xB7 {{ payment.paid_at | date: 'medium' }} }\r
                  @if (payment.confirmed_by) { \xB7 recorded by {{ payment.confirmed_by }} }\r
                </small>\r
                @if (payment.provider_reference) {\r
                  <small>Reference: {{ payment.provider_reference }}</small>\r
                }\r
                @if (payment.note) {\r
                  <small>Note: {{ payment.note }}</small>\r
                }\r
              </div>\r
              <strong>{{ payment.amount | currency }}</strong>\r
            </div>\r
          }\r
        </section>\r
      </div>\r
\r
      <div class="column">\r
        <section class="card">\r
          <h2>Actions</h2>\r
\r
          @if (canChangeStatus() || canRecordCash()) {\r
            @if (canChangeStatus() && (forwardStatuses().length > 0 || canCancel())) {\r
              <label class="note-box">\r
                <span>Note (optional, saved in the progress list)</span>\r
                <textarea rows="2" maxlength="500" [value]="note()" (input)="onNoteInput($event)"></textarea>\r
              </label>\r
            }\r
\r
            @for (status of forwardStatuses(); track status) {\r
              <button type="button" class="action-button" (click)="changeStatus(status)" [disabled]="busy()">\r
                Mark as {{ statusLabels[status] }}\r
              </button>\r
            }\r
\r
            @if (waitingForPayment() && canChangeStatus() && o.status === 'pending') {\r
              <p class="hint">Waiting for payment. The order can move forward once it is paid.</p>\r
            }\r
\r
            @if (canRecordCash()) {\r
              <div class="cash-box">\r
                <label>\r
                  <span>Cash collected</span>\r
                  <input type="number" min="0" step="0.01" [value]="cashAmount()" (input)="onCashInput($event)" />\r
                </label>\r
                <button type="button" class="action-button" (click)="recordCash()" [disabled]="busy()">\r
                  Record cash collected\r
                </button>\r
              </div>\r
            }\r
\r
            @if (canCancel()) {\r
              <button type="button" class="cancel-button" (click)="cancelOrder()" [disabled]="busy()">\r
                Cancel order\r
              </button>\r
            }\r
\r
            @if (paidNeedsRefund()) {\r
              <p class="hint">This order has been paid. It needs a refund before it can be cancelled.</p>\r
            }\r
\r
            @if (forwardStatuses().length === 0 && !canCancel() && !canRecordCash() && !waitingForPayment() && !paidNeedsRefund()) {\r
              <p class="hint">No further actions for this order.</p>\r
            }\r
          } @else {\r
            <p class="hint">You can view this order, but your role cannot change it.</p>\r
          }\r
        </section>\r
\r
        <section class="card">\r
          <h2>Summary</h2>\r
          <div class="summary-line"><span>Subtotal</span><span>{{ o.subtotal | currency }}</span></div>\r
          <div class="summary-line">\r
            <span>Delivery</span>\r
            <span>@if (o.delivery_fee === 0) { Free } @else { {{ o.delivery_fee | currency }} }</span>\r
          </div>\r
          @if (o.discount_total > 0) {\r
            <div class="summary-line"><span>Discount</span><span>-{{ o.discount_total | currency }}</span></div>\r
          }\r
          <div class="summary-total"><span>Total</span><strong>{{ o.total | currency }}</strong></div>\r
        </section>\r
\r
        <section class="card">\r
          <h2>Customer</h2>\r
          <p class="plain-text">\r
            {{ o.customer?.name }}<br />\r
            {{ o.customer?.email }}\r
            @if (o.customer?.phone) { <br />{{ o.customer?.phone }} }\r
          </p>\r
        </section>\r
\r
        <section class="card">\r
          <h2>Delivery address</h2>\r
          <p class="plain-text">\r
            {{ o.shipping.name }} \xB7 {{ o.shipping.phone }}<br />\r
            {{ o.shipping.address_line }}<br />\r
            @if (o.shipping.district) { {{ o.shipping.district }}, }{{ o.shipping.province }}\r
            @if (o.shipping.zone) { <br /><small class="muted">Zone: {{ o.shipping.zone }}</small> }\r
          </p>\r
          @if (o.customer_note) {\r
            <p class="plain-text note-text">Customer note: {{ o.customer_note }}</p>\r
          }\r
        </section>\r
      </div>\r
    </div>\r
  }\r
}`;
  }
});

// angular:jit:style:src\app\admin\admin-order-detail\admin-order-detail.css
var admin_order_detail_default2;
var init_admin_order_detail2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-order-detail\\admin-order-detail.css"() {
    admin_order_detail_default2 = '/* src/app/admin/admin-order-detail/admin-order-detail.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.order-heading {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.order-heading h1 {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.25rem 0 0;\n}\n.badges {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n}\n.pay-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.28rem 0.7rem;\n}\n.order-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.column {\n  display: grid;\n  gap: 1.25rem;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.25rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row,\n.payment-row {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row + .item-row,\n.payment-row + .payment-row {\n  border-top: 1px solid var(--line);\n}\n.item-row div,\n.payment-row div {\n  display: flex;\n  flex-direction: column;\n}\n.item-row small,\n.payment-row small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.sandbox-tag {\n  background: #fff6e5;\n  border-radius: 999px;\n  color: #8a5a00;\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  margin: 0.2rem 0;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n  width: fit-content;\n}\n.timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline li {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline li::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline li:last-child {\n  padding-bottom: 0;\n}\n.timeline small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note {\n  color: var(--ink);\n}\n.note-box,\n.cash-box label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n  margin-bottom: 0.8rem;\n}\n.note-box span,\n.cash-box label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.note-box textarea,\n.cash-box input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.action-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-bottom: 0.6rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.action-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.cash-box {\n  border-top: 1px solid var(--line);\n  margin-top: 0.8rem;\n  padding-top: 0.9rem;\n}\n.cancel-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-top: 0.8rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.cancel-button:hover:not(:disabled) {\n  background: #fdecea;\n}\n.action-button:disabled,\n.cancel-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.4rem 0 0;\n}\n.summary-line,\n.summary-total {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.muted {\n  color: var(--muted);\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.28rem 0.7rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n@media (max-width: 991px) {\n  .order-layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-order-detail.css.map */\n';
  }
});

// src/app/admin/admin-order-detail/admin-order-detail.ts
var import_sweetalert2, AdminOrderDetail;
var init_admin_order_detail3 = __esm({
  "src/app/admin/admin-order-detail/admin-order-detail.ts"() {
    init_tslib_es6();
    init_admin_order_detail();
    init_admin_order_detail2();
    init_http();
    init_core();
    init_common();
    init_router();
    init_esm();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_order_model();
    init_admin_order_service();
    init_auth_service();
    init_api_error();
    init_toast();
    AdminOrderDetail = class AdminOrderDetail2 {
      route = inject(ActivatedRoute);
      orderService = inject(AdminOrderService);
      auth = inject(AuthService);
      // Friendly texts for the screen
      statusLabels = ORDER_STATUS_LABELS;
      paymentLabels = PAYMENT_STATUS_LABELS;
      methodLabels = PAYMENT_METHOD_LABELS;
      // Signals: the template updates automatically when they change
      order = signal(null);
      loading = signal(true);
      notFound = signal(false);
      errorMessage = signal("");
      busy = signal(false);
      // true while a change is being sent
      note = signal("");
      // an optional note saved with a status change
      cashAmount = signal("");
      // the cash amount typed in the form
      // Can this person change statuses at all? (Customer Support, for example, can only look.)
      canChangeStatus = computed(() => this.auth.hasPermission("orders.update_status"));
      // An online order that has not been paid cannot move forward (the server enforces this too)
      waitingForPayment = computed(() => {
        const order = this.order();
        return !!order && order.payment_method !== "cod" && order.payment_status !== "paid";
      });
      // The forward buttons: the statuses the server allows, without "cancelled"
      forwardStatuses = computed(() => {
        const order = this.order();
        if (!order || !this.canChangeStatus() || this.waitingForPayment()) {
          return [];
        }
        return order.allowed_next_statuses.filter((status) => status !== "cancelled");
      });
      // Cancelling needs its own permission, and a paid order needs a refund first
      canCancel = computed(() => {
        const order = this.order();
        return !!order && this.canChangeStatus() && this.auth.hasPermission("orders.cancel") && order.allowed_next_statuses.includes("cancelled") && order.payment_status !== "paid";
      });
      paidNeedsRefund = computed(() => {
        const order = this.order();
        return !!order && order.allowed_next_statuses.includes("cancelled") && order.payment_status === "paid";
      });
      canRecordCash = computed(() => !!this.order()?.can_record_cod_payment && this.auth.hasPermission("payments.verify"));
      ngOnInit() {
        this.route.paramMap.subscribe((params) => {
          const id = Number(params.get("id"));
          if (!Number.isInteger(id) || id < 1) {
            this.notFound.set(true);
            this.loading.set(false);
            return;
          }
          this.load(id, true);
        });
      }
      load(id, showLoading) {
        if (showLoading) {
          this.loading.set(true);
        }
        this.notFound.set(false);
        this.errorMessage.set("");
        this.orderService.get(id).pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (order) => this.applyOrder(order),
          error: (err) => {
            if (err instanceof HttpErrorResponse && err.status === 404) {
              this.notFound.set(true);
            } else {
              this.errorMessage.set(apiErrorMessage(err));
            }
          }
        });
      }
      // Shows a new version of the order, with the cash amount prefilled with the total
      applyOrder(order) {
        this.order.set(order);
        this.cashAmount.set(order.can_record_cod_payment ? order.total.toFixed(2) : "");
      }
      onNoteInput(event) {
        this.note.set(event.target.value);
      }
      onCashInput(event) {
        this.cashAmount.set(event.target.value);
      }
      // Move the order forward
      changeStatus(status) {
        const order = this.order();
        if (!order || this.busy()) {
          return;
        }
        import_sweetalert2.default.fire({
          title: `Mark as ${this.statusLabels[status]}?`,
          text: `Order ${order.order_number} will change to "${this.statusLabels[status]}".`,
          icon: "question",
          showCancelButton: true,
          confirmButtonText: "Yes, change it"
        }).then((result) => {
          if (result.isConfirmed) {
            this.sendStatus(order, status, "Status updated");
          }
        });
      }
      cancelOrder() {
        const order = this.order();
        if (!order || this.busy()) {
          return;
        }
        import_sweetalert2.default.fire({
          title: "Cancel this order?",
          text: "The stock will be put back. This cannot be undone.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, cancel the order",
          cancelButtonText: "Keep it"
        }).then((result) => {
          if (result.isConfirmed) {
            this.sendStatus(order, "cancelled", "Order cancelled");
          }
        });
      }
      sendStatus(order, status, successMessage) {
        this.busy.set(true);
        this.orderService.updateStatus(order.id, status, this.note().trim()).pipe(finalize(() => this.busy.set(false))).subscribe({
          next: (updated) => {
            this.applyOrder(updated);
            this.note.set("");
            showToast("success", successMessage);
          },
          error: (err) => {
            showToast("error", apiErrorMessage(err));
            this.load(order.id, false);
          }
        });
      }
      // Record the cash the courier collected
      recordCash() {
        const order = this.order();
        if (!order || this.busy()) {
          return;
        }
        const amount = Number(this.cashAmount());
        if (!this.cashAmount().trim() || isNaN(amount) || amount <= 0) {
          showToast("error", "Please enter the amount of cash collected.");
          return;
        }
        const money = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD"
        }).format(amount);
        import_sweetalert2.default.fire({
          title: `Record ${money} as collected?`,
          text: `Order ${order.order_number} will be marked as paid.`,
          icon: "question",
          showCancelButton: true,
          confirmButtonText: "Yes, record it"
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.busy.set(true);
          this.orderService.recordCodPayment(order.id, amount, this.note().trim()).pipe(finalize(() => this.busy.set(false))).subscribe({
            next: (updated) => {
              this.applyOrder(updated);
              this.note.set("");
              showToast("success", "Cash payment recorded");
            },
            error: (err) => {
              showToast("error", apiErrorMessage(err));
              this.load(order.id, false);
            }
          });
        });
      }
    };
    AdminOrderDetail = __decorate([
      Component({
        selector: "app-admin-order-detail",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: admin_order_detail_default,
        styles: [admin_order_detail_default2]
      })
    ], AdminOrderDetail);
  }
});
init_admin_order_detail3();
export {
  AdminOrderDetail
};
//# sourceMappingURL=chunk-NV5XWB5V.js.map
