import { AppNotification } from '../models/notification.model';
import { notificationIcon, notificationLink } from './notification-view';

describe('notification view', () => {
  const note = (key: string, params: AppNotification['params']) => ({ key, params }) as AppNotification;

  it('sends a flagged payment notification to the payment page, with a warning icon', () => {
    const flagged = note('staff.payment.flagged', { payment_id: 9, order_id: 12, order_number: 'SS-1' });

    expect(notificationLink(flagged)).toBe('/admin/payments/9');
    expect(notificationIcon(flagged)).toBe('bi-exclamation-octagon');
    // An old row without the payment id still lands on the open flags
    expect(notificationLink(note('staff.payment.flagged', {}))).toBe('/admin/payments?flag=open');
  });

  it('sends a customer cancel and a new review to the staff pages', () => {
    const cancelled = note('staff.order.cancelled', { order_id: 12, order_number: 'SS-1' });
    expect(notificationLink(cancelled)).toBe('/admin/orders/12');
    expect(notificationIcon(cancelled)).toBe('bi-x-circle');

    const review = note('staff.review.new', { review_id: 3, product_id: 7, product_name: 'Ring', rating: 4 });
    expect(notificationLink(review)).toBe('/admin/reviews');
    expect(notificationIcon(review)).toBe('bi-star');
  });

  it('keeps the other links as they were', () => {
    expect(notificationLink(note('staff.payment.received', { order_id: 12 }))).toBe('/admin/orders/12');
    expect(notificationLink(note('refund.approved', { order_id: 12 }))).toBe('/orders/12');
  });
});
