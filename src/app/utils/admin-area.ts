// The admin area keeps its own colours and fonts while the shop gets the new design.
// styles.css gives <html class="admin-area"> the admin values. index.html sets the class
// on the first load; App calls markAdminArea() after every navigation.

/** True for /admin and every address inside it (the same rule as App.isAdminArea) */
export function isAdminUrl(url: string): boolean {
  return url.startsWith('/admin');
}

/** Adds or removes the "admin-area" class on <html> for this address */
export function markAdminArea(root: HTMLElement, url: string): void {
  root.classList.toggle('admin-area', isAdminUrl(url));
}
