import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';

// Protects a page for staff.
// permissionGuard() lets in any staff member; permissionGuard('orders.view') needs that permission.
export const permissionGuard = (permission?: string): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isLoggedIn()) {
      return router.createUrlTree(['/login']);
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
      catchError(() => of(router.createUrlTree(['/login']))),
    );
  };
};
