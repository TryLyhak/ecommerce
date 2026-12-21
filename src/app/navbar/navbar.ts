import { Component, computed, effect, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { NotificationBell } from '../notification-bell/notification-bell';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartStore } from '../services/cart-store.service';
import { AuthService } from '../services/auth.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { CompareStore } from '../services/compare-store.service';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, FormsModule, ThemeToggle, LanguageSwitcher, NotificationBell, TranslocoPipe, PluralKeyPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private cartStore = inject(CartStore);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  auth = inject(AuthService);
  cartCount = computed(() => this.cartStore.itemsCount());
  private wishlistStore = inject(WishlistStore);
  wishlistCount = computed(() => this.wishlistStore.count());
  compareCount = computed(() => this.compareStore.count());
  private compareStore = inject(CompareStore);

  // The shop bell is for customers. Staff have their bell in the admin top bar,
  // where the staff texts (admin translation scope) are loaded.
  showBell = computed(
    () => this.auth.isLoggedIn() && this.auth.profileLoaded() && !this.auth.isStaff(),
  );
  searchTerm = '';

  // Read out by screen readers when the cart count changes (an empty text says nothing)
  cartAnnouncement = signal<number | null>(null);
  private shownCount: number | null = null;
  private skipNextChange = true; // the first load of the cart is not news

  constructor() {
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

    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm = params.get('search') ?? '';
    });
  }

  search(term: string): void {
    this.searchTerm = term;
    this.router.navigate(['/product-page'], {
      queryParams: term.trim() ? { search: term.trim() } : {},
    });
  }
  // Sign out, then show the empty visitor cart and go back to the home page
  logout(): void {
    const finish = () => {
      this.cartStore.reset();
      this.router.navigateByUrl('/');
    };
    // The session is cleared even if the request fails, so we leave the page either way
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
}
