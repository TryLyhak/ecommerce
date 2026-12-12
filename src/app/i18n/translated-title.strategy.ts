import { DestroyRef, Injectable, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { filter, merge } from 'rxjs';

// Sets the browser tab title from the route, in the chosen language.
//
// Each route has a translation KEY as its title, for example:
//   { path: 'cart', component: Cart, title: 'titles.cart' }          -> "Cart | Scott Shop"
//   { path: 'orders', ..., title: 'admin.titles.orders' }             -> "Orders | Scott Shop Admin"
// Keys that start with "admin." use the admin texts, the others the shop texts.
//
// A page can show its own data instead, e.g. the product name or the order number
// (see useDataTitle below): "Wireless Earbuds | Scott Shop".
@Injectable({ providedIn: 'root' })
export class TranslatedTitleStrategy extends TitleStrategy {
  private title = inject(Title);
  private transloco = inject(TranslocoService);

  // The title key of the page on screen (undefined = the page has no title)
  private currentKey: string | undefined;

  // The page's own name, e.g. the product name. It gets the language, so a language
  // switch shows the name in the new language. null = use the route's title key.
  private pageName: ((lang: string) => string) | null = null;

  constructor() {
    super();
    // Show the title again when the language changes, and when a text file arrives
    // (after a switch the Khmer file may still be loading for a moment)
    merge(
      this.transloco.langChanges$,
      this.transloco.events$.pipe(filter((event) => event.type === 'translationLoadSuccess')),
    ).subscribe(() => this.showTitle());
  }

  // Called by the router after every navigation
  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.currentKey = this.buildTitle(snapshot);
    this.showTitle();
  }

  // For a page whose title comes from its data. Call it in the page's constructor:
  //   inject(TranslatedTitleStrategy).useDataTitle(() => {
  //     const product = this.product();
  //     return product ? (lang) => localizedField(product, 'name', lang) : null;
  //   });
  // Until the data has arrived (null) the route's title is shown. When the page
  // closes, its name is forgotten.
  useDataTitle(name: () => ((lang: string) => string) | null): void {
    effect(() => {
      this.pageName = name();
      this.showTitle();
    });
    inject(DestroyRef).onDestroy(() => {
      this.pageName = null;
      this.showTitle();
    });
  }

  private showTitle(): void {
    const key = this.currentKey ?? 'titles.home';
    const pattern = key.startsWith('admin.') ? 'admin.titles.pattern' : 'titles.pattern';
    const page = this.pageName?.(this.transloco.getActiveLang()) || this.transloco.translate(key);

    this.title.setTitle(this.transloco.translate(pattern, { page }));
  }
}
