import { OrderStatus } from '../models/order.model';

// The colour of a status chip (.ui-status--<tone>). Only a help for the eye: the chip's words
// always say the status. '' = the neutral grey chip.
export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | '';

export function orderStatusTone(status: OrderStatus): StatusTone {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'delivered':
      return 'success';
    case 'cancelled':
    case 'returned':
      return 'danger';
    default:
      return 'info'; // confirmed, processing, ready to ship, shipped
  }
}

// The colour of a points history chip (earned, redeemed, ...): the words say the type
export function loyaltyTypeTone(type: string): StatusTone {
  switch (type) {
    case 'earned':
    case 'refunded':
      return 'success';
    case 'redeemed':
      return 'info';
    case 'reversed':
    case 'expired':
      return 'danger';
    case 'adjusted':
      return 'warning';
    default:
      return '';
  }
}

// A payment chip: paid = green, refund waiting = orange, failed = red, the rest grey
export function paymentStatusTone(status: string): StatusTone {
  switch (status) {
    case 'paid':
      return 'success';
    case 'refund_pending':
      return 'warning';
    case 'failed':
      return 'danger';
    default:
      return '';
  }
}

// The status of a product, coupon, flash sale, banner or review (the same colours as before)
export function recordStatusTone(status: string): StatusTone {
  switch (status) {
    case 'active':
    case 'live':
    case 'approved':
      return 'success';
    case 'scheduled':
      return 'info';
    case 'draft':
    case 'pending':
    case 'expired':
    case 'used_up':
    case 'ended':
      return 'warning';
    case 'off':
    case 'hidden':
      return 'danger';
    default:
      return ''; // archived
  }
}
