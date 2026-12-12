import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { loginUrlTree } from '../utils/safe-return-url';

// Protects a page: signed-out visitors are sent to the login page,
// which brings them back here after signing in (?returnUrl=...)
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn() ? true : loginUrlTree(router, state.url);
};
