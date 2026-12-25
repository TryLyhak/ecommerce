import { ActivatedRoute, NavigationCancel, NavigationError, NavigationSkipped, ParamMap, Router, Scroll } from '@angular/router';
import { first } from 'rxjs';

// Admin lists keep their filters and page in the address (?status=active&page=2), so Back,
// a reload and a shared link show the same list (the same idea as the orders list).
// Each list reads the address in ngOnInit (queryParamMap) and loads; each filter change
// only writes the address, which then loads the list.

// ?page=3 -> 3. Anything else (missing, 0, -4, "abc") -> 1.
export function pageFromUrl(params: ParamMap): number {
  const page = Number(params.get('page'));
  return Number.isInteger(page) && page > 1 ? page : 1;
}

// A value from the address. With a list of allowed values (or a pattern), anything else is ''
// (someone may edit the address by hand).
export function valueFromUrl(params: ParamMap, name: string, allowed?: readonly string[] | RegExp): string {
  const value = params.get(name)?.trim() ?? '';
  if (!allowed || !value) {
    return value;
  }
  return (Array.isArray(allowed) ? allowed.includes(value) : (allowed as RegExp).test(value)) ? value : '';
}

// Writes the list's filters and page to the address. Empty values (and page 1) are left out.
// reload: used when the address stays the same (e.g. Search pressed again after an error),
// because the router does nothing for the same address.
// replaceUrl: true while typing a search, so Back does not step through every pause.
export function writeListUrl(
  router: Router,
  route: ActivatedRoute,
  filters: Record<string, string>,
  page: number,
  reload: () => void,
  replaceUrl = false,
): void {
  const queryParams: Record<string, string | number> = {};
  for (const [name, value] of Object.entries(filters)) {
    if (value) {
      queryParams[name] = value;
    }
  }
  if (page > 1) {
    queryParams['page'] = page;
  }
  const target = router.createUrlTree([], { relativeTo: route, queryParams });
  if (router.serializeUrl(target) === router.url) {
    reload();
    return;
  }
  keepScrollPlace(router);
  router.navigateByUrl(target, { replaceUrl });
}

// The app scrolls to the top after each page change (app.routes.ts). A filter or page change
// stays on the same list, so call this just before router.navigate: it puts the scroll back
// where it was once the router has scrolled.
export function keepScrollPlace(router: Router): void {
  const top = window.scrollY;
  router.events
    .pipe(
      // Stop at the end of this navigation (also when the address was the same and it was skipped)
      first(
        (event) =>
          event instanceof Scroll ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError ||
          event instanceof NavigationSkipped,
      ),
    )
    .subscribe((event) => {
      if (event instanceof Scroll) {
        // One tick later: the router's own scroll to the top runs right after this event
        setTimeout(() => window.scrollTo({ top, behavior: 'instant' }));
      }
    });
}
