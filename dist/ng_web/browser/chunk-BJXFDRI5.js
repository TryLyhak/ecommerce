import {
  AdminOrderService
} from "./chunk-K5LC5T23.js";
import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS
} from "./chunk-KJ5HRY7T.js";
import {
  ActivatedRoute,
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
  CurrencyPipe,
  DatePipe
} from "./chunk-QLX642OA.js";
import {
  Component,
  HttpErrorResponse,
  __toESM,
  computed,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-order-detail/admin-order-detail.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.attribute;
function AdminOrderDetail_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Loading the order...");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 3)(1, "h2");
    \u0275\u0275text(2, "Order not found");
    \u0275\u0275elementEnd()();
  }
}
function AdminOrderDetail_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275conditionalCreate(1, AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_For_2_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const option_r2 = ctx.$implicit;
    const \u0275$index_61_r3 = ctx.$index;
    const \u0275$count_61_r4 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", option_r2.attribute, ": ", option_r2.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_61_r3 === \u0275$count_61_r4 - 1) ? 1 : -1);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 20);
    \u0275\u0275repeaterCreate(1, AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_For_2_Template, 2, 3, null, null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminOrderDetail_Conditional_6_Conditional_0_For_18_Conditional_4_Template, 3, 0, "small", 20);
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.product_name);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = item_r5.variant_options) ? 4 : -1, tmp_14_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", item_r5.product_sku || "No SKU", " \xB7 ", \u0275\u0275pipeBind1(7, 6, item_r5.unit_price), " \xD7 ", item_r5.quantity);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, item_r5.line_total));
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(entry_r6.note);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AdminOrderDetail_Conditional_6_Conditional_0_For_24_Conditional_6_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[entry_r6.to_status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(5, 4, entry_r6.created_at, "medium"), " \xB7 ", entry_r6.changed_by ? "by " + entry_r6.changed_by : "customer or system", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(entry_r6.note ? 6 : -1);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em", 22);
    \u0275\u0275text(1, "Sandbox");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const payment_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", \u0275\u0275pipeBind2(1, 1, payment_r7.paid_at, "medium"), " ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const payment_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 recorded by ", payment_r7.confirmed_by, " ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const payment_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reference: ", payment_r7.provider_reference);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const payment_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Note: ", payment_r7.note);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_4_Template, 2, 0, "em", 22);
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275conditionalCreate(7, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_7_Template, 2, 4);
    \u0275\u0275conditionalCreate(8, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_8_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_9_Template, 2, 1, "small");
    \u0275\u0275conditionalCreate(10, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Conditional_10_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const payment_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.methodLabels[payment_r7.method]);
    \u0275\u0275advance();
    \u0275\u0275conditional(payment_r7.is_sandbox ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.paymentLabels[payment_r7.status], " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(payment_r7.paid_at ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(payment_r7.confirmed_by ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(payment_r7.provider_reference ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(payment_r7.note ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 8, payment_r7.amount));
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 23)(1, "span");
    \u0275\u0275text(2, "Note (optional, saved in the progress list)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 27);
    \u0275\u0275listener("input", function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_0_Template_textarea_input_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.onNoteInput($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r0.note());
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_For_2_Template_button_click_0_listener() {
      const status_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.changeStatus(status_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Mark as ", ctx_r0.statusLabels[status_r10], " ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "Waiting for payment. The order can move forward once it is paid.");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "label")(2, "span");
    \u0275\u0275text(3, "Cash collected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 29);
    \u0275\u0275listener("input", function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_4_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.onCashInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 28);
    \u0275\u0275listener("click", function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.recordCash());
    });
    \u0275\u0275text(6, " Record cash collected ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r0.cashAmount());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.cancelOrder());
    });
    \u0275\u0275text(1, " Cancel order ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "This order has been paid. It needs a refund before it can be cancelled.");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "No further actions for this order.");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_0_Template, 4, 1, "label", 23);
    \u0275\u0275repeaterCreate(1, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_For_2_Template, 2, 2, "button", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(3, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_3_Template, 2, 0, "p", 15);
    \u0275\u0275conditionalCreate(4, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_4_Template, 7, 2, "div", 25);
    \u0275\u0275conditionalCreate(5, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_5_Template, 2, 1, "button", 26);
    \u0275\u0275conditionalCreate(6, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_6_Template, 2, 0, "p", 15);
    \u0275\u0275conditionalCreate(7, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Conditional_7_Template, 2, 0, "p", 15);
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.canChangeStatus() && (ctx_r0.forwardStatuses().length > 0 || ctx_r0.canCancel()) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.forwardStatuses());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.waitingForPayment() && ctx_r0.canChangeStatus() && o_r13.status === "pending" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canRecordCash() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canCancel() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.paidNeedsRefund() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.forwardStatuses().length === 0 && !ctx_r0.canCancel() && !ctx_r0.canRecordCash() && !ctx_r0.waitingForPayment() && !ctx_r0.paidNeedsRefund() ? 7 : -1);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "You can view this order, but your role cannot change it.");
    \u0275\u0275elementEnd();
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Free ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, o_r13.delivery_fee), " ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2, "Discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, o_r13.discount_total));
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "br");
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", o_r13.customer == null ? null : o_r13.customer.phone, " ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", o_r13.shipping.district, ", ");
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "br");
    \u0275\u0275elementStart(1, "small", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Zone: ", o_r13.shipping.zone);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Customer note: ", o_r13.customer_note);
  }
}
function AdminOrderDetail_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div")(2, "h1");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 6);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 7)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 8);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 9)(13, "div", 10)(14, "section", 11)(15, "h2");
    \u0275\u0275text(16, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(17, AdminOrderDetail_Conditional_6_Conditional_0_For_18_Template, 11, 10, "div", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "section", 11)(20, "h2");
    \u0275\u0275text(21, "Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "ol", 13);
    \u0275\u0275repeaterCreate(23, AdminOrderDetail_Conditional_6_Conditional_0_For_24_Template, 7, 7, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "section", 11)(26, "h2");
    \u0275\u0275text(27, "Payments");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(28, AdminOrderDetail_Conditional_6_Conditional_0_For_29_Template, 14, 10, "div", 14, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 10)(31, "section", 11)(32, "h2");
    \u0275\u0275text(33, "Actions");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(34, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_34_Template, 8, 6)(35, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_35_Template, 2, 0, "p", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "section", 11)(37, "h2");
    \u0275\u0275text(38, "Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 16)(40, "span");
    \u0275\u0275text(41, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 16)(46, "span");
    \u0275\u0275text(47, "Delivery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span");
    \u0275\u0275conditionalCreate(49, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_49_Template, 1, 0)(50, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_50_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(51, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_51_Template, 6, 3, "div", 16);
    \u0275\u0275elementStart(52, "div", 17)(53, "span");
    \u0275\u0275text(54, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "strong");
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "section", 11)(59, "h2");
    \u0275\u0275text(60, "Customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "p", 18);
    \u0275\u0275text(62);
    \u0275\u0275element(63, "br");
    \u0275\u0275text(64);
    \u0275\u0275conditionalCreate(65, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_65_Template, 2, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "section", 11)(67, "h2");
    \u0275\u0275text(68, "Delivery address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "p", 18);
    \u0275\u0275text(70);
    \u0275\u0275element(71, "br");
    \u0275\u0275text(72);
    \u0275\u0275element(73, "br");
    \u0275\u0275conditionalCreate(74, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_74_Template, 1, 1);
    \u0275\u0275text(75);
    \u0275\u0275conditionalCreate(76, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_76_Template, 3, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(77, AdminOrderDetail_Conditional_6_Conditional_0_Conditional_77_Template, 2, 1, "p", 19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const o_r13 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(o_r13.order_number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Placed on ", \u0275\u0275pipeBind2(6, 23, o_r13.created_at, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", o_r13.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[o_r13.status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.methodLabels[o_r13.payment_method], " \xB7 ", ctx_r0.paymentLabels[o_r13.payment_status]);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(o_r13.items ?? \u0275\u0275pureFunction0(30, _c0));
    \u0275\u0275advance(6);
    \u0275\u0275repeater(o_r13.status_history ?? \u0275\u0275pureFunction0(31, _c0));
    \u0275\u0275advance(5);
    \u0275\u0275repeater(o_r13.payments ?? \u0275\u0275pureFunction0(32, _c0));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.canChangeStatus() || ctx_r0.canRecordCash() ? 34 : 35);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 26, o_r13.subtotal));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(o_r13.delivery_fee === 0 ? 49 : 50);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r13.discount_total > 0 ? 51 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 28, o_r13.total));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", o_r13.customer == null ? null : o_r13.customer.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", o_r13.customer == null ? null : o_r13.customer.email, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((o_r13.customer == null ? null : o_r13.customer.phone) ? 65 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", o_r13.shipping.name, " \xB7 ", o_r13.shipping.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", o_r13.shipping.address_line);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r13.shipping.district ? 74 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", o_r13.shipping.province, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r13.shipping.zone ? 76 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r13.customer_note ? 77 : -1);
  }
}
function AdminOrderDetail_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminOrderDetail_Conditional_6_Conditional_0_Template, 78, 33);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.order()) ? 0 : -1, tmp_1_0);
  }
}
var AdminOrderDetail = class _AdminOrderDetail {
  route = inject(ActivatedRoute);
  orderService = inject(AdminOrderService);
  auth = inject(AuthService);
  // Friendly texts for the screen
  statusLabels = ORDER_STATUS_LABELS;
  paymentLabels = PAYMENT_STATUS_LABELS;
  methodLabels = PAYMENT_METHOD_LABELS;
  // Signals: the template updates automatically when they change
  order = signal(null, ...ngDevMode ? [{ debugName: "order" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  // true while a change is being sent
  note = signal("", ...ngDevMode ? [{ debugName: "note" }] : []);
  // an optional note saved with a status change
  cashAmount = signal("", ...ngDevMode ? [{ debugName: "cashAmount" }] : []);
  // the cash amount typed in the form
  // Can this person change statuses at all? (Customer Support, for example, can only look.)
  canChangeStatus = computed(() => this.auth.hasPermission("orders.update_status"), ...ngDevMode ? [{ debugName: "canChangeStatus" }] : []);
  // An online order that has not been paid cannot move forward (the server enforces this too)
  waitingForPayment = computed(() => {
    const order = this.order();
    return !!order && order.payment_method !== "cod" && order.payment_status !== "paid";
  }, ...ngDevMode ? [{ debugName: "waitingForPayment" }] : []);
  // The forward buttons: the statuses the server allows, without "cancelled"
  forwardStatuses = computed(() => {
    const order = this.order();
    if (!order || !this.canChangeStatus() || this.waitingForPayment()) {
      return [];
    }
    return order.allowed_next_statuses.filter((status) => status !== "cancelled");
  }, ...ngDevMode ? [{ debugName: "forwardStatuses" }] : []);
  // Cancelling needs its own permission, and a paid order needs a refund first
  canCancel = computed(() => {
    const order = this.order();
    return !!order && this.canChangeStatus() && this.auth.hasPermission("orders.cancel") && order.allowed_next_statuses.includes("cancelled") && order.payment_status !== "paid";
  }, ...ngDevMode ? [{ debugName: "canCancel" }] : []);
  paidNeedsRefund = computed(() => {
    const order = this.order();
    return !!order && order.allowed_next_statuses.includes("cancelled") && order.payment_status === "paid";
  }, ...ngDevMode ? [{ debugName: "paidNeedsRefund" }] : []);
  canRecordCash = computed(() => !!this.order()?.can_record_cod_payment && this.auth.hasPermission("payments.verify"), ...ngDevMode ? [{ debugName: "canRecordCash" }] : []);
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
  static \u0275fac = function AdminOrderDetail_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminOrderDetail)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminOrderDetail, selectors: [["app-admin-order-detail"]], decls: 7, vars: 1, consts: [["routerLink", "/admin/orders", 1, "back-link"], [1, "bi", "bi-arrow-left"], [1, "state-text"], [1, "card", "text-center"], [1, "state-text", "error"], [1, "order-heading"], [1, "order-date"], [1, "badges"], [1, "pay-badge"], [1, "order-layout"], [1, "column"], [1, "card"], [1, "item-row"], [1, "timeline"], [1, "payment-row"], [1, "hint"], [1, "summary-line"], [1, "summary-total"], [1, "plain-text"], [1, "plain-text", "note-text"], [1, "variant-text"], [1, "timeline-note"], [1, "sandbox-tag"], [1, "note-box"], ["type", "button", 1, "action-button", 3, "disabled"], [1, "cash-box"], ["type", "button", 1, "cancel-button", 3, "disabled"], ["rows", "2", "maxlength", "500", 3, "input", "value"], ["type", "button", 1, "action-button", 3, "click", "disabled"], ["type", "number", "min", "0", "step", "0.01", 3, "input", "value"], ["type", "button", 1, "cancel-button", 3, "click", "disabled"], [1, "muted"]], template: function AdminOrderDetail_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "a", 0);
      \u0275\u0275element(1, "i", 1);
      \u0275\u0275text(2, " All orders");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, AdminOrderDetail_Conditional_3_Template, 2, 0, "p", 2)(4, AdminOrderDetail_Conditional_4_Template, 3, 0, "section", 3)(5, AdminOrderDetail_Conditional_5_Template, 2, 1, "p", 4)(6, AdminOrderDetail_Conditional_6_Template, 1, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading() ? 3 : ctx.notFound() ? 4 : ctx.errorMessage() ? 5 : 6);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ['\n\n.back-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.order-heading[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.order-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.25rem 0 0;\n}\n.badges[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n}\n.pay-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.28rem 0.7rem;\n}\n.order-layout[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.column[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.25rem;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row[_ngcontent-%COMP%], \n.payment-row[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row[_ngcontent-%COMP%]    + .item-row[_ngcontent-%COMP%], \n.payment-row[_ngcontent-%COMP%]    + .payment-row[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.item-row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%], \n.payment-row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.item-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \n.payment-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.sandbox-tag[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  border-radius: 999px;\n  color: #8a5a00;\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  margin: 0.2rem 0;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n  width: fit-content;\n}\n.timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 0;\n}\n.timeline[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.note-box[_ngcontent-%COMP%], \n.cash-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n  margin-bottom: 0.8rem;\n}\n.note-box[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.cash-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.note-box[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], \n.cash-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.action-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-bottom: 0.6rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.action-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.cash-box[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  margin-top: 0.8rem;\n  padding-top: 0.9rem;\n}\n.cancel-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-top: 0.8rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.cancel-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #fdecea;\n}\n.action-button[_ngcontent-%COMP%]:disabled, \n.cancel-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.4rem 0 0;\n}\n.summary-line[_ngcontent-%COMP%], \n.summary-total[_ngcontent-%COMP%] {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.28rem 0.7rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed[_ngcontent-%COMP%], \n.status-processing[_ngcontent-%COMP%], \n.status-ready_to_ship[_ngcontent-%COMP%] {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped[_ngcontent-%COMP%] {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled[_ngcontent-%COMP%], \n.status-returned[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.variant-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n@media (max-width: 991px) {\n  .order-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-order-detail.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminOrderDetail, [{
    type: Component,
    args: [{ selector: "app-admin-order-detail", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<a routerLink="/admin/orders" class="back-link"><i class="bi bi-arrow-left"></i> All orders</a>\r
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
                @if (item.variant_options; as options) {\r
                  <small class="variant-text">\r
                    @for (option of options; track option.attribute) {\r
                      {{ option.attribute }}: {{ option.value }}@if (!$last) { \xB7 }\r
                    }\r
                  </small>\r
                }\r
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
}`, styles: ['/* src/app/admin/admin-order-detail/admin-order-detail.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1rem;\n  text-decoration: none;\n}\n.state-text {\n  color: var(--muted);\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.order-heading {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n.order-heading h1 {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.25rem 0 0;\n}\n.badges {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n}\n.pay-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.28rem 0.7rem;\n}\n.order-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.column {\n  display: grid;\n  gap: 1.25rem;\n}\n.card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.25rem;\n}\n.card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row,\n.payment-row {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row + .item-row,\n.payment-row + .payment-row {\n  border-top: 1px solid var(--line);\n}\n.item-row div,\n.payment-row div {\n  display: flex;\n  flex-direction: column;\n}\n.item-row small,\n.payment-row small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.sandbox-tag {\n  background: #fff6e5;\n  border-radius: 999px;\n  color: #8a5a00;\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  margin: 0.2rem 0;\n  padding: 0.15rem 0.5rem;\n  text-transform: uppercase;\n  width: fit-content;\n}\n.timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline li {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline li::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline li:last-child {\n  padding-bottom: 0;\n}\n.timeline small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note {\n  color: var(--ink);\n}\n.note-box,\n.cash-box label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n  margin-bottom: 0.8rem;\n}\n.note-box span,\n.cash-box label span {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.note-box textarea,\n.cash-box input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.88rem;\n  padding: 0.55rem 0.7rem;\n}\n.action-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-bottom: 0.6rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.action-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.cash-box {\n  border-top: 1px solid var(--line);\n  margin-top: 0.8rem;\n  padding-top: 0.9rem;\n}\n.cancel-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  display: block;\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin-top: 0.8rem;\n  padding: 0.7rem 1rem;\n  width: 100%;\n}\n.cancel-button:hover:not(:disabled) {\n  background: #fdecea;\n}\n.action-button:disabled,\n.cancel-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.hint {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.4rem 0 0;\n}\n.summary-line,\n.summary-total {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.muted {\n  color: var(--muted);\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.28rem 0.7rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.variant-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text strong {\n  color: var(--ink);\n}\n@media (max-width: 991px) {\n  .order-layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-order-detail.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminOrderDetail, { className: "AdminOrderDetail", filePath: "src/app/admin/admin-order-detail/admin-order-detail.ts", lineNumber: 25 });
})();
export {
  AdminOrderDetail
};
//# sourceMappingURL=chunk-BJXFDRI5.js.map
