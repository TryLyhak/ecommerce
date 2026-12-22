import { orderStatusTone, paymentStatusTone, recordStatusTone } from './status-tone';

// Part 10: the chip colours keep the meaning the old admin badges had
describe('status tones', () => {
  it('orders', () => {
    expect(orderStatusTone('pending')).toBe('warning');
    expect(orderStatusTone('shipped')).toBe('info');
    expect(orderStatusTone('delivered')).toBe('success');
    expect(orderStatusTone('cancelled')).toBe('danger');
  });

  it('payments: paid green, refund waiting orange, failed red, the rest grey', () => {
    expect(paymentStatusTone('paid')).toBe('success');
    expect(paymentStatusTone('refund_pending')).toBe('warning');
    expect(paymentStatusTone('failed')).toBe('danger');
    expect(paymentStatusTone('pending')).toBe('');
    expect(paymentStatusTone('refunded')).toBe('');
  });

  it('products, coupons, flash sales, banners and reviews', () => {
    for (const status of ['active', 'live', 'approved']) {
      expect(recordStatusTone(status)).withContext(status).toBe('success');
    }
    expect(recordStatusTone('scheduled')).toBe('info');
    for (const status of ['draft', 'pending', 'expired', 'used_up', 'ended']) {
      expect(recordStatusTone(status)).withContext(status).toBe('warning');
    }
    expect(recordStatusTone('off')).toBe('danger');
    expect(recordStatusTone('hidden')).toBe('danger');
    expect(recordStatusTone('archived')).toBe('');
  });
});
