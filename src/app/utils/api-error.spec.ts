import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { startTranslations } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { apiErrorMessage, apiErrorMessages } from './api-error';

describe('apiErrorMessages', () => {
  const GENERIC = 'Something went wrong. Please try again.';
  const answer = (status: number, body: unknown) => new HttpErrorResponse({ status, error: body });

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations();
  });

  // Review finding SEC-2: with APP_DEBUG on, Laravel puts SQL and file paths in a 500 message
  it('never shows the server text of a 5xx error, only the general message', () => {
    const leak = { message: 'SQLSTATE[42S22]: Column not found: 1054 Unknown column (SQL: select * from `users`)' };
    expect(apiErrorMessages(answer(500, leak))).toEqual([GENERIC]);
    expect(apiErrorMessages(answer(503, { message: 'Service Unavailable' }))).toEqual([GENERIC]);
    expect(apiErrorMessages(answer(502, '<html>Bad Gateway</html>'))).toEqual([GENERIC]);
    // Even a 5xx answer that looks like a validation error
    expect(apiErrorMessages(answer(500, { errors: { db: ['Duplicate entry for key users_email_unique'] } }))).toEqual([GENERIC]);
  });

  it('keeps the validation messages of a 422', () => {
    const body = { message: 'The given data was invalid.', errors: { cart: ['Only 3 of Pixel Lite in stock.'], phone: ['Too long.'] } };
    expect(apiErrorMessages(answer(422, body))).toEqual(['Only 3 of Pixel Lite in stock.', 'Too long.']);
    expect(apiErrorMessage(answer(422, body))).toBe('Only 3 of Pixel Lite in stock. Too long.');
  });

  it('keeps the message of other 4xx answers', () => {
    expect(apiErrorMessages(answer(409, { message: 'This order was already paid.' }))).toEqual(['This order was already paid.']);
    expect(apiErrorMessages(answer(403, { message: 'You may not do this.' }))).toEqual(['You may not do this.']);
    expect(apiErrorMessages(answer(400, {}))).toEqual([GENERIC]);
  });

  it('keeps the 429 handling: our text for Laravel\'s English default, the API\'s own text otherwise', () => {
    expect(apiErrorMessages(answer(429, { message: 'Too Many Attempts.' }))).toEqual([
      'Too many attempts. Please wait a minute and try again.',
    ]);
    expect(apiErrorMessages(answer(429, { message: 'Please wait 15 minutes.' }))).toEqual(['Please wait 15 minutes.']);
  });

  it('keeps the network and not-found texts', () => {
    expect(apiErrorMessages(answer(0, null))).toEqual(['Cannot reach the server. Please try again later.']);
    expect(apiErrorMessages(answer(404, { message: 'No query results for model [App\\Models\\Product] 99' }))).toEqual([
      'We could not find that. It may have been removed.',
    ]);
  });
});
