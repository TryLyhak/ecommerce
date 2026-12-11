import { HttpErrorResponse } from '@angular/common/http';
import { translate } from '@jsverse/transloco';

// All the messages in an error, ready to show to the customer
export function apiErrorMessages(error: unknown): string[] {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return [translate('common.errors.network')];
    }
    if (error.status === 404) {
      return [translate('common.errors.notFound')];
    }
    // A rate limit (e.g. too many chat messages in a minute): Laravel's own text is English only
    if (error.status === 429) {
      return [translate('common.errors.tooMany')];
    }
    // Laravel validation errors: { errors: { cart: ["Only 3 of Pixel Lite in stock."] } }
    const errors = error.error?.errors;
    if (errors && typeof errors === 'object') {
      const all = (Object.values(errors) as string[][]).flat();
      if (all.length > 0) {
        return all;
      }
    }
    if (error.error?.message) {
      return [error.error.message];
    }
    return [translate('common.errors.generic')];
  }
  if (error instanceof Error) {
    return [error.message];
  }
  return [translate('common.errors.generic')];
}

// All the messages joined into one text
export function apiErrorMessage(error: unknown): string {
  return apiErrorMessages(error).join(' ');
}
