import { AppNotification } from '../models/notification.model';

// The Bootstrap icon for each kind of notification
export function notificationIcon(notification: AppNotification): string {
  switch (notification.key) {
    case 'order.placed':
    case 'staff.order.new':
      return 'bi-bag-check';
    case 'payment.confirmed':
    case 'staff.payment.received':
      return 'bi-cash-coin';
    case 'order.status_changed':
      return notification.params.status === 'shipped' || notification.params.status === 'ready_to_ship'
        ? 'bi-truck'
        : 'bi-receipt';
    case 'loyalty.points_changed':
      return 'bi-coin';
    case 'refund.approved':
    case 'refund.completed':
    case 'staff.order.return_requested':
    case 'return.approved':
    case 'return.refused':
      return 'bi-arrow-counterclockwise';
    case 'staff.stock.low':
      return 'bi-exclamation-triangle';
    case 'staff.payment.flagged':
      return 'bi-exclamation-octagon';
    case 'staff.order.cancelled':
      return 'bi-x-circle';
    case 'staff.review.new':
      return 'bi-star';
    case 'staff.chat.message':
      return 'bi-chat-dots';
    default:
      return 'bi-bell';
  }
}

// Where a click on the notification goes (an address for router.navigateByUrl), or null.
// The API sends ids only; the app decides the pages, so routes can change without touching old rows.
export function notificationLink(notification: AppNotification): string | null {
  const p = notification.params;

  switch (notification.key) {
    case 'staff.order.new':
    case 'staff.order.cancelled':
    case 'staff.order.return_requested':
    case 'staff.payment.received':
      return p.order_id ? `/admin/orders/${p.order_id}` : null;
    case 'staff.review.new':
      return '/admin/reviews'; // opens on the Pending tab
    case 'staff.payment.flagged':
      return p.payment_id ? `/admin/payments/${p.payment_id}` : '/admin/payments?flag=open';
    case 'staff.stock.low':
      return p.product_id ? `/admin/products/${p.product_id}/edit` : null;
    case 'staff.chat.message':
      return p.conversation_id ? `/admin/chat?conversation=${p.conversation_id}` : '/admin/chat';
    case 'loyalty.points_changed':
      return '/account/loyalty';
    default:
      // order.placed, payment.confirmed, order.status_changed, refund.*: the customer's own order
      return p.order_id ? `/orders/${p.order_id}` : null;
  }
}
