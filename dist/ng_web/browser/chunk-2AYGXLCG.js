import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  RouterLink
} from "./chunk-M3QW3S2N.js";
import {
  AdminStaffService
} from "./chunk-VIX33OMY.js";
import {
  apiErrorMessage
} from "./chunk-646IUZ62.js";
import {
  DatePipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  HttpClient,
  HttpParams,
  Injectable,
  computed,
  environment,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/services/admin-audit.service.ts
var AdminAuditService = class _AdminAuditService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/audit-logs (needs audit.view). Read-only: entries can never be changed.
  list(filters = {}) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== void 0 && value !== null && value !== "") {
        params = params.set(key, String(value));
      }
    }
    return this.http.get(`${this.apiUrl}/admin/audit-logs`, { params });
  }
  static \u0275fac = function AdminAuditService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminAuditService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminAuditService, factory: _AdminAuditService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminAuditService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-audit/admin-audit.ts
var _c0 = (a0) => ["/admin/customers", a0];
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function AdminAudit_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", item_r3.value)("selected", ctx_r3.actionFilter() === item_r3.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.label);
  }
}
function AdminAudit_Conditional_21_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", member_r6.id)("selected", ctx_r3.actorFilter() === "" + member_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(member_r6.name);
  }
}
function AdminAudit_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label")(1, "span");
    \u0275\u0275text(2, "Who did it");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 9);
    \u0275\u0275listener("change", function AdminAudit_Conditional_21_Template_select_change_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setActor($event));
    });
    \u0275\u0275elementStart(4, "option", 10);
    \u0275\u0275text(5, "Everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(6, AdminAudit_Conditional_21_For_7_Template, 2, 3, "option", 11, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("selected", ctx_r3.actorFilter() === "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.staff());
  }
}
function AdminAudit_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function AdminAudit_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      const searchBox_r2 = \u0275\u0275reference(12);
      const fromBox_r7 = \u0275\u0275reference(26);
      const toBox_r8 = \u0275\u0275reference(31);
      return \u0275\u0275resetView(ctx_r3.clearFilters(searchBox_r2, fromBox_r7, toBox_r8));
    });
    \u0275\u0275text(1, "Clear filters");
    \u0275\u0275elementEnd();
  }
}
function AdminAudit_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.dateError());
  }
}
function AdminAudit_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "Loading the audit trail...");
    \u0275\u0275elementEnd();
  }
}
function AdminAudit_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.errorMessage());
  }
}
function AdminAudit_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "No entries match these filters.");
    \u0275\u0275elementEnd();
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "small");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(entry_r11.actor.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r11.actor.email);
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1, "Deleted account");
    \u0275\u0275elementEnd();
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_15_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(line_r12);
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const entry_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" \xB7 from IP address ", entry_r11.ip_address, " ");
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 31);
    \u0275\u0275text(1, "View this customer");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c0, entry_r11.subject_id));
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, "Open Delivery fees");
    \u0275\u0275elementEnd();
  }
}
function AdminAudit_Conditional_39_For_15_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 28)(1, "td", 29)(2, "div", 30);
    \u0275\u0275repeaterCreate(3, AdminAudit_Conditional_39_For_15_Conditional_15_For_4_Template, 2, 1, "p", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(5, "p", 25);
    \u0275\u0275text(6);
    \u0275\u0275conditionalCreate(7, AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_7_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_8_Template, 2, 3, "a", 31);
    \u0275\u0275conditionalCreate(9, AdminAudit_Conditional_39_For_15_Conditional_15_Conditional_9_Template, 2, 0, "a", 32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.detailLines(entry_r11));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Entry number ", entry_r11.id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r11.ip_address ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r11.subject_type === "user" && entry_r11.action.startsWith("customer.") && entry_r11.subject_id && ctx_r3.canOpenCustomers() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r11.subject_type === "delivery_zone" && ctx_r3.canOpenDelivery() ? 9 : -1);
  }
}
function AdminAudit_Conditional_39_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275conditionalCreate(5, AdminAudit_Conditional_39_For_15_Conditional_5_Template, 4, 2)(6, AdminAudit_Conditional_39_For_15_Conditional_6_Template, 2, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 26);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 21)(13, "button", 27);
    \u0275\u0275listener("click", function AdminAudit_Conditional_39_For_15_Template_button_click_13_listener() {
      const entry_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggle(entry_r11.id));
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, AdminAudit_Conditional_39_For_15_Conditional_15_Template, 10, 4, "tr", 28);
  }
  if (rf & 2) {
    const entry_r11 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 6, entry_r11.created_at, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(entry_r11.actor ? 5 : 6);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.actionLabel(entry_r11.action));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r11.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.isOpen(entry_r11.id) ? "Hide" : "Details", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isOpen(entry_r11.id) ? 15 : -1);
  }
}
function AdminAudit_Conditional_39_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 22)(1, "button", 33);
    \u0275\u0275listener("click", function AdminAudit_Conditional_39_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 34);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 33);
    \u0275\u0275listener("click", function AdminAudit_Conditional_39_Conditional_16_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r3.currentPage(), " of ", ctx_r3.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === ctx_r3.lastPage());
  }
}
function AdminAudit_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table", 20)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "When");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Who");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "What happened");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "th", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "tbody");
    \u0275\u0275repeaterCreate(14, AdminAudit_Conditional_39_For_15_Template, 16, 9, null, null, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(16, AdminAudit_Conditional_39_Conditional_16_Template, 9, 4, "nav", 22);
    \u0275\u0275elementStart(17, "p", 23);
    \u0275\u0275text(18, " Times are shown in your browser's time zone. The date filters use the server's day (UTC for now). ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r3.entries());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.lastPage() > 1 ? 16 : -1);
  }
}
var ACTION_LABELS = {
  "customer.activated": "Customer activated",
  "customer.deactivated": "Customer deactivated",
  "staff.created": "Staff created",
  "staff.updated": "Staff edited",
  "staff.roles_changed": "Roles changed",
  "staff.activated": "Staff activated",
  "staff.deactivated": "Staff deactivated",
  "staff.password_reset": "Password reset",
  "delivery_zone.updated": "Delivery zone changed",
  "product.deleted": "Product deleted",
  "review.status_changed": "Review status changed",
  "review.deleted": "Review deleted"
};
var ROLE_LABELS = {
  super_admin: "Super Administrator",
  store_manager: "Store Manager",
  product_manager: "Product Manager",
  order_staff: "Order Staff",
  customer_support: "Customer Support"
};
var FIELD_LABELS = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  name_km: "Name in Khmer",
  fee: "Delivery fee",
  free_delivery_min: "Free delivery from",
  is_active: "Active"
};
var AdminAudit = class _AdminAudit {
  auditService = inject(AdminAuditService);
  staffService = inject(AdminStaffService);
  auth = inject(AuthService);
  // The actions for the filter menu
  actions = Object.entries(ACTION_LABELS).map(([value, label]) => ({
    value,
    label
  }));
  // What this person may open from here (the API checks again)
  canOpenCustomers = computed(() => this.auth.hasPermission("customers.view"), ...ngDevMode ? [{ debugName: "canOpenCustomers" }] : []);
  canOpenDelivery = computed(() => this.auth.hasPermission("settings.manage"), ...ngDevMode ? [{ debugName: "canOpenDelivery" }] : []);
  // Signals: the template updates automatically when they change
  entries = signal([], ...ngDevMode ? [{ debugName: "entries" }] : []);
  staff = signal([], ...ngDevMode ? [{ debugName: "staff" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  actionFilter = signal("", ...ngDevMode ? [{ debugName: "actionFilter" }] : []);
  actorFilter = signal("", ...ngDevMode ? [{ debugName: "actorFilter" }] : []);
  dateFrom = signal("", ...ngDevMode ? [{ debugName: "dateFrom" }] : []);
  dateTo = signal("", ...ngDevMode ? [{ debugName: "dateTo" }] : []);
  dateError = signal("", ...ngDevMode ? [{ debugName: "dateError" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  openIds = signal([], ...ngDevMode ? [{ debugName: "openIds" }] : []);
  // the entries whose details are open
  hasFilters = computed(() => !!(this.search() || this.actionFilter() || this.actorFilter() || this.dateFrom() || this.dateTo()), ...ngDevMode ? [{ debugName: "hasFilters" }] : []);
  // Used to ignore an old answer when the filters change quickly
  requestNumber = 0;
  ngOnInit() {
    this.staffService.list({ per_page: 100 }).subscribe({
      next: (response) => this.staff.set(response.data),
      error: () => this.staff.set([])
    });
    this.load(1);
  }
  load(page) {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set("");
    this.auditService.list({
      search: this.search(),
      action: this.actionFilter(),
      user_id: this.actorFilter(),
      date_from: this.dateFrom(),
      date_to: this.dateTo(),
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
        this.entries.set(response.data);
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
  setAction(event) {
    this.actionFilter.set(event.target.value);
    this.load(1);
  }
  setActor(event) {
    this.actorFilter.set(event.target.value);
    this.load(1);
  }
  setDates(from, to) {
    if (from && to && to < from) {
      this.dateError.set("The end date cannot be before the start date.");
      return;
    }
    this.dateError.set("");
    this.dateFrom.set(from);
    this.dateTo.set(to);
    this.load(1);
  }
  applySearch(text) {
    this.search.set(text.trim());
    this.load(1);
  }
  clearFilters(searchBox, from, to) {
    searchBox.value = "";
    from.value = "";
    to.value = "";
    this.search.set("");
    this.actionFilter.set("");
    this.actorFilter.set("");
    this.dateFrom.set("");
    this.dateTo.set("");
    this.dateError.set("");
    this.load(1);
  }
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }
  // ---- Showing an entry ----
  actionLabel(action) {
    return ACTION_LABELS[action] ?? action;
  }
  isOpen(id) {
    return this.openIds().includes(id);
  }
  toggle(id) {
    this.openIds.update((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }
  // The details of an entry as plain sentences
  detailLines(entry) {
    const metadata = entry.metadata;
    const lines = [];
    if (!metadata) {
      return lines;
    }
    const changes = metadata["changes"];
    if (changes && typeof changes === "object") {
      for (const [field, change] of Object.entries(changes)) {
        const label = FIELD_LABELS[field] ?? field;
        lines.push(`${label}: ${this.formatValue(field, change.from)} \u2192 ${this.formatValue(field, change.to)}`);
      }
    }
    if (entry.action === "staff.roles_changed") {
      lines.push(`Roles: ${this.formatRoles(metadata["from"])} \u2192 ${this.formatRoles(metadata["to"])}`);
    }
    if (entry.action === "staff.created") {
      lines.push(`Roles: ${this.formatRoles(metadata["roles"])}`);
    }
    if (entry.action === "product.deleted") {
      lines.push(`Product: ${this.formatValue("name", metadata["name"])}`);
      lines.push(`SKU: ${this.formatValue("sku", metadata["sku"])}`);
      lines.push(`Product number: ${this.formatValue("id", metadata["product_id"])}`);
    }
    if (entry.action === "review.status_changed") {
      lines.push(`Status: ${metadata["from"]} \u2192 ${metadata["to"]}`);
    }
    if (entry.action === "review.deleted") {
      lines.push(`Rating: ${metadata["rating"]} star(s)`);
    }
    return lines;
  }
  formatValue(field, value) {
    if (value === null || value === void 0 || value === "") {
      return "empty";
    }
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
    if (typeof value === "number" && (field === "fee" || field === "free_delivery_min")) {
      return `$${value.toFixed(2)}`;
    }
    return String(value);
  }
  formatRoles(value) {
    if (!Array.isArray(value) || value.length === 0) {
      return "none";
    }
    return value.map((role) => ROLE_LABELS[String(role)] ?? String(role)).join(", ");
  }
  static \u0275fac = function AdminAudit_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminAudit)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminAudit, selectors: [["app-admin-audit"]], decls: 40, vars: 9, consts: [["searchBox", ""], ["fromBox", ""], ["toBox", ""], [1, "page-heading"], [1, "count-text"], [1, "intro"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Words in the description", 3, "keyup.enter", "value"], [3, "change"], ["value", "", 3, "selected"], [3, "value", "selected"], ["type", "date", 3, "change", "value"], ["type", "button", 1, "search-button", 3, "click"], ["type", "button", 1, "clear-button"], [1, "date-error"], [1, "state-text"], [1, "state-text", "error"], ["type", "button", 1, "clear-button", 3, "click"], [1, "table-wrap"], [1, "audit-table"], [1, "actions-col"], [1, "pagination-bar"], [1, "footnote"], [1, "when"], [1, "muted"], [1, "action-badge"], ["type", "button", 1, "link-button", 3, "click"], [1, "detail-row"], ["colspan", "5"], [1, "detail-box"], [1, "detail-link", 3, "routerLink"], ["routerLink", "/admin/delivery", 1, "detail-link"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function AdminAudit_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "h1");
      \u0275\u0275text(2, "Audit trail");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 4);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "p", 5);
      \u0275\u0275text(6, " A record of sensitive actions: who did what, and when. Entries can never be edited or deleted. Passwords are never recorded.\n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 6)(8, "label", 7)(9, "span");
      \u0275\u0275text(10, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 8, 0);
      \u0275\u0275listener("keyup.enter", function AdminAudit_Template_input_keyup_enter_11_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(12);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "label")(14, "span");
      \u0275\u0275text(15, "Action");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "select", 9);
      \u0275\u0275listener("change", function AdminAudit_Template_select_change_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setAction($event));
      });
      \u0275\u0275elementStart(17, "option", 10);
      \u0275\u0275text(18, "All actions");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(19, AdminAudit_For_20_Template, 2, 3, "option", 11, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(21, AdminAudit_Conditional_21_Template, 8, 1, "label");
      \u0275\u0275elementStart(22, "label")(23, "span");
      \u0275\u0275text(24, "From");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "input", 12, 1);
      \u0275\u0275listener("change", function AdminAudit_Template_input_change_25_listener() {
        \u0275\u0275restoreView(_r1);
        const fromBox_r7 = \u0275\u0275reference(26);
        const toBox_r8 = \u0275\u0275reference(31);
        return \u0275\u0275resetView(ctx.setDates(fromBox_r7.value, toBox_r8.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "label")(28, "span");
      \u0275\u0275text(29, "To");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 12, 2);
      \u0275\u0275listener("change", function AdminAudit_Template_input_change_30_listener() {
        \u0275\u0275restoreView(_r1);
        const fromBox_r7 = \u0275\u0275reference(26);
        const toBox_r8 = \u0275\u0275reference(31);
        return \u0275\u0275resetView(ctx.setDates(fromBox_r7.value, toBox_r8.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "button", 13);
      \u0275\u0275listener("click", function AdminAudit_Template_button_click_32_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(12);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275text(33, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(34, AdminAudit_Conditional_34_Template, 2, 0, "button", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(35, AdminAudit_Conditional_35_Template, 2, 1, "p", 15);
      \u0275\u0275conditionalCreate(36, AdminAudit_Conditional_36_Template, 2, 0, "p", 16)(37, AdminAudit_Conditional_37_Template, 2, 1, "p", 17)(38, AdminAudit_Conditional_38_Template, 2, 0, "p", 16)(39, AdminAudit_Conditional_39_Template, 19, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " entry(ies)");
      \u0275\u0275advance(7);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.actionFilter() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.actions);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.staff().length > 0 ? 21 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.dateFrom());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.dateTo());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.hasFilters() ? 34 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dateError() ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 36 : ctx.errorMessage() ? 37 : ctx.entries().length === 0 ? 38 : 39);
    }
  }, dependencies: [RouterLink, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 220px;\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.date-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.82rem;\n  margin: 0 0 1rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.audit-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.audit-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.audit-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.audit-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.when[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.action-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.actions-col[_ngcontent-%COMP%] {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: #fbfaf7;\n  padding: 0.9rem 1rem 1rem 2rem;\n}\n.detail-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.82rem;\n  margin: 0 0 0.3rem;\n}\n.detail-box[_ngcontent-%COMP%]   p.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.detail-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-top: 0.4rem;\n  text-decoration: none;\n}\n.footnote[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0.9rem 0 0;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-audit.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminAudit, [{
    type: Component,
    args: [{ selector: "app-admin-audit", imports: [DatePipe, RouterLink], template: `<div class="page-heading">\r
  <h1>Audit trail</h1>\r
  <span class="count-text">{{ total() }} entry(ies)</span>\r
</div>\r
<p class="intro">\r
  A record of sensitive actions: who did what, and when. Entries can never be edited or deleted. Passwords are\r
  never recorded.\r
</p>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Words in the description"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Action</span>\r
    <select (change)="setAction($event)">\r
      <option value="" [selected]="actionFilter() === ''">All actions</option>\r
      @for (item of actions; track item.value) {\r
        <option [value]="item.value" [selected]="actionFilter() === item.value">{{ item.label }}</option>\r
      }\r
    </select>\r
  </label>\r
\r
  @if (staff().length > 0) {\r
    <label>\r
      <span>Who did it</span>\r
      <select (change)="setActor($event)">\r
        <option value="" [selected]="actorFilter() === ''">Everyone</option>\r
        @for (member of staff(); track member.id) {\r
          <option [value]="member.id" [selected]="actorFilter() === '' + member.id">{{ member.name }}</option>\r
        }\r
      </select>\r
    </label>\r
  }\r
\r
  <label>\r
    <span>From</span>\r
    <input #fromBox type="date" [value]="dateFrom()" (change)="setDates(fromBox.value, toBox.value)" />\r
  </label>\r
\r
  <label>\r
    <span>To</span>\r
    <input #toBox type="date" [value]="dateTo()" (change)="setDates(fromBox.value, toBox.value)" />\r
  </label>\r
\r
  <button type="button" class="search-button" (click)="applySearch(searchBox.value)">Search</button>\r
  @if (hasFilters()) {\r
    <button type="button" class="clear-button" (click)="clearFilters(searchBox, fromBox, toBox)">Clear filters</button>\r
  }\r
</div>\r
\r
@if (dateError()) {\r
  <p class="date-error">{{ dateError() }}</p>\r
}\r
\r
@if (loading()) {\r
  <p class="state-text">Loading the audit trail...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (entries().length === 0) {\r
  <p class="state-text">No entries match these filters.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="audit-table">\r
      <thead>\r
        <tr>\r
          <th>When</th>\r
          <th>Who</th>\r
          <th>Action</th>\r
          <th>What happened</th>\r
          <th class="actions-col"></th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (entry of entries(); track entry.id) {\r
          <tr>\r
            <td class="when">{{ entry.created_at | date: 'medium' }}</td>\r
            <td>\r
              @if (entry.actor) {\r
                <strong>{{ entry.actor.name }}</strong>\r
                <small>{{ entry.actor.email }}</small>\r
              } @else {\r
                <span class="muted">Deleted account</span>\r
              }\r
            </td>\r
            <td><span class="action-badge">{{ actionLabel(entry.action) }}</span></td>\r
            <td>{{ entry.description }}</td>\r
            <td class="actions-col">\r
              <button type="button" class="link-button" (click)="toggle(entry.id)">\r
                {{ isOpen(entry.id) ? 'Hide' : 'Details' }}\r
              </button>\r
            </td>\r
          </tr>\r
\r
          @if (isOpen(entry.id)) {\r
            <tr class="detail-row">\r
              <td colspan="5">\r
                <div class="detail-box">\r
                  @for (line of detailLines(entry); track $index) {\r
                    <p>{{ line }}</p>\r
                  }\r
                  <p class="muted">\r
                    Entry number {{ entry.id }}\r
                    @if (entry.ip_address) { \xB7 from IP address {{ entry.ip_address }} }\r
                  </p>\r
\r
                  @if (entry.subject_type === 'user' && entry.action.startsWith('customer.') && entry.subject_id && canOpenCustomers()) {\r
                    <a [routerLink]="['/admin/customers', entry.subject_id]" class="detail-link">View this customer</a>\r
                  }\r
                  @if (entry.subject_type === 'delivery_zone' && canOpenDelivery()) {\r
                    <a routerLink="/admin/delivery" class="detail-link">Open Delivery fees</a>\r
                  }\r
                </div>\r
              </td>\r
            </tr>\r
          }\r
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
\r
  <p class="footnote">\r
    Times are shown in your browser's time zone. The date filters use the server's day (UTC for now).\r
  </p>\r
}`, styles: ["/* src/app/admin/admin-audit/admin-audit.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.5rem;\n  max-width: 680px;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input,\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 220px;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.date-error {\n  color: #c0392b;\n  font-size: 0.82rem;\n  margin: 0 0 1rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.audit-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.audit-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.audit-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.audit-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.when {\n  white-space: nowrap;\n}\n.muted {\n  color: var(--muted);\n}\n.action-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.actions-col {\n  text-align: right;\n  white-space: nowrap;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.detail-row td {\n  background: #fbfaf7;\n  padding: 0.9rem 1rem 1rem 2rem;\n}\n.detail-box p {\n  color: var(--ink);\n  font-size: 0.82rem;\n  margin: 0 0 0.3rem;\n}\n.detail-box p.muted {\n  color: var(--muted);\n  font-size: 0.76rem;\n}\n.detail-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.8rem;\n  font-weight: 700;\n  margin-top: 0.4rem;\n  text-decoration: none;\n}\n.footnote {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0.9rem 0 0;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-audit.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminAudit, { className: "AdminAudit", filePath: "src/app/admin/admin-audit/admin-audit.ts", lineNumber: 53 });
})();
export {
  AdminAudit
};
//# sourceMappingURL=chunk-2AYGXLCG.js.map
