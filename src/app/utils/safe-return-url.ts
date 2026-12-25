import { Params, Router, UrlTree } from '@angular/router';

// Pages a user should never be sent back to after signing in (it would loop)
const AUTH_PAGES = ['/login', '/register', '/forgot-password', '/reset-password'];

// The longest address we accept, so nobody can stuff a huge text into the link
const MAX_LENGTH = 2000;

// SECURITY: the ?returnUrl= value comes from the address bar, so anyone can write it.
// We accept only a path INSIDE this shop: it starts with exactly one "/".
// Rejected (returns null): "//evil.com" and "/\evil.com" (browsers read them as another site),
// "http:..." or "javascript:..." (no leading "/"), any backslash, tabs or new lines
// (browsers silently remove them), "/%2F..." or "/%5C..." (an encoded second slash),
// over-long values, and the sign-in pages themselves.
export function safeReturnUrl(value: string | null | undefined): string | null {
  if (typeof value !== 'string' || value.length === 0 || value.length > MAX_LENGTH) {
    return null;
  }

  if (!value.startsWith('/') || value.startsWith('//')) {
    return null;
  }

  // A backslash or a control character anywhere
  if (/[\\\u0000-\u001f\u007f]/.test(value)) {
    return null;
  }

  // An encoded "/" or "\" right after the first slash
  if (/^\/%(2f|5c)/i.test(value)) {
    return null;
  }

  const path = value.split(/[?#]/)[0];
  if (AUTH_PAGES.includes(path)) {
    return null;
  }

  return value;
}

// True for /login, /register, /forgot-password and /reset-password (with or without ?query)
export function isSignInPage(url: string): boolean {
  return AUTH_PAGES.includes(url.split(/[?#]/)[0]);
}

// The ?returnUrl= part for a sign-in link: { returnUrl: '/checkout' }, or {} for the home page
// or an address we do not accept
export function returnUrlQuery(returnUrl: string): Params {
  const safe = safeReturnUrl(returnUrl);
  return safe && safe !== '/' ? { returnUrl: safe } : {};
}

// The login page, remembering where to come back to (e.g. /login?returnUrl=%2Fcheckout)
export function loginUrlTree(router: Router, returnUrl: string): UrlTree {
  return router.createUrlTree(['/login'], { queryParams: returnUrlQuery(returnUrl) });
}
