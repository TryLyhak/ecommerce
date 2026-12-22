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
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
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

  // Which panels are open
  readonly megaOpen = signal(false); // the "Categories" menu (computers)
  readonly menuOpen = signal(false); // the menu drawer (phones)
  readonly cartOpen = signal(false); // the mini cart drawer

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
        this.searchTerm = this.router.parseUrl(this.router.url).queryParamMap.get('search') ?? '';
        this.megaOpen.set(false);
        this.menuOpen.set(false);
        this.cartOpen.set(false);
      });

    this.loadMenuData();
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

  search(term: string): void {
    this.searchTerm = term;
    this.router.navigate(['/product-page'], {
      queryParams: term.trim() ? { search: term.trim() } : {},
    });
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
    if (this.megaOpen() && !this.megaBox()?.nativeElement.contains(event.target as Node)) {
      this.megaOpen.set(false);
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
      this.router.navigateByUrl('/');
    };
    // The session is cleared even if the request fails, so we leave the page either way
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
}
