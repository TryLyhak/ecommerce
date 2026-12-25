import { DOCUMENT, InjectionToken, inject } from '@angular/core';

// The admin area uses the shop's tokens; styles.css only gives <html class="admin-area"> a soft
// grey page in light mode (and keeps some shop-only rules out of the admin). index.html sets the class
// on the first load; App calls markAdminArea() after every navigation.

/** True for /admin and every address inside it (App.shell() uses it to pick the admin frame) */
export function isAdminUrl(url: string): boolean {
  return url.startsWith('/admin');
}

/** Adds or removes the "admin-area" class on <html> for this address */
export function markAdminArea(root: HTMLElement, url: string): void {
  root.classList.toggle('admin-area', isAdminUrl(url));
}

/**
 * The address the browser opened (on a reload: the page being reloaded). Before the first
 * navigation has finished, the router still says "/", so the app shell reads this instead.
 * Tests give their own value.
 */
export const BOOT_PATH = new InjectionToken<string>('BOOT_PATH', {
  providedIn: 'root',
  factory: () => inject(DOCUMENT).location.pathname,
});
