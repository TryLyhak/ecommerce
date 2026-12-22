import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { showToast } from '../utils/toast';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { apiErrorMessage } from '../utils/api-error';
import { reloadWhenFlashSaleEnds } from '../utils/flash-sale-end';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
@Component({
  selector: 'app-wishlist',
  imports: [PluralKeyPipe, CurrencyPipe, RouterLink, TranslocoPipe, LocalizedPipe, PageHeader, Breadcrumbs, EmptyState],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  private cart = inject(CartStore);
  wishlist = inject(WishlistStore);

  loading = signal(true);
  errorMessage = signal('');
  busyId = signal<number | null>(null); // the product being moved or removed

  constructor() {
    // A flash sale ends while the page is open: ask the server for the normal prices
    reloadWhenFlashSaleEnds(
      () => this.wishlist.products().map((product) => product.flash_sale?.ends_at),
      () => this.wishlist.loadProducts().subscribe({ error: () => {} }),
    );
  }

  ngOnInit(): void {
    this.wishlist
      .loadProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // Remove one product from the wishlist
  remove(product: Product): void {
    if (this.busyId() !== null) {
      return;
    }

    this.busyId.set(product.id);
    this.wishlist.remove(product.id).subscribe({
      next: () => {
        this.busyId.set(null);
        showToast('success', translate('product.removedFromWishlist'));
      },
      error: (err) => {
        this.busyId.set(null);
        showToast('error', apiErrorMessage(err));
      },
    });
  }

  // Add to the cart, and only then take it off the wishlist
  moveToCart(product: Product): void {
    if (this.busyId() !== null) {
      return;
    }

    this.busyId.set(product.id);
    this.cart.add(product).subscribe({
      next: () => {
        this.wishlist.remove(product.id).subscribe({
          next: () => {
            this.busyId.set(null);
            showToast('success', translate('wishlist.moved'));
          },
          error: () => {
            // It is in the cart, but still on the wishlist: tell the customer
            this.busyId.set(null);
            showToast('error', translate('wishlist.movedNotRemoved'));
          },
        });
      },
      error: (err) => {
        this.busyId.set(null);
        showToast('error', this.cart.errorMessage(err));
      },
    });
  }
}
