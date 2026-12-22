import { Component, inject, model } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { CartStore } from '../services/cart-store.service';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { Drawer } from '../ui/drawer/drawer';
import { EmptyState } from '../ui/empty-state/empty-state';

// The mini cart: a drawer from the right with the cart lines, the subtotal,
// "View cart" and "Checkout". It only shows the cart: changes are made on the cart page.
// The prices and the subtotal come from the cart store (the server decides them).
@Component({
  selector: 'app-mini-cart',
  imports: [CurrencyPipe, RouterLink, TranslocoPipe, LocalizedPipe, Drawer, EmptyState],
  templateUrl: './mini-cart.html',
  styleUrl: './mini-cart.css',
})
export class MiniCart {
  readonly open = model(false);
  protected readonly store = inject(CartStore);

  // A link inside closes the drawer, even when it points to the page we are on
  closeOnLink(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('a')) {
      this.open.set(false);
    }
  }
}
