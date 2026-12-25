import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Injector, inject } from '@angular/core';
import {
  Event,
  NavigationCancel,
  NavigationCancellationCode,
  NavigationEnd,
  NavigationError,
  Router,
} from '@angular/router';
import { catchError, filter, take, throwError } from 'rxjs';
import { translate } from '@jsverse/transloco';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { pageNeedsSignIn } from '../utils/page-needs-sign-in';
import { isSignInPage, loginUrlTree } from '../utils/safe-return-url';
import { showToast } from '../utils/toast';

// Runs on every HTTP request the app makes
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  // Used only when a session expires (the cart store itself uses HttpClient, so it is fetched then)
  const injector = inject(Injector);

  // Only talk to our own API: never send the token to other websites
  if (!request.url.startsWith(environment.apiUrl)) {
    return next(request);
  }

  const token = auth.getToken();
  const authorizedRequest = token
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(authorizedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      // The API rejected our token (expired or deleted). A failed login also returns 401,
      // but then there is no token. endRejectedSession() is false for an older token
      // (another sign-in happened meanwhile): then nothing changes.
      if (error.status === 401 && token && auth.endRejectedSession(token)) {
        // Do not leave the account cart on screen with buttons that no longer work:
        // show the visitor (browser) cart instead
        injector.get(CartStore).reset();

        // Signing out anyway: the sign-out code decides where to go next
        if (!request.url.endsWith('/auth/logout')) {
          afterSessionExpired(injector.get(Router));
        }
      }
      return throwError(() => error);
    }),
  );
};

// The session has just expired. Where should the user be?
// - On a page that needs a sign-in (account, checkout, orders, admin...): the login page,
//   which brings them back to this page afterwards.
// - On a public page (home, products, cart...): stay, and say so in a short message.
// - On a sign-in page (e.g. the emailed reset-password link): stay, say nothing.
function afterSessionExpired(router: Router): void {
  const decide = () => {
    if (isSignInPage(router.url)) {
      return;
    }
    if (pageNeedsSignIn(router.routerState.snapshot.root)) {
      router.navigateByUrl(loginUrlTree(router, router.url));
    } else {
      showToast('info', translate('auth.sessionExpired'));
    }
  };

  // A page is opening right now: decide once it is open. (Its own guard sees that the user
  // is signed out, so a page that needs a sign-in already sends them to the login page.)
  if (router.getCurrentNavigation()) {
    router.events.pipe(filter(isNavigationFinished), take(1)).subscribe(decide);
  } else {
    decide();
  }
}

// A page change has finished (a redirect is not the end: the new page is still opening)
function isNavigationFinished(event: Event): boolean {
  return (
    event instanceof NavigationEnd ||
    event instanceof NavigationError ||
    (event instanceof NavigationCancel && event.code !== NavigationCancellationCode.Redirect)
  );
}
