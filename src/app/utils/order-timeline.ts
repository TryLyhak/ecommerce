import { Order, OrderPayment, OrderStatus, TimelineNoteKey } from '../models/order.model';

/**
 * One step of the customer's order timeline:
 *  - status:          a status change (Pending, Confirmed, Cancelled...), with its note;
 *  - payment:         the money was received;
 *  - refund_approved: a refund was approved (the money still has to be sent back);
 *  - refunded:        the money was sent back.
 */
export type TimelineStep =
  | { kind: 'status'; at: string; status: OrderStatus; noteKey: TimelineNoteKey | null; note: string | null }
  | { kind: 'payment'; at: string; payment: OrderPayment }
  | { kind: 'refund_approved' | 'refunded'; at: string; amount: number; currency: string };

/**
 * Puts the status changes, payments and refunds of an order in time order (oldest first).
 * Everything comes from the server; this only arranges it. When two steps have the same
 * time, the status change stays first (sort() keeps the original order for equal times).
 */
export function orderTimeline(order: Order): TimelineStep[] {
  const steps: TimelineStep[] = (order.status_history ?? []).map((entry) => ({
    kind: 'status' as const,
    at: entry.created_at,
    status: entry.to_status,
    noteKey: entry.note_key ?? null,
    note: entry.note,
  }));

  for (const payment of order.payments ?? []) {
    if (payment.paid_at) {
      steps.push({ kind: 'payment', at: payment.paid_at, payment });
    }

    const refund = payment.refund;
    if (refund?.approved_at) {
      steps.push({ kind: 'refund_approved', at: refund.approved_at, amount: refund.amount, currency: refund.currency });
    }
    if (refund?.status === 'refunded' && refund.refunded_at) {
      steps.push({ kind: 'refunded', at: refund.refunded_at, amount: refund.amount, currency: refund.currency });
    }
  }

  return steps.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}

// "$15.00" for dollars; another currency keeps its code, e.g. "KHR 62,000.00"
export function moneyText(amount: number, currency: string | null | undefined): string {
  const code = (currency || 'USD').toUpperCase();
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${code}`;
  }
}
