import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Order, ReturnRequest } from '../../models/order.model';
import { ReturnRequestCard } from './return-request';

describe('ReturnRequestCard', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<ReturnRequestCard>;
  const url = `${environment.apiUrl}/orders/7/return-request`;
  const order = (changes: Partial<Order> = {}) =>
    ({ id: 7, status: 'delivered', can_request_return: true, return_until: '2027-01-06T08:00:00Z', return_request: null, ...changes }) as Order;
  const asked: ReturnRequest = { reason: 'damaged', note: 'Broken', status: 'requested', staff_message: null, created_at: '2026-12-30T08:00:00Z' };

  const page = () => fixture.nativeElement as HTMLElement;
  const text = () => page().textContent!.replace(/\s+/g, ' ');
  const button = (name: string) => Array.from(page().querySelectorAll('button')).find((b) => b.textContent!.trim() === name)!;
  const show = (value: Order) => {
    fixture = TestBed.createComponent(ReturnRequestCard);
    fixture.componentRef.setInput('order', value);
    document.body.appendChild(page()); // a form is only sent when it is part of the page
    fixture.detectChanges();
  };
  const send = (reason: string, note: string) => {
    fixture.componentInstance.form.setValue({ reason: reason as 'damaged', note });
    button('Send request').click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    page().remove();
    http.verify();
  });

  it('sends the reason and the note, and hands the new order to the page', () => {
    show(order());
    button('Request a return').click();
    fixture.detectChanges();
    const updated: Order[] = [];
    fixture.componentInstance.updated.subscribe((value) => updated.push(value));

    send('damaged', '  Broken  ');
    const request = http.expectOne(url);
    expect(request.request.body).toEqual({ reason: 'damaged', note: 'Broken' });
    const answer = order({ can_request_return: false, return_request: asked });
    request.flush({ data: answer });
    expect(updated).toEqual([answer]);
  });

  it('needs a reason, and an explanation unless the customer changed their mind', () => {
    show(order());
    button('Request a return').click();
    fixture.detectChanges();

    // Only leaving the box shows nothing yet: a new error would move the button away from the mouse
    page().querySelector('select')!.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(page().querySelector('.field-error')).toBeNull();

    send('', '');
    expect(text()).toContain('Please choose a reason.');
    send('wrong_item', '   ');
    expect(text()).toContain('Please tell us what is wrong.');
    http.expectNone(url);

    send('changed_mind', '');
    http.expectOne(url).flush({ data: order() });
  });

  it('loads the order again when the server refuses it, but keeps the form on another problem', () => {
    show(order());
    button('Request a return').click();
    fixture.detectChanges();
    let reloads = 0;
    fixture.componentInstance.outdated.subscribe(() => reloads++);

    send('damaged', 'Broken');
    http.expectOne(url).flush(null, { status: 500, statusText: 'Server error' });
    fixture.detectChanges();
    expect(reloads).toBe(0);
    expect(page().querySelector('textarea')!.value).toBe('Broken');

    send('damaged', 'Broken');
    http.expectOne(url).flush({ message: 'Too late', errors: { order: ['Too late'] } }, { status: 422, statusText: 'Unprocessable' });
    expect(reloads).toBe(1);
  });

  it('shows what was asked and the answer, without the button', () => {
    show(order({ can_request_return: false, return_request: asked }));
    expect(text()).toContain('Return requested');
    expect(text()).toContain('It arrived damaged or does not work: Broken');

    fixture.componentRef.setInput('order', order({ return_request: { ...asked, status: 'refused', staff_message: '<b>Used</b>' } }));
    fixture.detectChanges();
    expect(text()).toContain('Message from the shop: <b>Used</b>'); // typed words stay plain text
    expect(page().querySelector('button')).toBeNull();
  });

  it('says when the time to ask is over', () => {
    show(order({ can_request_return: false }));
    expect(text()).toContain('The time to ask for a return ended on');
    expect(page().querySelector('button')).toBeNull();
  });
});
