import {
  AdminCustomerService
} from "./chunk-NMPVJ3PU.js";
import {
  RouterLink
} from "./chunk-M3QW3S2N.js";
import {
  apiErrorMessage
} from "./chunk-646IUZ62.js";
import {
  CurrencyPipe,
  DatePipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-customers/admin-customers.ts
var _c0 = (a0) => ["/admin/customers", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminCustomers_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function AdminCustomers_Conditional_35_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      const searchBox_r2 = \u0275\u0275reference(10);
      return \u0275\u0275resetView(ctx_r3.clearFilters(searchBox_r2));
    });
    \u0275\u0275text(1, "Clear filters");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomers_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "Loading customers...");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomers_Conditional_37_Template(rf, ctx) {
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
function AdminCustomers_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "No customers match these filters.");
    \u0275\u0275elementEnd();
  }
}
function AdminCustomers_Conditional_39_For_20_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const customer_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, customer_r5.last_order_at, "mediumDate"), " ");
  }
}
function AdminCustomers_Conditional_39_For_20_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function AdminCustomers_Conditional_39_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "a", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 21);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 21);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275conditionalCreate(14, AdminCustomers_Conditional_39_For_20_Conditional_14_Template, 2, 4)(15, AdminCustomers_Conditional_39_For_20_Conditional_15_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td")(20, "span", 26);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const customer_r5 = ctx.$implicit;
    \u0275\u0275classProp("off-row", !customer_r5.is_active);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(18, _c0, customer_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(customer_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r5.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r5.phone || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r5.orders_count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 13, customer_r5.total_ordered));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(customer_r5.last_order_at ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 15, customer_r5.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("state-off", !customer_r5.is_active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", customer_r5.is_active ? "Active" : "Deactivated", " ");
  }
}
function AdminCustomers_Conditional_39_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 24)(1, "button", 27);
    \u0275\u0275listener("click", function AdminCustomers_Conditional_39_Conditional_23_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 28);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 27);
    \u0275\u0275listener("click", function AdminCustomers_Conditional_39_Conditional_23_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 29);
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
function AdminCustomers_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table", 20)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 21);
    \u0275\u0275text(9, "Orders");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 21);
    \u0275\u0275text(11, "Ordered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Last order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Joined");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, AdminCustomers_Conditional_39_For_20_Template, 22, 20, "tr", 22, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "p", 23);
    \u0275\u0275text(22, '"Ordered" is the value of orders without cancelled and returned ones.');
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, AdminCustomers_Conditional_39_Conditional_23_Template, 9, 4, "nav", 24);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r3.customers());
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r3.lastPage() > 1 ? 23 : -1);
  }
}
var AdminCustomers = class _AdminCustomers {
  customerService = inject(AdminCustomerService);
  // Signals: the template updates automatically when they change
  customers = signal([], ...ngDevMode ? [{ debugName: "customers" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  activeFilter = signal("", ...ngDevMode ? [{ debugName: "activeFilter" }] : []);
  // '' = all accounts, '1' = active, '0' = deactivated
  sort = signal("newest", ...ngDevMode ? [{ debugName: "sort" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  hasFilters = computed(() => !!(this.search() || this.activeFilter() || this.sort() !== "newest"), ...ngDevMode ? [{ debugName: "hasFilters" }] : []);
  // Used to ignore an old answer when the filters change quickly
  requestNumber = 0;
  ngOnInit() {
    this.load(1);
  }
  load(page) {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set("");
    this.customerService.list({
      search: this.search(),
      is_active: this.activeFilter(),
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
        this.customers.set(response.data);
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
  setActiveFilter(event) {
    this.activeFilter.set(event.target.value);
    this.load(1);
  }
  setSort(event) {
    this.sort.set(event.target.value);
    this.load(1);
  }
  applySearch(text) {
    this.search.set(text.trim());
    this.load(1);
  }
  clearFilters(searchBox) {
    searchBox.value = "";
    this.search.set("");
    this.activeFilter.set("");
    this.sort.set("newest");
    this.load(1);
  }
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
  }
  static \u0275fac = function AdminCustomers_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminCustomers)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCustomers, selectors: [["app-admin-customers"]], decls: 40, vars: 11, consts: [["searchBox", ""], [1, "page-heading"], [1, "count-text"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Name, email or phone", 3, "keyup.enter", "value"], [3, "change"], ["value", "", 3, "selected"], ["value", "1", 3, "selected"], ["value", "0", 3, "selected"], ["value", "newest", 3, "selected"], ["value", "oldest", 3, "selected"], ["value", "name", 3, "selected"], ["value", "ordered_desc", 3, "selected"], ["type", "button", 1, "search-button", 3, "click"], ["type", "button", 1, "clear-button"], [1, "state-text"], [1, "state-text", "error"], ["type", "button", 1, "clear-button", 3, "click"], [1, "table-wrap"], [1, "customers-table"], [1, "num"], [3, "off-row"], [1, "footnote"], [1, "pagination-bar"], [1, "customer-link", 3, "routerLink"], [1, "state-badge"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function AdminCustomers_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Customers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 3)(6, "label", 4)(7, "span");
      \u0275\u0275text(8, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "input", 5, 0);
      \u0275\u0275listener("keyup.enter", function AdminCustomers_Template_input_keyup_enter_9_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(10);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "label")(12, "span");
      \u0275\u0275text(13, "Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "select", 6);
      \u0275\u0275listener("change", function AdminCustomers_Template_select_change_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setActiveFilter($event));
      });
      \u0275\u0275elementStart(15, "option", 7);
      \u0275\u0275text(16, "All accounts");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "option", 8);
      \u0275\u0275text(18, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "option", 9);
      \u0275\u0275text(20, "Deactivated");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "label")(22, "span");
      \u0275\u0275text(23, "Sort by");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "select", 6);
      \u0275\u0275listener("change", function AdminCustomers_Template_select_change_24_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setSort($event));
      });
      \u0275\u0275elementStart(25, "option", 10);
      \u0275\u0275text(26, "Newest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "option", 11);
      \u0275\u0275text(28, "Oldest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "option", 12);
      \u0275\u0275text(30, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "option", 13);
      \u0275\u0275text(32, "Most ordered");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "button", 14);
      \u0275\u0275listener("click", function AdminCustomers_Template_button_click_33_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(10);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275text(34, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(35, AdminCustomers_Conditional_35_Template, 2, 0, "button", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(36, AdminCustomers_Conditional_36_Template, 2, 0, "p", 16)(37, AdminCustomers_Conditional_37_Template, 2, 1, "p", 17)(38, AdminCustomers_Conditional_38_Template, 2, 0, "p", 16)(39, AdminCustomers_Conditional_39_Template, 24, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " customer(s)");
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.activeFilter() === "");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.activeFilter() === "1");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.activeFilter() === "0");
      \u0275\u0275advance(6);
      \u0275\u0275property("selected", ctx.sort() === "newest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "oldest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "name");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.sort() === "ordered_desc");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.hasFilters() ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 36 : ctx.errorMessage() ? 37 : ctx.customers().length === 0 ? 38 : 39);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 240px;\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.customers-table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.customers-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.customers-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.customers-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.customers-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.off-row[_ngcontent-%COMP%] {\n  background: #fbfaf7;\n}\n.num[_ngcontent-%COMP%] {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.customer-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.state-badge[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.footnote[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0.75rem 0 0;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-customers.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminCustomers, [{
    type: Component,
    args: [{ selector: "app-admin-customers", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<div class="page-heading">\r
  <h1>Customers</h1>\r
  <span class="count-text">{{ total() }} customer(s)</span>\r
</div>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Name, email or phone"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
\r
  <label>\r
    <span>Account</span>\r
    <select (change)="setActiveFilter($event)">\r
      <option value="" [selected]="activeFilter() === ''">All accounts</option>\r
      <option value="1" [selected]="activeFilter() === '1'">Active</option>\r
      <option value="0" [selected]="activeFilter() === '0'">Deactivated</option>\r
    </select>\r
  </label>\r
\r
  <label>\r
    <span>Sort by</span>\r
    <select (change)="setSort($event)">\r
      <option value="newest" [selected]="sort() === 'newest'">Newest</option>\r
      <option value="oldest" [selected]="sort() === 'oldest'">Oldest</option>\r
      <option value="name" [selected]="sort() === 'name'">Name</option>\r
      <option value="ordered_desc" [selected]="sort() === 'ordered_desc'">Most ordered</option>\r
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
  <p class="state-text">Loading customers...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (customers().length === 0) {\r
  <p class="state-text">No customers match these filters.</p>\r
} @else {\r
  <div class="table-wrap">\r
    <table class="customers-table">\r
      <thead>\r
        <tr>\r
          <th>Customer</th>\r
          <th>Phone</th>\r
          <th class="num">Orders</th>\r
          <th class="num">Ordered</th>\r
          <th>Last order</th>\r
          <th>Joined</th>\r
          <th>Status</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (customer of customers(); track customer.id) {\r
          <tr [class.off-row]="!customer.is_active">\r
            <td>\r
              <a [routerLink]="['/admin/customers', customer.id]" class="customer-link">{{ customer.name }}</a>\r
              <small>{{ customer.email }}</small>\r
            </td>\r
            <td>{{ customer.phone || '\u2014' }}</td>\r
            <td class="num">{{ customer.orders_count }}</td>\r
            <td class="num">{{ customer.total_ordered | currency }}</td>\r
            <td>\r
              @if (customer.last_order_at) {\r
                {{ customer.last_order_at | date: 'mediumDate' }}\r
              } @else {\r
                \u2014\r
              }\r
            </td>\r
            <td>{{ customer.created_at | date: 'mediumDate' }}</td>\r
            <td>\r
              <span class="state-badge" [class.state-off]="!customer.is_active">\r
                {{ customer.is_active ? 'Active' : 'Deactivated' }}\r
              </span>\r
            </td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
\r
  <p class="footnote">"Ordered" is the value of orders without cancelled and returned ones.</p>\r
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
}`, styles: ["/* src/app/admin/admin-customers/admin-customers.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input,\n.filters-bar select {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  padding: 0.55rem 0.7rem;\n}\n.search-box input {\n  min-width: 240px;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.clear-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 0.9rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.table-wrap {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  overflow-x: auto;\n}\n.customers-table {\n  border-collapse: collapse;\n  font-size: 0.85rem;\n  width: 100%;\n}\n.customers-table th {\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  padding: 0.8rem 1rem;\n  text-align: left;\n  text-transform: uppercase;\n}\n.customers-table td {\n  border-bottom: 1px solid var(--line);\n  color: var(--ink);\n  padding: 0.75rem 1rem;\n  vertical-align: top;\n}\n.customers-table tr:last-child td {\n  border-bottom: 0;\n}\n.customers-table small {\n  color: var(--muted);\n  display: block;\n  font-size: 0.75rem;\n}\n.off-row {\n  background: #fbfaf7;\n}\n.num {\n  text-align: right !important;\n  white-space: nowrap;\n}\n.customer-link {\n  color: var(--accent);\n  font-weight: 700;\n  text-decoration: none;\n}\n.state-badge {\n  background: #e6f6ec;\n  border-radius: 999px;\n  color: #1e7a45;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.6rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.state-badge.state-off {\n  background: #fdecea;\n  color: #c0392b;\n}\n.footnote {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0.75rem 0 0;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-customers.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCustomers, { className: "AdminCustomers", filePath: "src/app/admin/admin-customers/admin-customers.ts", lineNumber: 15 });
})();
export {
  AdminCustomers
};
//# sourceMappingURL=chunk-RTQIEH6O.js.map
