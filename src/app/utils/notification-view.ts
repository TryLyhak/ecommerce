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
    case 'staff.stock.low':
      return 'bi-exclamation-triangle';
    default:
      return 'bi-bell';
  }
}

// Where a click on the notification goes, or null when there is nothing to open.
// The API sends ids only; the app decides the pages, so routes can change without touching old rows.
export function notificationLink(notification: AppNotification): string[] | null {
  const p = notification.params;

  switch (notification.key) {
    case 'staff.order.new':
    case 'staff.payment.received':
      return p.order_id ? ['/admin/orders', String(p.order_id)] : null;
    case 'staff.stock.low':
      return p.product_id ? ['/admin/products', String(p.product_id), 'edit'] : null;
    case 'loyalty.points_changed':
      return ['/account/loyalty'];
    default:
      // order.placed, payment.confirmed, order.status_changed: the customer's own order
      return p.order_id ? ['/orders', String(p.order_id)] : null;
  }
}
