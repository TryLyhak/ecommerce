import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { AppNotification, NotificationParams } from '../models/notification.model';
import { LanguageService } from '../services/language.service';
import { translocoTesting } from '../../testing/transloco-testing';
import { NotificationTextPipe } from './notification-text.pipe';

describe('NotificationTextPipe', () => {
  let pipe: NotificationTextPipe;

  const note = (key: string, params: NotificationParams): AppNotification => ({
    id: 'a1b2',
    key,
    params,
    read: false,
    read_at: null,
    created_at: '2026-12-11T08:00:00Z',
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [NotificationTextPipe, { provide: LanguageService, useValue: { lang: signal('en') } }],
    });
    TestBed.inject(TranslocoService).setActiveLang('en');
    pipe = TestBed.inject(NotificationTextPipe);
  });

  it('writes a customer sentence with the order number and a dollar total', () => {
    expect(pipe.transform(note('order.placed', { order_number: 'SS-1001', total: 12.5 })))
      .toBe('We received your order SS-1001. Total: $12.50.');
  });

  it('translates the order status inside the sentence', () => {
    const text = pipe.transform(note('order.status_changed', { order_number: 'SS-1001', status: 'shipped' }));

    expect(text).toContain('SS-1001');
    expect(text).not.toContain('shipped'); // the raw API word is replaced by its translation
  });

  it('uses the special text when an unpaid order expired', () => {
    const normal = pipe.transform(note('order.status_changed', { order_number: 'SS-1', status: 'cancelled' }));
    const expired = pipe.transform(note('order.status_changed', { order_number: 'SS-1', status: 'cancelled', reason: 'expired' }));

    expect(expired).not.toBe(normal);
  });

  it('shows loyalty points as a positive number, with the new balance', () => {
    expect(pipe.transform(note('loyalty.points_changed', { kind: 'earned', points: 25, balance: 325, order_number: 'SS-9' })))
      .toBe('You earned 25 points on order SS-9. Balance: 325.');

    // A staff removal is sent as -50: the sentence says "50", with its own wording
    const removed = pipe.transform(note('loyalty.points_changed', { kind: 'adjusted', points: -50, balance: 275 }));
    expect(removed).toContain('50');
    expect(removed).not.toContain('-50');
  });

  it('reads staff texts from the admin texts', () => {
    expect(pipe.transform(note('staff.order.new', { order_number: 'SS-7', customer_name: 'Dara', total: 40, method: 'cod' })))
      .toMatch(/^New order SS-7 from Dara: \$40\.00 \(.+\)\.$/);

    expect(pipe.transform(note('staff.stock.low', { product_name: 'Mug', variant: 'Blue', stock: 2 })))
      .toBe('Low stock: Mug (Blue), only 2 left.');
  });

  it('has staff texts for a customer cancel and a new review', () => {
    expect(pipe.transform(note('staff.order.cancelled', { order_number: 'SS-7', customer_name: 'Dara', total: 40 })))
      .toBe('Order SS-7 from Dara ($40.00) was cancelled by the customer.');
    expect(pipe.transform(note('staff.review.new', { product_name: 'Silver Ring', rating: 4 })))
      .toBe('A new review of Silver Ring waits for your approval.');
  });

  it('says "out of stock" when the stock reached 0', () => {
    expect(pipe.transform(note('staff.stock.low', { product_name: 'Mug', stock: 0 }))).toBe('Out of stock: Mug.');
  });

  it('falls back to a general sentence for a key it does not know', () => {
    expect(pipe.transform(note('something.new', {}))).toBe('You have a new notification.');
  });
});
