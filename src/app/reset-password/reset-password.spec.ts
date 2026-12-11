import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { translocoTesting } from '../../testing/transloco-testing';
import { ResetPassword } from './reset-password';

@Component({ template: 'login page' })
class FakeLogin {}

describe('ResetPassword page', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;

  // Opens the page the way the emailed link does
  const openLink = async (query: string) => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/reset-password${query}`, ResetPassword);
    return harness.routeNativeElement as HTMLElement;
  };

  const type = (page: HTMLElement, name: string, value: string) => {
    const input = page.querySelector<HTMLInputElement>(`input[formcontrolname=${name}]`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  const fillAndSubmit = (page: HTMLElement, password: string, confirmation = password) => {
    type(page, 'password', password);
    type(page, 'password_confirmation', confirmation);
    page.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    harness.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([
          { path: 'reset-password', component: ResetPassword },
          { path: 'login', component: FakeLogin },
          { path: 'forgot-password', component: FakeLogin },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends the token and email from the link with the new password, then opens the login page', async () => {
    const page = await openLink('?token=abc123&email=dara%40test.com');
    expect(page.querySelector('.reset-email')?.textContent).toBe('dara@test.com');

    fillAndSubmit(page, 'NewPass123');
    const request = http.expectOne(`${environment.apiUrl}/auth/reset-password`);
    expect(request.request.body).toEqual({
      token: 'abc123',
      email: 'dara@test.com',
      password: 'NewPass123',
      password_confirmation: 'NewPass123',
    });

    request.flush({ message: 'Your password has been changed.' });
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('checks the password rule and the confirmation in the browser first', async () => {
    const page = await openLink('?token=abc123&email=dara%40test.com');

    fillAndSubmit(page, 'onlyletters', 'different1');

    const errors = Array.from(page.querySelectorAll('.field-error')).map((el) => el.textContent ?? '');
    expect(errors.some((text) => text.includes('at least 8 characters'))).toBeTrue();
    expect(errors.some((text) => text.includes('do not match'))).toBeTrue();
    http.expectNone(`${environment.apiUrl}/auth/reset-password`);
  });

  it('offers a new link when the API says the link expired or was used', async () => {
    const page = await openLink('?token=old&email=dara%40test.com');

    fillAndSubmit(page, 'NewPass123');
    http
      .expectOne(`${environment.apiUrl}/auth/reset-password`)
      .flush({ errors: { token: ['This reset link is not valid or has expired.'] } }, { status: 422, statusText: 'Unprocessable' });
    harness.detectChanges();

    expect(page.querySelector('.form-error')?.textContent).toContain('has expired');
    expect(page.querySelector('a.new-link-button')?.getAttribute('href')).toBe('/forgot-password');
    expect(page.querySelector('button[type=submit]')).toBeNull();
  });

  it('explains an incomplete link instead of showing the form', async () => {
    const page = await openLink('?email=dara%40test.com'); // no token

    expect(page.querySelector('form')).toBeNull();
    expect(page.querySelector('.form-error')?.textContent).toContain('incomplete');
  });
});
