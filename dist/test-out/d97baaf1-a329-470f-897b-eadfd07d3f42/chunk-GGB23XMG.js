import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/models/order.model.ts
var ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS, PAYMENT_METHOD_LABELS;
var init_order_model = __esm({
  "src/app/models/order.model.ts"() {
    "use strict";
    ORDER_STATUS_LABELS = {
      pending: "Pending",
      confirmed: "Confirmed",
      processing: "Processing",
      ready_to_ship: "Ready to ship",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      returned: "Returned"
    };
    PAYMENT_STATUS_LABELS = {
      pending: "Unpaid",
      processing: "Processing",
      paid: "Paid",
      failed: "Failed",
      cancelled: "Cancelled",
      refunded: "Refunded"
    };
    PAYMENT_METHOD_LABELS = {
      cod: "Cash on Delivery",
      khqr: "KHQR",
      aba: "ABA",
      acleda: "ACLEDA"
    };
  }
});

export {
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  init_order_model
};
//# sourceMappingURL=chunk-GGB23XMG.js.map
