import { Component, DestroyRef, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { NotificationBell } from '../notification-bell/notification-bell';
import { CartStore } from '../services/cart-store.service';
import { AuthService } from '../services/auth.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { CompareStore } from '../services/compare-store.service';
import { CatalogService } from '../services/catalog.service';
import { DeliveryService } from '../services/delivery.service';
import { ClockService } from '../services/clock.service';
import { Category } from '../models/product.model';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { Drawer } from '../ui/drawer/drawer';
import { MiniCart } from '../mini-cart/mini-cart';
import { SearchSuggestions } from './search-suggestions/search-suggestions';
import { focusMainHeading } from '../utils/focus-main-heading';
import { injectSignInQuery } from '../utils/sign-in-query';

// Suggestions start at the second letter: one letter fits almost every product
const MIN_SUGGEST_LETTERS = 2;

// The shop header: a thin top bar, the main row (name, search, account, wishlist, cart)
// and the category row with the "Categories" menu. On phones the links move into a menu drawer.
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterModule,
    CurrencyPipe,
    NgTemplateOutlet,
    ThemeToggle,
    LanguageSwitcher,
    NotificationBell,
    TranslocoPipe,
    PluralKeyPipe,
    LocalizedPipe,
    Drawer,
    MiniCart,
    SearchSuggestions,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onDocumentEscape()',
  },
})
export class Navbar {
  private cartStore = inject(CartStore);
  private router = inject(Router);
  private catalog = inject(CatalogService);
  private delivery = inject(DeliveryService);
  private clock = inject(ClockService);
  private wishlistStore = inject(WishlistStore);
  private compareStore = inject(CompareStore);
  auth = inject(AuthService);

  cartCount = computed(() => this.cartStore.itemsCount());
  wishlistCount = computed(() => this.wishlistStore.count());
  compareCount = computed(() => this.compareStore.count());

  // The shop bell is for customers. Staff have their bell in the admin top bar,
  // where the staff texts (admin translation scope) are loaded.
  showBell = computed(
    () => this.auth.isLoggedIn() && this.auth.profileLoaded() && !this.auth.isStaff(),
  );
  searchTerm = '';
  // The short wait after a letter (only one search for a quickly typed word)
  private typingTimer: ReturnType<typeof setTimeout> | undefined;

  // The word the suggestions under the search box are for ('' = closed)
  readonly suggestFor = signal('');
  private readonly searchForm = viewChild<ElementRef<HTMLFormElement>>('searchForm');

  // Which panels are open
  // Login / Register links remember this page (?returnUrl=...), so signing in comes back here
  readonly signInQuery = injectSignInQuery();
  readonly megaOpen = signal(false); // the "Categories" menu (computers)
  readonly menuOpen = signal(false); // the menu drawer (phones)
  readonly cartOpen = signal(false); // the mini cart drawer
  readonly accountOpen = signal(false); // the account menu (computers)

  // The real category tree from the API (active categories only, in the admin's order)
  readonly categories = signal<Category[]>([]);
  readonly topCategories = computed(() => this.categories().slice(0, 5));

  // "Hot" next to Top deals: only while a flash sale is really running.
  // clock.now() ticks every second, so "Hot" goes away by itself when the last sale ends.
  private readonly saleEndTimes = signal<number[]>([]);
  readonly saleRunning = computed(() => {
    const now = this.clock.now();
    return this.saleEndTimes().some((endsAt) => endsAt > now);
  });

  // "Free delivery over $X": X comes from the delivery zones. It is only shown when every zone
  // has the same free-delivery amount, so the sentence is true for every province.
  readonly freeDeliveryMin = signal<number | null>(null);

  private readonly megaBox = viewChild<ElementRef<HTMLElement>>('megaBox');
  private readonly megaToggle = viewChild<ElementRef<HTMLButtonElement>>('megaToggle');
  private readonly accountBox = viewChild<ElementRef<HTMLElement>>('accountBox');
  private readonly accountToggle = viewChild<ElementRef<HTMLButtonElement>>('accountToggle');

  // The mini cart's code could not be downloaded (offline, or the shop was just updated):
  // the cart button opens the full cart page, so it always does something
  private readonly miniCartFailed = viewChild<ElementRef<HTMLElement>>('miniCartFailed');
  private readonly openCartPage = effect(() => {
    if (this.miniCartFailed() && this.cartOpen()) {
      this.cartOpen.set(false);
      this.router.navigateByUrl('/cart');
    }
  });

