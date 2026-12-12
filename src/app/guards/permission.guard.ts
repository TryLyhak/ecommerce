import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { loginUrlTree } from '../utils/safe-return-url';

// Protects a page for staff.
// permissionGuard() lets in any staff member; permissionGuard('orders.view') needs that permission.
export const permissionGuard = (permission?: string): CanActivateFn => {
  return (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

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
      catchError(() => of(loginUrlTree(router, state.url))),
    );
  };
};
