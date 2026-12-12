import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { safeReturnUrl } from '../utils/safe-return-url';

// For the login, register and forgot-password pages: someone who is already
// signed in has no reason to see them, so they go to their returnUrl or the home page.
// (The reset-password page is NOT guarded: its emailed link must always work.)
export const guestGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return true;
  }

  return router.parseUrl(safeReturnUrl(route.queryParamMap.get('returnUrl')) ?? '/');
};