  // Read out by screen readers when the cart count changes (an empty text says nothing)
  cartAnnouncement = signal<number | null>(null);
  private shownCount: number | null = null;
  private skipNextChange = true; // the first load of the cart is not news

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      const count = this.cartCount();
      if (this.cartStore.loading()) {
        this.skipNextChange = true; // a reload from the server, not something the customer did
        return;
      }
      if (this.shownCount !== null && count !== this.shownCount && !this.skipNextChange) {
        this.cartAnnouncement.set(count);
      }
      this.shownCount = count;
      this.skipNextChange = false;
    });

    // Keep the search box in step with ?search= in the address, and close every panel
    // after a page change (a link in a panel was used)
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(destroyRef),
      )
      .subscribe(() => {
        // (not while the visitor is still typing: their newest letters stay in the box)
        if (this.typingTimer === undefined) {
          this.searchTerm = this.router.parseUrl(this.router.url).queryParamMap.get('search') ?? '';
        }
        this.suggestFor.set('');
        this.megaOpen.set(false);
        this.menuOpen.set(false);
        this.cartOpen.set(false);
        this.accountOpen.set(false);
      });

    this.loadMenuData();
    destroyRef.onDestroy(() => clearTimeout(this.typingTimer));
  }

  // The header is a bonus on every page: if a request fails, it simply shows less
  private loadMenuData(): void {
    this.catalog.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.categories.set([]),
    });

    this.catalog.getActiveFlashSales().subscribe({
      next: (sales) => this.saleEndTimes.set(sales.map((sale) => new Date(sale.ends_at).getTime())),
      error: () => this.saleEndTimes.set([]),
    });

    this.delivery.getZones().subscribe({
      next: (zones) => {
        const amounts = zones.map((zone) => zone.free_delivery_min);
        const first = amounts[0];
        const sameEverywhere =
          amounts.length > 0 && first !== null && amounts.every((amount) => amount === first);
        this.freeDeliveryMin.set(sameEverywhere ? first : null);
      },
      error: () => this.freeDeliveryMin.set(null),
    });
  }

  // Typing: on the product list the results follow ~300 ms after the last letter, and the
  // address is replaced (Back does not step through letters). On other pages (checkout, the
  // account...) typing never leaves the page: it shows a few suggestions under the box, and
  // Enter or the search button goes to the list.
  onSearchInput(term: string): void {
    this.searchTerm = term;
    clearTimeout(this.typingTimer);
    this.typingTimer = setTimeout(() => {
      this.typingTimer = undefined;
      if (this.onProductList()) {
        this.goToSearch(term, true);
      } else {
        this.suggest(term);
      }
    }, 300);
  }

  // Open the suggestions (only while the search box is still in use)
  private suggest(term: string): void {
    const word = term.trim();
    const inUse = this.searchForm()?.nativeElement.contains(document.activeElement);
    this.suggestFor.set(inUse && word.length >= MIN_SUGGEST_LETTERS ? word : '');
  }

  // Keyboard: Arrow Down / Up move between the box and the suggestions, Escape closes them
  onSearchKeydown(event: KeyboardEvent, box: HTMLInputElement): void {
    if (!this.suggestFor()) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault(); // the browser would also empty the box
      event.stopPropagation();
      this.suggestFor.set('');
      box.focus();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    event.preventDefault();
    const links = this.searchForm()?.nativeElement.querySelectorAll<HTMLElement>('app-search-suggestions a') ?? [];
    const stops = [box, ...Array.from(links)];
    const next = stops.indexOf(document.activeElement as HTMLElement) + (event.key === 'ArrowDown' ? 1 : -1);
    stops[Math.min(Math.max(next, 0), stops.length - 1)].focus();
  }

  // Leaving the search with Tab closes the suggestions
  onSearchFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.searchForm()?.nativeElement.contains(next)) {
      this.suggestFor.set('');
    }
  }

  // Enter or the search button: show the results now
  search(term: string): void {
    clearTimeout(this.typingTimer);
    this.typingTimer = undefined;
    this.suggestFor.set('');
    this.goToSearch(term, false);
  }

  // The X button: empty the box (the list shows everything again; other pages stay)
  clearSearch(): void {
    clearTimeout(this.typingTimer);
    this.typingTimer = undefined;
    this.searchTerm = '';
    this.suggestFor.set('');
    if (this.onProductList()) {
      this.goToSearch('', false);
    }
  }

  private goToSearch(term: string, replaceUrl: boolean): void {
    this.searchTerm = term;
    this.router.navigate(['/product-page'], {
      queryParams: term.trim() ? { search: term.trim() } : {},
      replaceUrl,
    });
  }

  private onProductList(): boolean {
    return this.router.url.split(/[?#]/)[0] === '/product-page';
  }

  // ---- The "Categories" menu: a button that shows a panel (disclosure pattern) ----
  toggleMega(): void {
    this.megaOpen.update((open) => !open);
  }

  // Escape closes the menu and puts the focus back on its button
  closeMega(returnFocus: boolean): void {
    if (!this.megaOpen()) {
      return;
    }
    this.megaOpen.set(false);
    if (returnFocus) {
      this.megaToggle()?.nativeElement.focus();
    }
  }

  // Leaving the menu with Tab closes it
  onMegaFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.megaBox()?.nativeElement.contains(next)) {
      this.megaOpen.set(false);
    }
  }

  // A click anywhere outside the menu closes it
  onDocumentClick(event: MouseEvent): void {
    if (this.suggestFor() && !this.searchForm()?.nativeElement.contains(event.target as Node)) {
      this.suggestFor.set('');
    }
    if (this.megaOpen() && !this.megaBox()?.nativeElement.contains(event.target as Node)) {
      this.megaOpen.set(false);
    }
    // The account menu closes on any click except on its own button (that one toggles it),
    // so choosing an item closes it too
    if (this.accountOpen() && !this.accountToggle()?.nativeElement.contains(event.target as Node)) {
      this.accountOpen.set(false);
    }
  }

  // ---- The account menu (it used Bootstrap's dropdown script; now a few lines here) ----
  toggleAccount(): void {
    this.accountOpen.update((open) => !open);
  }

  // The links and the logout button inside the open menu
  private accountItems(): HTMLElement[] {
    const box = this.accountBox()?.nativeElement;
    return box ? Array.from(box.querySelectorAll<HTMLElement>('.dropdown-menu .dropdown-item')) : [];
  }

  // Keyboard, as before: Arrow Down / Up on the button open the menu on its first / last item;
  // inside the menu they move one item (no wrap-around); Escape closes it and returns to the button
  onAccountKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.accountOpen()) {
        event.preventDefault();
        event.stopPropagation(); // only the menu closes, not the chat panel too
        this.accountOpen.set(false);
        this.accountToggle()?.nativeElement.focus();
      }
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    event.preventDefault();

    this.accountOpen.set(true);
    // Wait one tick: a menu that was closed is hidden (display: none) until Angular shows it
    setTimeout(() => {
      const items = this.accountItems();
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (index === -1) {
        // From the button: Arrow Down goes to the first item, Arrow Up to the last (as Bootstrap did)
        (event.key === 'ArrowDown' ? items[0] : items.at(-1))?.focus();
        return;
      }
      const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
      items[Math.min(Math.max(next, 0), items.length - 1)]?.focus();
    });
  }

  // Escape pressed somewhere else on the page (e.g. Safari leaves the focus on the page after a click):
  // the open account menu still closes, as it did with Bootstrap
  onDocumentEscape(): void {
    if (this.accountOpen()) {
      this.accountOpen.set(false);
      this.accountToggle()?.nativeElement.focus();
    }
  }

  // Leaving the menu with Tab closes it
  onAccountFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.accountBox()?.nativeElement.contains(next)) {
      this.accountOpen.set(false);
    }
  }

  // A link inside the phone menu closes the drawer, even when it points to the page we are on
  closeMenuOnLink(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('a')) {
      this.menuOpen.set(false);
    }
  }

  // Sign out, then show the empty visitor cart and go back to the home page
  logout(): void {
    this.menuOpen.set(false);
    const finish = () => {
      this.cartStore.reset();
      // The Logout button is gone now: start the keyboard focus at the home page's heading
      this.router.navigateByUrl('/').then(() => focusMainHeading());
    };
    // The session is cleared even if the request fails, so we leave the page either way
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
}
