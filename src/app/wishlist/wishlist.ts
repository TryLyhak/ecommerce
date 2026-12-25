import { Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';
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
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';
@Component({
  selector: 'app-wishlist',
  imports: [PluralKeyPipe, CurrencyPipe, RouterLink, TranslocoPipe, LocalizedPipe, PageHeader, Breadcrumbs, EmptyState, LoadError],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  private cart = inject(CartStore);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private injector = inject(Injector);
  wishlist = inject(WishlistStore);

  loading = signal(true);
  errorMessage = signal('');
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)
  busyId = signal<number | null>(null); // the product being moved or removed

  constructor() {
    // A flash sale ends while the page is open: ask the server for the normal prices
    reloadWhenFlashSaleEnds(
      () => this.wishlist.products().map((product) => product.flash_sale?.ends_at),
      () => this.wishlist.loadProducts().subscribe({ error: () => {} }),
    );
  }

  ngOnInit(): void {
    this.load();
  }

  // "Try again" after the list could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.wishlist
      .loadProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        // After a "Try again" that worked, the button is gone: focus the page title
        next: () => {
          if (this.retried()) {
            this.retried.set(false);
            focusMainHeading();
          }
        },
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  // Remove one product from the wishlist
  remove(product: Product): void {
    if (this.busyId() !== null) {
      return;
    }

    const place = this.placeOf(product);
    this.busyId.set(product.id);
    this.wishlist.remove(product.id).subscribe({
      next: () => {
        this.busyId.set(null);
        showToast('success', translate('product.removedFromWishlist'));
        this.focusAfterRemoval(place);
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

    const place = this.placeOf(product);
    this.busyId.set(product.id);
    this.cart.add(product).subscribe({
      next: () => {
        this.wishlist.remove(product.id).subscribe({
          next: () => {
            this.busyId.set(null);
            showToast('success', translate('wishlist.moved'));
            this.focusAfterRemoval(place);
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

  // Where the product is in the list (0 = first)
  private placeOf(product: Product): number {
    return this.wishlist.products().findIndex((item) => item.id === product.id);
  }

  // Keyboard users: the button they pressed has gone, so the focus would fall back to the top of
  // the page. After the list has redrawn, move it to the "Remove" button of the product that took
  // the same place (or of the new last one), or to the page heading when the list is now empty.
  private focusAfterRemoval(place: number): void {
    afterNextRender(
      () => {
        const removeButtons = this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.remove-button');
        if (removeButtons.length > 0) {
          removeButtons[Math.min(Math.max(place, 0), removeButtons.length - 1)].focus();
          return;
        }
        const heading = this.host.nativeElement.querySelector<HTMLElement>('h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1'); // a heading can take the focus only with tabindex
          heading.focus();
        }
      },
      { injector: this.injector },
    );
  }
}
