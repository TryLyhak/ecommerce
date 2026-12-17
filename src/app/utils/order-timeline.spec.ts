import { Order, OrderPayment } from '../models/order.model';
import { moneyText, orderTimeline } from './order-timeline';

describe('orderTimeline', () => {
  const payment = (overrides: Partial<OrderPayment> = {}): OrderPayment => ({
    id: 1,
    method: 'khqr',
    status: 'paid',
    amount: 15,
    paid_at: '2026-12-13T03:05:00Z',
    is_sandbox: true,
    merchant_reference: 'PAY-1',
    qr_payload: null,
    gateway: 'payway',
    deeplink: null,
    under_review: false,
    refund: null,
    ...overrides,
  });

  const order = (payments: OrderPayment[]): Order =>
    ({
      status_history: [
        { from_status: null, to_status: 'pending', note_key: 'placed', note: null, created_at: '2026-12-13T03:00:00Z' },
        { from_status: 'pending', to_status: 'confirmed', note_key: null, note: 'Packed', created_at: '2026-12-13T04:00:00Z' },
        { from_status: 'confirmed', to_status: 'cancelled', note_key: null, note: null, created_at: '2026-12-13T05:00:00Z' },
      ],
      payments,
    }) as unknown as Order;

  it('puts the payment between the status changes, by time', () => {
    const steps = orderTimeline(order([payment()]));

    expect(steps.map((step) => step.kind)).toEqual(['status', 'payment', 'status', 'status']);
    expect(steps[0]).toEqual(jasmine.objectContaining({ kind: 'status', noteKey: 'placed', note: null }));
  });

  it('a PayWay refund adds "approved", then "refunded" once the money was sent', () => {
    const approved = orderTimeline(order([payment({
      status: 'refund_pending',
      refund: { status: 'approved', amount: 15, currency: 'USD', approved_at: '2026-12-13T05:00:00Z', refunded_at: null },
    })]));
    expect(approved.map((step) => step.kind)).toEqual(['status', 'payment', 'status', 'status', 'refund_approved']);

    const sent = orderTimeline(order([payment({
      status: 'refunded',
      refund: { status: 'refunded', amount: 15, currency: 'USD', approved_at: '2026-12-13T05:00:00Z', refunded_at: '2026-12-14T09:00:00Z' },
    })]));
    expect(sent.map((step) => step.kind)).toEqual(['status', 'payment', 'status', 'status', 'refund_approved', 'refunded']);
  });

  it('an instant refund (pretend bank or cash) adds only "refunded", after the status change of the same moment', () => {
    const steps = orderTimeline(order([payment({
      gateway: 'simulated',
      status: 'refunded',
      refund: { status: 'refunded', amount: 15, currency: 'USD', approved_at: null, refunded_at: '2026-12-13T05:00:00Z' },
    })]));

    expect(steps.map((step) => step.kind)).toEqual(['status', 'payment', 'status', 'status', 'refunded']);
  });

  it('an unpaid payment adds no step', () => {
    expect(orderTimeline(order([payment({ status: 'pending', paid_at: null })])).length).toBe(3);
  });

  it('writes money as $ for dollars and with its code otherwise', () => {
    expect(moneyText(15, 'USD')).toBe('$15.00');
    expect(moneyText(62000, 'KHR')).toContain('62,000.00');
    expect(moneyText(62000, 'KHR')).toContain('KHR');
  });
});
