import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { PageLoadError } from '../services/page-load-error.service';
import { loginUrlTree } from '../utils/safe-return-url';

// Protects a page for staff.
// permissionGuard() lets in any staff member; permissionGuard('orders.view') needs that permission.
export const permissionGuard = (permission?: string): CanActivateFn => {
  return (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const pageError = inject(PageLoadError);

    if (!auth.isLoggedIn()) {
      return loginUrlTree(router, state.url);
    }

    // Is this person allowed? Customers hold no permissions, so they are sent to the shop.
    const decide = () => {
      const allowed = permission
        ? auth.hasPermission(permission)
        : auth.isStaff();
      return allowed ? true : router.createUrlTree(['/']);
    };

    // After a page reload the permissions may not have arrived yet: ask the API first
    if (auth.profileLoaded()) {
      return decide();
    }

    return auth.loadCurrentUser().pipe(
      map(() => decide()),
      catchError((error: unknown) => {
        // The session has expired: sign in again
        if (error instanceof HttpErrorResponse && error.status === 401) {
          return of(loginUrlTree(router, state.url));
        }
        // The server is down or failed. The login page would only send a signed-in user
        // straight back here (an endless loop), so stay and offer "Try again" instead.
        pageError.show(state.url);
        return of(false);
      }),
    );
  };
};
