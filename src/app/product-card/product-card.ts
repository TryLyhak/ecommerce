import { Component, computed, inject, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { toKHRPipe } from '../custom-pipe/to-khr-pipe';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { CompareStore } from '../services/compare-store.service';
import { toggleCompare } from '../utils/compare-toggle';
import { AuthService } from '../services/auth.service';
import { Product } from '../models/product.model';
import { showToast } from '../utils/toast';
import { loginUrlTree } from '../utils/safe-return-url';
import { apiErrorMessage } from '../utils/api-error';
import { StarRating } from '../star-rating/star-rating';
import { Countdown } from '../countdown/countdown';
import { LineArt } from '../ui/line-art/line-art';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { finalize } from 'rxjs';
// A product in a grid (home, product list, related products). The server decides the price, the
// sale and the stock; the card only shows them.
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, toKHRPipe, RouterLink, StarRating, Countdown, LineArt, TranslocoPipe, LocalizedPipe],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCard {
  // The parent page must pass a product from the Laravel API
  readonly product = input.required<Product>();
  // Its flash sale countdown reached zero (gives the end time): the page loads the new prices
  readonly saleEnded = output<string>();

  private cart = inject(CartStore);
  private wishlist = inject(WishlistStore);
  private compare = inject(CompareStore);
  private auth = inject(AuthService);
  private router = inject(Router);

  // True while a wishlist request is running (stops double clicks)
  saving = signal(false);
  // True while Add to cart is running (a double-click adds once)
  adding = signal(false);

  // Is this product in the customer's wishlist?
  isSaved = computed(() => this.wishlist.has(this.product().id));

  // Is this product in the compare list? (guests too: their list is kept in the browser)
  inCompare = computed(() => this.compare.ids().includes(this.product().id));
  comparing = signal(false);

  // Products with options (size, colour...): shown as "From $15". The server already sends the
  // price of the cheapest active option in current_price (with its normal price and sale state),
  // so the card, its sale price and the product page always agree. null for a normal product.
  fromPrice = computed(() => {
    const { has_variants, current_price } = this.product();
    return has_variants ? current_price : null;
  });

  // "-20%": how much cheaper than the normal price (0 when not on sale)
  discountPercent = computed(() => {
    const { price, current_price, on_sale } = this.product();
    return on_sale && price > 0 ? Math.round(((price - current_price) / price) * 100) : 0;
  });

  addToCart(): void {
    if (this.adding()) {
      return;
    }
    this.adding.set(true);
    this.cart.add(this.product()).pipe(finalize(() => this.adding.set(false))).subscribe({
      next: () => showToast('success', translate('product.added')),
      error: (err) => showToast('error', this.cart.errorMessage(err)),
    });
  }

  // The compare button: add the product to the compare list, or take it out
  toggleCompare(): void {
    this.comparing.set(true);
    toggleCompare(this.compare, this.product().id, () => this.comparing.set(false));
  }

  // The heart button: save the product, or remove it if it is already saved
  toggleWishlist(): void {
    // Visitors need an account, because the wishlist is stored in the database
    // The heart is remembered and saved right after signing in, then they come back here
    if (!this.auth.isLoggedIn()) {
      this.wishlist.rememberForAfterSignIn(this.product().id);
      showToast('info', translate('product.signInToSave'));
      this.router.navigateByUrl(loginUrlTree(this.router, this.router.url));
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
