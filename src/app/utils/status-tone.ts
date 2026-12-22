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
