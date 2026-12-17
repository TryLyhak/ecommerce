import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminPayment } from '../../models/admin-payment.model';
import { AdminPaymentService } from '../../services/admin-payment.service';
import { AuthService } from '../../services/auth.service';
import { payment } from '../admin-payments/admin-payments.spec';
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
