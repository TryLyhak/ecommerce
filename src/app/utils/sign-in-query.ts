import { Signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Params, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { returnUrlQuery } from './safe-return-url';

// For "Login" / "Register" links: ?returnUrl=<the page on screen>, so the login page
// (and PostSignIn after it) brings the visitor back here. Follows the page as it changes.
// Use it in a component field: readonly signInQuery = injectSignInQuery();
// and in the template: <a routerLink="/login" [queryParams]="signInQuery()">
export function injectSignInQuery(): Signal<Params> {
  const router = inject(Router);
  const url = toSignal(
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => router.url),
    ),
    { initialValue: router.url },
  );
  return computed(() => returnUrlQuery(url()));
}
