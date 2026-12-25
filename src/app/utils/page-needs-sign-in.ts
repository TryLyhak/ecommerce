import { ActivatedRouteSnapshot } from '@angular/router';
import { guestGuard } from '../guards/guest.guard';

// Does the page on screen need a signed-in user?
// Yes when any part of its route has a guard (authGuard, permissionGuard...) other than
// guestGuard (login, register and forgot-password are for signed-out visitors).
// Examples: /account, /checkout, /orders, /wishlist and the whole admin area need a sign-in;
// the home page, the product pages and the cart do not.
export function pageNeedsSignIn(root: ActivatedRouteSnapshot): boolean {
  let route: ActivatedRouteSnapshot | null = root;
  while (route) {
    const guards = route.routeConfig?.canActivate ?? [];
    if (guards.some((guard) => guard !== guestGuard)) {
      return true;
    }
    route = route.firstChild;
  }
  return false;
}
