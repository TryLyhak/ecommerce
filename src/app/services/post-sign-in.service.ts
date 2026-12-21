import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { translate } from '@jsverse/transloco';
import Swal from 'sweetalert2';
import { forkJoin } from 'rxjs';
import { RecentlyViewedStore } from './recently-viewed-store.service';
import { WishlistStore } from './wishlist-store.service';
import { safeReturnUrl } from '../utils/safe-return-url';
import { showToast } from '../utils/toast';

// The last step of login and register: finish what the visitor started, then go back.
@Injectable({ providedIn: 'root' })
export class PostSignIn {
  private router = inject(Router);
  private wishlist = inject(WishlistStore);
  private recentlyViewed = inject(RecentlyViewedStore);

  // returnUrl comes from the address (?returnUrl=...), so it is checked before use
  finish(returnUrl: string | null): void {
    forkJoin([this.wishlist.savePendingAfterSignIn(), this.recentlyViewed.mergeAfterSignIn()]).subscribe(([saved]) => {
      // Do not cover a cart-merge message the customer still has to read
      if (saved && !Swal.isVisible()) {
        showToast('success', translate('product.savedToWishlist'));
      }
      this.router.navigateByUrl(safeReturnUrl(returnUrl) ?? '/');
    });
  }
}
