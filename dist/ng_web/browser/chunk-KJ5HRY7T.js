// src/app/models/order.model.ts
var ORDER_STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  ready_to_ship: "Ready to ship",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  returned: "Returned"
};
var PAYMENT_STATUS_LABELS = {
  pending: "Unpaid",
  processing: "Processing",
  paid: "Paid",
  failed: "Failed",
  cancelled: "Cancelled",
  refunded: "Refunded"
};
var PAYMENT_METHOD_LABELS = {
  cod: "Cash on Delivery",
  khqr: "KHQR",
  aba: "ABA",
  acleda: "ACLEDA"
};

export {
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  PAYMENT_METHOD_LABELS
};
//# sourceMappingURL=chunk-KJ5HRY7T.js.map
