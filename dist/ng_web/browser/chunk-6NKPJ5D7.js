import {
  StarRating
} from "./chunk-FCDFFHB7.js";
import {
  RouterLink
} from "./chunk-M3QW3S2N.js";
import {
  require_sweetalert2_all,
  showToast
} from "./chunk-AGEWHL7N.js";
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
  __toESM,
  computed,
  environment,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-reviews/admin-reviews.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());

// src/app/services/admin-review.service.ts
var AdminReviewService = class _AdminReviewService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /admin/reviews (needs reviews.moderate)
  list(filters = {}) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== void 0 && value !== null && value !== "") {
        params = params.set(key, String(value));
      }
    }
    return this.http.get(`${this.apiUrl}/admin/reviews`, { params });
  }
  // PATCH /admin/reviews/{id}/status: approve, hide or set back to pending
  updateStatus(id, status) {
    return this.http.patch(`${this.apiUrl}/admin/reviews/${id}/status`, { status });
  }
  // DELETE /admin/reviews/{id}
  remove(id) {
    return this.http.delete(`${this.apiUrl}/admin/reviews/${id}`);
  }
  static \u0275fac = function AdminReviewService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReviewService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminReviewService, factory: _AdminReviewService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReviewService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/admin/admin-reviews/admin-reviews.ts
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminReviews_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1, "Loading reviews...");
    \u0275\u0275elementEnd();
  }
}
function AdminReviews_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorMessage());
  }
}
function AdminReviews_Conditional_34_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No reviews are waiting. \u{1F389} ");
  }
}
function AdminReviews_Conditional_34_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No reviews match these filters. ");
  }
}
function AdminReviews_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275conditionalCreate(1, AdminReviews_Conditional_34_Conditional_1_Template, 1, 0)(2, AdminReviews_Conditional_34_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.statusFilter() === "pending" && !ctx_r2.search() ? 1 : 2);
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, review_r5.product.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", review_r5.product.name, " ");
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "Deleted product");
    \u0275\u0275elementEnd();
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", review_r5.reviewer.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", review_r5.reviewer.email);
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "Deleted account");
    \u0275\u0275elementEnd();
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r5.title);
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r5.comment);
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1, "Stars only, no text.");
    \u0275\u0275elementEnd();
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function AdminReviews_Conditional_35_For_2_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const review_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeStatus(review_r5, "approved"));
    });
    \u0275\u0275text(1, " Approve ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
  }
}
function AdminReviews_Conditional_35_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function AdminReviews_Conditional_35_For_2_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const review_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeStatus(review_r5, "hidden"));
    });
    \u0275\u0275text(1, " Hide ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
  }
}
function AdminReviews_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 14)(1, "div", 16)(2, "div");
    \u0275\u0275conditionalCreate(3, AdminReviews_Conditional_35_For_2_Conditional_3_Template, 2, 4, "a", 17)(4, AdminReviews_Conditional_35_For_2_Conditional_4_Template, 2, 0, "span", 18);
    \u0275\u0275elementStart(5, "div", 19);
    \u0275\u0275conditionalCreate(6, AdminReviews_Conditional_35_For_2_Conditional_6_Template, 3, 2)(7, AdminReviews_Conditional_35_For_2_Conditional_7_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 20)(9, "span", 21);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 18);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(14, "app-star-rating", 22);
    \u0275\u0275conditionalCreate(15, AdminReviews_Conditional_35_For_2_Conditional_15_Template, 2, 1, "p", 23);
    \u0275\u0275conditionalCreate(16, AdminReviews_Conditional_35_For_2_Conditional_16_Template, 2, 1, "p", 24);
    \u0275\u0275conditionalCreate(17, AdminReviews_Conditional_35_For_2_Conditional_17_Template, 2, 0, "p", 18);
    \u0275\u0275elementStart(18, "div", 25);
    \u0275\u0275conditionalCreate(19, AdminReviews_Conditional_35_For_2_Conditional_19_Template, 2, 1, "button", 26);
    \u0275\u0275conditionalCreate(20, AdminReviews_Conditional_35_For_2_Conditional_20_Template, 2, 1, "button", 27);
    \u0275\u0275elementStart(21, "button", 28);
    \u0275\u0275listener("click", function AdminReviews_Conditional_35_For_2_Template_button_click_21_listener() {
      const review_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(review_r5));
    });
    \u0275\u0275text(22, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const review_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(review_r5.product ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(review_r5.reviewer ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("status-" + review_r5.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.statusLabel(review_r5.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 13, review_r5.created_at, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275property("rating", review_r5.rating);
    \u0275\u0275advance();
    \u0275\u0275conditional(review_r5.title ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(review_r5.comment ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!review_r5.title && !review_r5.comment ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(review_r5.status !== "approved" ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(review_r5.status !== "hidden" ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.busyId() !== null);
  }
}
function AdminReviews_Conditional_35_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 15)(1, "button", 31);
    \u0275\u0275listener("click", function AdminReviews_Conditional_35_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 32);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 31);
    \u0275\u0275listener("click", function AdminReviews_Conditional_35_Conditional_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 33);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r2.currentPage(), " of ", ctx_r2.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === ctx_r2.lastPage());
  }
}
function AdminReviews_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, AdminReviews_Conditional_35_For_2_Template, 23, 16, "article", 14, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdminReviews_Conditional_35_Conditional_3_Template, 9, 4, "nav", 15);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.reviews());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.lastPage() > 1 ? 3 : -1);
  }
}
var STATUS_LABELS = {
  pending: "Pending",
  approved: "Approved",
  hidden: "Hidden"
};
var AdminReviews = class _AdminReviews {
  reviewService = inject(AdminReviewService);
  // Signals: the template updates automatically when they change
  reviews = signal([], ...ngDevMode ? [{ debugName: "reviews" }] : []);
  counts = signal({ pending: 0, approved: 0, hidden: 0 }, ...ngDevMode ? [{ debugName: "counts" }] : []);
  statusFilter = signal("pending", ...ngDevMode ? [{ debugName: "statusFilter" }] : []);
  // staff start with the reviews that wait for them
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busyId = signal(null, ...ngDevMode ? [{ debugName: "busyId" }] : []);
  // the review being changed right now
  // The "All" tab shows the sum of the three statuses
  allCount = computed(() => {
    const counts = this.counts();
    return counts.pending + counts.approved + counts.hidden;
  }, ...ngDevMode ? [{ debugName: "allCount" }] : []);
  // Used to ignore an old answer when the filters change quickly
  requestNumber = 0;
  ngOnInit() {
    this.load(1);
  }
  load(page) {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set("");
    this.reviewService.list({ status: this.statusFilter(), search: this.search(), page }).pipe(finalize(() => {
      if (requestNumber === this.requestNumber) {
        this.loading.set(false);
      }
    })).subscribe({
      next: (response) => {
        if (requestNumber !== this.requestNumber) {
          return;
        }
        this.reviews.set(response.data);
        this.counts.set(response.counts);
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
  setStatus(status) {
    this.statusFilter.set(status);
    this.load(1);
  }
  applySearch(text) {
    this.search.set(text.trim());
    this.load(1);
  }
  goToPage(page) {
    if (page >= 1 && page <= this.lastPage()) {
      this.load(page);
    }
  }
  // ---- Actions ----
  changeStatus(review, status) {
    if (this.busyId() !== null) {
      return;
    }
    this.busyId.set(review.id);
    this.reviewService.updateStatus(review.id, status).pipe(finalize(() => this.busyId.set(null))).subscribe({
      next: () => {
        showToast("success", `Review ${STATUS_LABELS[status].toLowerCase()}`);
        this.load(this.currentPage());
      },
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  remove(review) {
    if (this.busyId() !== null) {
      return;
    }
    import_sweetalert2.default.fire({
      title: "Delete this review?",
      text: "The customer will be able to write a new one. This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.busyId.set(review.id);
      this.reviewService.remove(review.id).pipe(finalize(() => this.busyId.set(null))).subscribe({
        next: () => {
          showToast("success", "Review deleted");
          const page = this.reviews().length === 1 && this.currentPage() > 1 ? this.currentPage() - 1 : this.currentPage();
          this.load(page);
        },
        error: (err) => showToast("error", apiErrorMessage(err))
      });
    });
  }
  statusLabel(status) {
    return STATUS_LABELS[status];
  }
  static \u0275fac = function AdminReviews_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReviews)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminReviews, selectors: [["app-admin-reviews"]], decls: 36, vars: 15, consts: [["searchBox", ""], [1, "page-heading"], [1, "count-text"], [1, "intro"], [1, "tabs"], ["type", "button", 1, "tab", 3, "click"], [1, "tab-count"], [1, "filters-bar"], [1, "search-box"], ["type", "text", "placeholder", "Review text, product or reviewer", 3, "keyup.enter", "value"], ["type", "button", 1, "search-button", 3, "click"], [1, "state-text"], [1, "state-text", "error"], [1, "review-list"], [1, "review-card"], [1, "pagination-bar"], [1, "review-top"], ["target", "_blank", 1, "product-link", 3, "routerLink"], [1, "muted"], [1, "reviewer"], [1, "review-meta"], [1, "status-badge"], [3, "rating"], [1, "review-title"], [1, "review-comment"], [1, "review-actions"], ["type", "button", 1, "action-button", "approve", 3, "disabled"], ["type", "button", 1, "action-button", 3, "disabled"], ["type", "button", 1, "action-button", "danger", 3, "click", "disabled"], ["type", "button", 1, "action-button", "approve", 3, "click", "disabled"], ["type", "button", 1, "action-button", 3, "click", "disabled"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function AdminReviews_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h1");
      \u0275\u0275text(2, "Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, " New and edited reviews wait here. Only approved reviews are visible in the shop, and only they count towards a product's rating.\n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      \u0275\u0275listener("click", function AdminReviews_Template_button_click_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatus("pending"));
      });
      \u0275\u0275text(9, " Pending ");
      \u0275\u0275elementStart(10, "span", 6);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "button", 5);
      \u0275\u0275listener("click", function AdminReviews_Template_button_click_12_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatus("approved"));
      });
      \u0275\u0275text(13, " Approved ");
      \u0275\u0275elementStart(14, "span", 6);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "button", 5);
      \u0275\u0275listener("click", function AdminReviews_Template_button_click_16_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatus("hidden"));
      });
      \u0275\u0275text(17, " Hidden ");
      \u0275\u0275elementStart(18, "span", 6);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "button", 5);
      \u0275\u0275listener("click", function AdminReviews_Template_button_click_20_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setStatus(""));
      });
      \u0275\u0275text(21, " All ");
      \u0275\u0275elementStart(22, "span", 6);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 7)(25, "label", 8)(26, "span");
      \u0275\u0275text(27, "Search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 9, 0);
      \u0275\u0275listener("keyup.enter", function AdminReviews_Template_input_keyup_enter_28_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(29);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "button", 10);
      \u0275\u0275listener("click", function AdminReviews_Template_button_click_30_listener() {
        \u0275\u0275restoreView(_r1);
        const searchBox_r2 = \u0275\u0275reference(29);
        return \u0275\u0275resetView(ctx.applySearch(searchBox_r2.value));
      });
      \u0275\u0275text(31, "Search");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(32, AdminReviews_Conditional_32_Template, 2, 0, "p", 11)(33, AdminReviews_Conditional_33_Template, 2, 1, "p", 12)(34, AdminReviews_Conditional_34_Template, 3, 1, "p", 11)(35, AdminReviews_Conditional_35_Template, 4, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.total(), " in this list");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.statusFilter() === "pending");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.counts().pending);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.statusFilter() === "approved");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.counts().approved);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.statusFilter() === "hidden");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.counts().hidden);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.statusFilter() === "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.allCount());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.loading() ? 32 : ctx.errorMessage() ? 33 : ctx.reviews().length === 0 ? 34 : 35);
    }
  }, dependencies: [RouterLink, StarRating, DatePipe], styles: ["\n\n.page-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.intro[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.2rem;\n  max-width: 680px;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.tab[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n}\n.tab.active[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.tab-count[_ngcontent-%COMP%] {\n  background: rgb(0 0 0 / 0.08);\n  border-radius: 999px;\n  font-size: 0.7rem;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.5rem;\n}\n.tab.active[_ngcontent-%COMP%]   .tab-count[_ngcontent-%COMP%] {\n  background: rgb(255 255 255 / 0.22);\n}\n.filters-bar[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.2rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  min-width: 260px;\n  padding: 0.55rem 0.7rem;\n}\n.search-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.review-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.review-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.1rem 1.3rem;\n}\n.review-top[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 0.6rem;\n}\n.product-link[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-weight: 700;\n  text-decoration: none;\n}\n.product-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.reviewer[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.85rem;\n  margin-top: 0.15rem;\n}\n.review-meta[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.status-badge[_ngcontent-%COMP%] {\n  border-radius: 999px;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.status-approved[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-hidden[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.review-title[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-weight: 700;\n  margin: 0.3rem 0 0.2rem;\n}\n.review-comment[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin: 0;\n  white-space: pre-line;\n}\n.review-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  margin-top: 0.9rem;\n}\n.action-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n}\n.action-button.approve[_ngcontent-%COMP%] {\n  background: #166534;\n  border-color: #166534;\n  color: white;\n}\n.action-button.danger[_ngcontent-%COMP%] {\n  border-color: #fca5a5;\n  color: #b91c1c;\n}\n.action-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-reviews.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReviews, [{
    type: Component,
    args: [{ selector: "app-admin-reviews", imports: [DatePipe, RouterLink, StarRating], template: `<div class="page-heading">\r
  <h1>Reviews</h1>\r
  <span class="count-text">{{ total() }} in this list</span>\r
</div>\r
<p class="intro">\r
  New and edited reviews wait here. Only approved reviews are visible in the shop, and only they count towards a\r
  product's rating.\r
</p>\r
\r
<!-- Tabs with counts -->\r
<div class="tabs">\r
  <button type="button" class="tab" [class.active]="statusFilter() === 'pending'" (click)="setStatus('pending')">\r
    Pending <span class="tab-count">{{ counts().pending }}</span>\r
  </button>\r
  <button type="button" class="tab" [class.active]="statusFilter() === 'approved'" (click)="setStatus('approved')">\r
    Approved <span class="tab-count">{{ counts().approved }}</span>\r
  </button>\r
  <button type="button" class="tab" [class.active]="statusFilter() === 'hidden'" (click)="setStatus('hidden')">\r
    Hidden <span class="tab-count">{{ counts().hidden }}</span>\r
  </button>\r
  <button type="button" class="tab" [class.active]="statusFilter() === ''" (click)="setStatus('')">\r
    All <span class="tab-count">{{ allCount() }}</span>\r
  </button>\r
</div>\r
\r
<div class="filters-bar">\r
  <label class="search-box">\r
    <span>Search</span>\r
    <input\r
      #searchBox\r
      type="text"\r
      placeholder="Review text, product or reviewer"\r
      [value]="search()"\r
      (keyup.enter)="applySearch(searchBox.value)"\r
    />\r
  </label>\r
  <button type="button" class="search-button" (click)="applySearch(searchBox.value)">Search</button>\r
</div>\r
\r
@if (loading()) {\r
  <p class="state-text">Loading reviews...</p>\r
} @else if (errorMessage()) {\r
  <p class="state-text error">{{ errorMessage() }}</p>\r
} @else if (reviews().length === 0) {\r
  <p class="state-text">\r
    @if (statusFilter() === 'pending' && !search()) {\r
      No reviews are waiting. \u{1F389}\r
    } @else {\r
      No reviews match these filters.\r
    }\r
  </p>\r
} @else {\r
  <div class="review-list">\r
    @for (review of reviews(); track review.id) {\r
      <article class="review-card">\r
        <div class="review-top">\r
          <div>\r
            @if (review.product) {\r
              <a [routerLink]="['/product', review.product.slug]" target="_blank" class="product-link">\r
                {{ review.product.name }}\r
              </a>\r
            } @else {\r
              <span class="muted">Deleted product</span>\r
            }\r
            <div class="reviewer">\r
              @if (review.reviewer) {\r
                {{ review.reviewer.name }} <span class="muted">\xB7 {{ review.reviewer.email }}</span>\r
              } @else {\r
                <span class="muted">Deleted account</span>\r
              }\r
            </div>\r
          </div>\r
          <div class="review-meta">\r
            <span class="status-badge" [class]="'status-' + review.status">{{ statusLabel(review.status) }}</span>\r
            <span class="muted">{{ review.created_at | date: 'medium' }}</span>\r
          </div>\r
        </div>\r
\r
        <app-star-rating [rating]="review.rating" />\r
\r
        @if (review.title) {\r
          <p class="review-title">{{ review.title }}</p>\r
        }\r
        @if (review.comment) {\r
          <p class="review-comment">{{ review.comment }}</p>\r
        }\r
        @if (!review.title && !review.comment) {\r
          <p class="muted">Stars only, no text.</p>\r
        }\r
\r
        <div class="review-actions">\r
          @if (review.status !== 'approved') {\r
            <button\r
              type="button"\r
              class="action-button approve"\r
              [disabled]="busyId() !== null"\r
              (click)="changeStatus(review, 'approved')"\r
            >\r
              Approve\r
            </button>\r
          }\r
          @if (review.status !== 'hidden') {\r
            <button\r
              type="button"\r
              class="action-button"\r
              [disabled]="busyId() !== null"\r
              (click)="changeStatus(review, 'hidden')"\r
            >\r
              Hide\r
            </button>\r
          }\r
          <button\r
            type="button"\r
            class="action-button danger"\r
            [disabled]="busyId() !== null"\r
            (click)="remove(review)"\r
          >\r
            Delete\r
          </button>\r
        </div>\r
      </article>\r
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
}`, styles: ["/* src/app/admin/admin-reviews/admin-reviews.css */\n.page-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 0.6rem;\n}\n.page-heading h1 {\n  color: var(--ink);\n  font-size: 1.6rem;\n  margin: 0;\n}\n.count-text {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.intro {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin-bottom: 1.2rem;\n  max-width: 680px;\n}\n.tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.tab {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n}\n.tab.active {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.tab-count {\n  background: rgb(0 0 0 / 0.08);\n  border-radius: 999px;\n  font-size: 0.7rem;\n  margin-left: 0.35rem;\n  padding: 0.1rem 0.5rem;\n}\n.tab.active .tab-count {\n  background: rgb(255 255 255 / 0.22);\n}\n.filters-bar {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.9rem;\n  margin-bottom: 1.2rem;\n}\n.filters-bar label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.filters-bar label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.filters-bar input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.85rem;\n  min-width: 260px;\n  padding: 0.55rem 0.7rem;\n}\n.search-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.62rem 1rem;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.review-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.review-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.1rem 1.3rem;\n}\n.review-top {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 0.6rem;\n}\n.product-link {\n  color: var(--ink);\n  font-weight: 700;\n  text-decoration: none;\n}\n.product-link:hover {\n  text-decoration: underline;\n}\n.reviewer {\n  color: var(--ink);\n  font-size: 0.85rem;\n  margin-top: 0.15rem;\n}\n.review-meta {\n  align-items: flex-end;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.status-badge {\n  border-radius: 999px;\n  font-size: 0.66rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.22rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending {\n  background: #fef3c7;\n  color: #92400e;\n}\n.status-approved {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-hidden {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.review-title {\n  color: var(--ink);\n  font-weight: 700;\n  margin: 0.3rem 0 0.2rem;\n}\n.review-comment {\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin: 0;\n  white-space: pre-line;\n}\n.review-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  margin-top: 0.9rem;\n}\n.action-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n}\n.action-button.approve {\n  background: #166534;\n  border-color: #166534;\n  color: white;\n}\n.action-button.danger {\n  border-color: #fca5a5;\n  color: #b91c1c;\n}\n.action-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=admin-reviews.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminReviews, { className: "AdminReviews", filePath: "src/app/admin/admin-reviews/admin-reviews.ts", lineNumber: 28 });
})();
export {
  AdminReviews
};
//# sourceMappingURL=chunk-6NKPJ5D7.js.map
