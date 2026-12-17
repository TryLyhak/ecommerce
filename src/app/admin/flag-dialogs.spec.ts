import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { confirmAndWait, popupOpen, startTranslations } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { AdminPayment } from '../models/admin-payment.model';
import { AdminPaymentService } from '../services/admin-payment.service';
import { flagOf, payment } from './admin-payments/admin-payments.spec';
import { moneyIn, openFlagDialog } from './flag-dialogs';

describe('Flagged payment dialogs', () => {
  let calls: { action: string; id: number; note: string }[];
  let answer: () => Observable<unknown>;
  const service = {
    review: (id: number, note: string) => (calls.push({ action: 'review', id, note }), answer()),
    confirm: (id: number, note: string) => (calls.push({ action: 'confirm', id, note }), answer()),
    refund: (id: number, note: string) => (calls.push({ action: 'refund', id, note }), answer()),
  } as unknown as AdminPaymentService;

  const flagged = (overrides: Partial<AdminPayment> = {}) =>
    payment({ status: 'pending', flag: flagOf(), flag_actions: ['review', 'confirm', 'refund'], ...overrides });

  beforeEach(() => {
    calls = [];
    answer = () => of({});
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations(); // translate() needs a running TranslocoService
  });

  afterEach(() => Swal.close());

  const text = (id: string) => document.getElementById(id)?.textContent ?? '';
  const message = () => document.querySelector('.swal2-validation-message')?.textContent ?? '';
  const write = (note: string) => ((document.getElementById('flag-note') as HTMLTextAreaElement).value = note);

  it('formats dollars as $ and keeps the code of another currency', () => {
    expect(moneyIn(15, 'USD')).toBe('$15.00');
    expect(moneyIn(60000, 'KHR')).toContain('60,000.00');
    expect(moneyIn(60000, 'KHR')).toContain('KHR');
    expect(moneyIn(5, 'ZZZZ')).toBe('5.00 ZZZZ'); // not a real currency code
  });

  it('confirm by hand: says what happens and what arrived, is red, and sends the reason', async () => {
    const result = openFlagDialog('confirm', flagged(), service);
    await popupOpen('flag-what');

    expect(Swal.getTitle()?.textContent).toBe('Confirm this payment by hand?');
    expect(text('flag-what')).toContain('SS-20261213-AAAAAA will be marked as paid ($15.00)');
    expect(text('flag-extra')).toContain('KHR');
    expect(Swal.getConfirmButton()?.classList).toContain('swal2-danger');
    expect(document.activeElement).toBe(Swal.getCancelButton());

    write('  Portfolio shows the right money  ');
    await confirmAndWait();

    expect(calls).toEqual([{ action: 'confirm', id: 7, note: 'Portfolio shows the right money' }]);
    expect(await result).toBeTrue();
  });

  it('refund: refunds the money that arrived; a waiting order is cancelled, a cancelled one stays so', async () => {
    let result = openFlagDialog('refund', flagged(), service);
    await popupOpen('flag-what');
    expect(Swal.getTitle()?.textContent).toContain('KHR');
    expect(text('flag-what')).toContain('will be cancelled, and its items go back in stock');
    expect(text('flag-extra')).toContain('does NOT send the money');
    Swal.close();
    await result;

    const cancelled = flagged({
      flag: flagOf({ reason: 'paid_after_cancel', received_amount: 15, received_currency: 'USD' }),
      order: { id: 12, order_number: 'SS-20261213-AAAAAA', status: 'cancelled', payment_status: 'cancelled' },
    });
    result = openFlagDialog('refund', cancelled, service);
    await popupOpen('flag-what');
    expect(Swal.getTitle()?.textContent).toBe('Refund $15.00?');
    expect(text('flag-what')).toContain('stays cancelled');
    Swal.close();
    expect(await result).toBeFalse();
    expect(calls).toEqual([]);
  });

  it('mark as reviewed: not red, needs a note, and shows a server error inside the pop-up', async () => {
    answer = () => throwError(() => new HttpErrorResponse({ status: 422, error: { message: 'This payment has no open flag. Reload the page.' } }));
    const result = openFlagDialog('review', flagged(), service);
    await popupOpen('flag-what');

    expect(Swal.getConfirmButton()?.classList).not.toContain('swal2-danger');
    expect(text('flag-what')).toContain('the payment stays unpaid');

    write('x');
    await confirmAndWait();
    expect(message()).toContain('at least 3 characters');
    expect(calls).toEqual([]);

    write('Handled in the portal');
    await confirmAndWait();
    expect(calls.length).toBe(1);
    expect(message()).toContain('no open flag');
    Swal.close();
    expect(await result).toBeFalse();
  });
});
