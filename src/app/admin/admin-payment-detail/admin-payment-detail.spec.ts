import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminPayment } from '../../models/admin-payment.model';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { AuthService } from '../../services/auth.service';
import { flagOf, payment } from '../admin-payments/admin-payments.spec';
import { AdminPaymentDetail } from './admin-payment-detail';

describe('AdminPaymentDetail page', () => {
  const render = (answer: Observable<AdminPayment>, id = '7') => {
    TestBed.configureTestingModule({
      imports: [AdminPaymentDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id })) } },
        { provide: AdminPaymentService, useValue: { get: () => answer } },
      ],
    });
    const fixture = TestBed.createComponent(AdminPaymentDetail);
    fixture.detectChanges();
    return fixture;
  };

  const text = (fixture: { nativeElement: HTMLElement }) => fixture.nativeElement.textContent!.replace(/\s+/g, ' ');

  it('shows the facts, the order link and the provider messages with their safe fields', () => {
    const fixture = render(
      of(
        payment({
          events: [
            {
              id: 1,
              type: 'check',
              result: '00 Success!',
              http_status: 200,
              details: [{ key: 'response.data.payment_status', value: 'APPROVED' }],
              created_at: '2026-12-13T03:00:00Z',
            },
            { id: 2, type: 'something_new', result: null, http_status: null, details: [], created_at: '2026-12-13T03:01:00Z' },
          ],
        }),
      ),
    );
    const page = text(fixture);

    expect(page).toContain('$15.00');
    expect(page).toContain('SS-PAY-AAA');
    expect(page).toContain('BANK-123');
    expect(page).toContain('Status check');
    expect(page).toContain('00 Success!');
    expect(page).toContain('HTTP 200');
    expect(page).toContain('response.data.payment_status');
    expect(page).toContain('APPROVED');
    // An unknown kind of message is shown by its raw name, not a missing translation key
    expect(page).toContain('something_new');
    expect(page).not.toContain('admin.payments.event');
    expect(fixture.nativeElement.querySelector('.order-link').getAttribute('href')).toBe('/admin/orders/12');
    expect(page).toContain('To refund this payment, open its order.');
  });

  it('shows a refund that still has to be sent in PayWay', () => {
    const fixture = render(
      of(
        payment({
          status: 'refund_pending',
          events: [],
          refund: {
            id: 1, status: 'awaiting_manual', channel: 'payway_manual', amount: 15, reason: 'Broken',
            restocked: false, created_by: 'Scott', created_at: '2026-12-13T04:00:00Z',
            completed_by: null, completed_at: null, portal_reference: null, completion_note: null,
          },
        }),
      ),
    );
    const box = fixture.nativeElement.querySelector('.refund-box');

    expect(box.classList).toContain('waiting');
    expect(box.textContent).toContain('Refund of $15.00 approved: not sent yet');
    expect(box.textContent).toContain('Reason: Broken');
    expect(box.textContent).toContain('Mark as sent');
    expect(text(fixture)).toContain('No messages with the provider for this payment.');
  });

  it('says "not found" for a missing payment or a bad id', () => {
    let fixture = render(throwError(() => new HttpErrorResponse({ status: 404 })));
    expect(text(fixture)).toContain('Payment not found');

    TestBed.resetTestingModule();
    fixture = render(of(payment()), 'abc');
    expect(text(fixture)).toContain('Payment not found');
  });
});

describe('AdminPaymentDetail flagged payment', () => {
  const render = (value: AdminPayment, permissions: string[]) => {
    TestBed.configureTestingModule({
      imports: [AdminPaymentDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { hasPermission: (name: string) => permissions.includes(name), user: signal(null) } },
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id: '7' })) } },
        { provide: AdminPaymentService, useValue: { get: () => of(value) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminPaymentDetail);
    fixture.detectChanges();
    return fixture;
  };

  const buttons = (fixture: { nativeElement: HTMLElement }) =>
    [...fixture.nativeElement.querySelectorAll('.flag-actions button')].map((b) => b.textContent!.trim());
  const open = payment({ status: 'pending', flag: flagOf(), flag_actions: ['review', 'confirm', 'refund'], events: [] });

  it('shows an open flag in red, says the order is not paid, and offers every decision to super_admin', () => {
    const fixture = render(open, ['payments.verify', 'payments.refund', 'payments.confirm_manual']);
    const box = fixture.nativeElement.querySelector('.flag-box');

    expect(box.classList).toContain('open');
    expect(box.textContent).toContain('Money arrived but was not accepted');
    expect(box.textContent).toContain('Paid in another currency (or none)');
    expect(box.textContent).toContain('The order is NOT marked as paid');
    expect(buttons(fixture)).toEqual(['Confirm as paid', 'Refund the customer', 'Mark as reviewed']);
  });

  it('hides "Confirm as paid" from a store manager, and every button from order staff', () => {
    let fixture = render(open, ['payments.verify', 'payments.refund']);
    expect(buttons(fixture)).toEqual(['Refund the customer', 'Mark as reviewed']);

    TestBed.resetTestingModule();
    fixture = render(open, ['payments.view']);
    expect(buttons(fixture)).toEqual([]);
    expect(fixture.nativeElement.querySelector('.flag-box').textContent).toContain('Your role cannot decide on this payment');
  });

  it('only offers what the server allows (money after the cancel cannot be confirmed)', () => {
    const fixture = render(
      payment({ status: 'cancelled', flag: flagOf({ reason: 'paid_after_cancel' }), flag_actions: ['review', 'refund'], events: [] }),
      ['payments.verify', 'payments.refund', 'payments.confirm_manual'],
    );
    expect(buttons(fixture)).toEqual(['Refund the customer', 'Mark as reviewed']);
  });

  it('shows a decided flag in grey, with who decided and why', () => {
    const fixture = render(
      payment({
        flag: flagOf({ open: false, review_action: 'confirmed', reviewed_by: 'Scott', reviewed_at: '2026-12-13T05:00:00Z', review_note: 'Portal checked' }),
        events: [],
      }),
      ['payments.verify', 'payments.refund', 'payments.confirm_manual'],
    );
    const box = fixture.nativeElement.querySelector('.flag-box');

    expect(box.classList).not.toContain('open');
    expect(box.textContent).toContain('Confirmed as paid by hand');
    expect(box.textContent).toContain('by Scott');
    expect(box.textContent).toContain('Portal checked');
    expect(buttons(fixture)).toEqual([]);
  });
});
