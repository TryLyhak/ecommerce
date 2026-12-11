import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { toKHRPipe } from '../custom-pipe/to-khr-pipe';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { AuthService } from '../services/auth.service';
import { Product } from '../models/product.model';
import { showToast } from '../utils/toast';
import { apiErrorMessage } from '../utils/api-error';
import { StarRating } from '../star-rating/star-rating';
import { Countdown } from '../countdown/countdown';


import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe } from '../pipes/localized.pipe';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, toKHRPipe, RouterLink, StarRating, Countdown, TranslocoPipe, LocalizedPipe],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCard {
  // The parent page must pass a product from the Laravel API
  readonly product = input.required<Product>();

  private cart = inject(CartStore);
  private wishlist = inject(WishlistStore);
  private auth = inject(AuthService);
  private router = inject(Router);

  // True while a wishlist request is running (stops double clicks)
  saving = signal(false);

  // Is this product in the customer's wishlist?
  isSaved = computed(() => this.wishlist.has(this.product().id));

  // Products with options (size, colour...): the cheapest ACTIVE variant, shown as "From $15".
  // null for a normal product. The prices come from the server; we only pick the lowest.
  fromPrice = computed(() => {
    const { has_variants, variants } = this.product();
    const prices = (variants ?? [])
      .filter((variant) => variant.is_active !== false)
      .map((variant) => variant.current_price);
    return has_variants && prices.length > 0 ? Math.min(...prices) : null;
  });

  // "-20%": how much cheaper than the normal price (0 when not on sale)
  discountPercent = computed(() => {
    const { price, current_price, on_sale } = this.product();
    return on_sale && price > 0 ? Math.round(((price - current_price) / price) * 100) : 0;
  });

  addToCart(): void {
    this.cart.add(this.product()).subscribe({
      next: () => showToast('success', translate('product.added')),
      error: (err) => showToast('error', this.cart.errorMessage(err)),
    });
  }

  // The heart button: save the product, or remove it if it is already saved
  toggleWishlist(): void {
    // Visitors need an account, because the wishlist is stored in the database
    if (!this.auth.isLoggedIn()) {
      showToast('error', translate('product.signInToSave'));
      this.router.navigateByUrl('/login');
      return;
    }

    if (this.saving()) {
      return;
    }

    this.saving.set(true);
    const productId = this.product().id;
    const request = this.isSaved()
      ? this.wishlist.remove(productId)
      : this.wishlist.add(productId);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        showToast(
          'success',
          translate(this.isSaved() ? 'product.savedToWishlist' : 'product.removedFromWishlist'),
        );
      },
      error: (err) => {
        this.saving.set(false);
        showToast('error', apiErrorMessage(err));
      },
    });
  }
}
