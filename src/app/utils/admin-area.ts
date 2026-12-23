// The admin area uses the shop's tokens; styles.css only gives <html class="admin-area"> a soft
// grey page in light mode (and keeps some shop-only rules out of the admin). index.html sets the class
// on the first load; App calls markAdminArea() after every navigation.

/** True for /admin and every address inside it (the same rule as App.isAdminArea) */
export function isAdminUrl(url: string): boolean {
  return url.startsWith('/admin');
}

/** Adds or removes the "admin-area" class on <html> for this address */
export function markAdminArea(root: HTMLElement, url: string): void {
  root.classList.toggle('admin-area', isAdminUrl(url));
}
