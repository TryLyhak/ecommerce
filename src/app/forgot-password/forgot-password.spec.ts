import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { translocoTesting } from '../../testing/transloco-testing';
import { ForgotPassword } from './forgot-password';

describe('ForgotPassword page', () => {
  let http: HttpTestingController;

  const open = () => {
    const fixture = TestBed.createComponent(ForgotPassword);
    fixture.detectChanges();
    return fixture;
  };

  // Types an email and presses the button
  const send = (fixture: ReturnType<typeof open>, email: string) => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type=email]');
    input.value = email;
    input.dispatchEvent(new Event('input'));
    fixture.nativeElement.querySelector('button[type=submit]').click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ForgotPassword, translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('checks the email in the browser before asking the API', () => {
    const fixture = open();

    send(fixture, 'not-an-email');

    expect(fixture.nativeElement.querySelector('.field-error').textContent).toContain('valid email');
    http.expectNone(`${environment.apiUrl}/auth/forgot-password`);
  });

  it('sends the email and shows the server message (the same for every email)', () => {
    const fixture = open();

    send(fixture, 'dara@test.com');
    const request = http.expectOne(`${environment.apiUrl}/auth/forgot-password`);
    expect(request.request.body).toEqual({ email: 'dara@test.com' });

    request.flush({ message: 'If an account exists for this email, we have sent a link.' });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.sent-box').textContent).toContain('If an account exists');
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });

  it("shows the server's errors: under the field, or above the button", () => {
    const fixture = open();

    send(fixture, 'dara@test.com');
    http
      .expectOne(`${environment.apiUrl}/auth/forgot-password`)
      .flush({ errors: { email: ['The email field must be a valid email address.'] } }, { status: 422, statusText: 'Unprocessable' });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.field-error').textContent).toContain('must be a valid email');

    send(fixture, 'dara@test.com');
    http
      .expectOne(`${environment.apiUrl}/auth/forgot-password`)
      .flush({ message: 'Too Many Attempts.' }, { status: 429, statusText: 'Too Many' });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.form-error').textContent).toContain('Too many');
  });
});
