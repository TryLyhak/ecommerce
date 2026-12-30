import { HttpErrorResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { waitUntil } from '../../../../testing/popup-testing';
import { translocoTesting } from '../../../../testing/transloco-testing';
import { AdminOrder, AdminReturnRequest } from '../../../models/admin-order.model';
import { AdminOrderService } from '../../../services/admin-order.service';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { ReturnAnswer } from './return-answer';

describe('ReturnAnswer', () => {
  let fixture: ComponentFixture<ReturnAnswer>;
  let answerReturn: jasmine.Spy;
  const asked: AdminReturnRequest = {
    reason: 'damaged', note: '<b>Broken</b>', status: 'requested', staff_message: null,
    created_at: '2026-12-30T08:00:00Z', decided_at: null, decided_by: null,
  };
  const order = (request: Partial<AdminReturnRequest> = {}, changes: Partial<AdminOrder> = {}) =>
    ({ id: 7, order_number: 'SS-7', status: 'delivered', payment_status: 'paid', return_request: { ...asked, ...request }, ...changes }) as AdminOrder;

  const page = () => fixture.nativeElement as HTMLElement;
  const text = () => page().textContent!.replace(/\s+/g, ' ');
  const button = (name: string) => Array.from(page().querySelectorAll('button')).find((b) => b.textContent!.trim() === name);
  const type = (message: string) => {
    const box = page().querySelector('textarea')!;
    box.value = message;
    box.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const show = (value: AdminOrder, permissions = ['orders.update_status']) => {
    answerReturn = jasmine.createSpy('answerReturn').and.returnValue(of(order({ status: 'approved' })));
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        { provide: AdminOrderService, useValue: { answerReturn } },
        { provide: AuthService, useValue: { hasPermission: (name: string) => permissions.includes(name) } },
        { provide: LanguageService, useValue: { lang: signal('en') } },
      ],
    });
    fixture = TestBed.createComponent(ReturnAnswer);
    fixture.componentRef.setInput('order', value);
    document.body.appendChild(page());
    fixture.detectChanges();
  };

  afterEach(() => {
    page().remove();
    Swal.close();
  });

  it('sends the answer with its message, only after the question is confirmed', async () => {
    show(order());
    const updated: AdminOrder[] = [];
    fixture.componentInstance.updated.subscribe((value) => updated.push(value));
    expect(text()).toContain('<b>Broken</b>'); // the customer's words stay plain text

    type('  Send it to our shop.  ');
    button('Approve return')!.click();
    await waitUntil(() => Swal.isVisible(), 'the question');
    expect(answerReturn).not.toHaveBeenCalled();
    Swal.clickConfirm();
    await waitUntil(() => updated.length === 1, 'the new order');
    expect(answerReturn).toHaveBeenCalledOnceWith(7, 'approved', 'Send it to our shop.');
  });

  it('asks for a message first', () => {
    show(order());
    button('Refuse return')!.click();
    fixture.detectChanges();
    expect(Swal.isVisible()).toBeFalse();
    expect(text()).toContain('Write a message to the customer first.');
    expect(document.activeElement).toBe(page().querySelector('textarea'));

    type('It was used');
    expect(text()).not.toContain('Write a message to the customer first.');
  });

  it('loads the order again when another staff member answered first', async () => {
    show(order());
    answerReturn.and.returnValue(throwError(() => new HttpErrorResponse({ status: 422, error: { message: 'Already answered' } })));
    let reloads = 0;
    fixture.componentInstance.outdated.subscribe(() => reloads++);
    type('No');
    button('Refuse return')!.click();
    await waitUntil(() => Swal.isVisible(), 'the question');
    Swal.clickConfirm();
    await waitUntil(() => reloads === 1, 'the reload');
    expect(answerReturn).toHaveBeenCalledOnceWith(7, 'refused', 'No');
  });

  it('has no buttons without the permission, or when the order already came back', () => {
    show(order(), []);
    expect(text()).toContain('Return requested');
    expect(page().querySelector('button, textarea')).toBeNull();

    fixture.componentRef.setInput('order', order({}, { status: 'returned' }));
    fixture.detectChanges();
    expect(page().querySelector('button, textarea')).toBeNull();
  });

  it('after an approval says what to do next: refund, or record the cash first', () => {
    show(order({ status: 'approved', staff_message: 'Send it', decided_at: '2026-12-30T09:00:00Z', decided_by: 'Sokha' }));
    expect(text()).toContain('use the Refund button');
    expect(text()).toContain('by Sokha');
    expect(page().querySelector('button')).toBeNull();

    fixture.componentRef.setInput('order', order({ status: 'approved' }, { payment_status: 'pending' }));
    fixture.detectChanges();
    expect(text()).toContain('Record the cash you collected first.');
  });
});
