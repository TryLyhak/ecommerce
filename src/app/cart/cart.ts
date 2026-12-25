import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Observable, finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe, localizedField } from '../pipes/localized.pipe';
import { LanguageService } from '../services/language.service';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { CartLine } from '../models/cart.model';
import { showToast } from '../utils/toast';
import { reloadWhenFlashSaleEnds } from '../utils/flash-sale-end';
import { loginUrlTree } from '../utils/safe-return-url';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [PluralKeyPipe, CurrencyPipe, NgTemplateOutlet, RouterLink, TranslocoPipe, LocalizedPipe, PageHeader, Breadcrumbs, EmptyState],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class cart {
  private language = inject(LanguageService);
  readonly store = inject(CartStore);
  readonly auth = inject(AuthService);
  private router = inject(Router);
  readonly loadingRows = [0, 1, 2];

  // True while a request is running, so buttons cannot be double-clicked
  busy = signal(false);

  constructor() {
    // A flash sale on a line ends while the page is open: show the normal price again
    reloadWhenFlashSaleEnds(
      () => this.store.lines().map((line) => line.flash_sale?.ends_at),
      () => this.store.refresh().subscribe(),
    );
  }

  ngOnInit(): void {
    // Always show fresh prices and stock from the server when the page opens
    this.store.refresh().subscribe();
  }

  readonly maxPerItem = CartStore.MAX_PER_ITEM;

  // "Try again" after the cart could not be loaded. If it works, the message (and its button)
  // goes away, so the keyboard focus moves to the page title instead of getting lost.
  retryLoad(): void {
    if (this.store.loading()) {
      return;
    }
    this.store.refresh().subscribe(() => {
      if (!this.store.loadError()) {
        const title = document.querySelector<HTMLElement>('main h1');
        title?.setAttribute('tabindex', '-1');
        title?.focus();
      }
    });
  }

  // The most the customer can have of this line (stock or the limit of 20)
  maxFor(line: CartLine): number {
    return Math.min(
      line.available_quantity ?? CartStore.MAX_PER_ITEM,
      CartStore.MAX_PER_ITEM,
    );
  }

  changeQuantity(line: CartLine, quantity: number): void {
    if (quantity < 1) {
      return;
    }
    this.run(this.store.setQuantity(line.id, quantity));
  }

  removeItem(line: CartLine): void {
    Swal.fire({
      titleText: translate('cart.removeTitle'),
      text: localizedField(line.product, 'name', this.language.lang()),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('cart.removeConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.store.remove(line.id), translate('cart.removed'));
      }
    });
  }

  clearCart(): void {
    Swal.fire({
      titleText: translate('cart.clearTitle'),
      text: translate('cart.clearText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('cart.clear'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.store.clear(), translate('cart.cleared'));
      }
    });
  }

  checkout(): void {
    if (this.store.lines().length === 0) {
      return;
    }

    if (this.store.hasIssues()) {
      Swal.fire({
        icon: 'warning',
        titleText: translate('cart.fixTitle'),
        text: translate('cart.fixText'),
        confirmButtonText: translate('common.ok'),
      });
      return;
    }

    // A visitor signs in first, then goes on to the checkout. Their cart is merged into the
    // account on sign-in.
    if (!this.auth.isLoggedIn()) {
      this.router.navigateByUrl(loginUrlTree(this.router, '/checkout'));
      return;
    }

    // Honest placeholder: no fake payment. Real checkout is built in the next phase.
    // Swal.fire({
    //   icon: 'info',
    //   title: 'Checkout is coming soon',
    //   text: 'Your cart is saved to your account. Ordering and payment will be available in the next update.',
    // });
    this.router.navigateByUrl('/checkout');
  }

  // Runs a cart request, blocks the buttons meanwhile and shows errors from the API
  private run(request: Observable<unknown>, successMessage?: string): void {
    this.busy.set(true);

    request.pipe(finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        if (successMessage) {
          showToast('success', successMessage);
        }
      },
      error: (err) => showToast('error', this.store.errorMessage(err)),
    });
  }
}
