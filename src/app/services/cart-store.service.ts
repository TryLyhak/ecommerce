import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  Observable,
  catchError,
  defer,
  finalize,
  of,
  tap,
  throwError,
} from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { ClockService } from './clock.service';
import { Product, ProductVariant } from '../models/product.model';
import {
  Cart,
  CartLine,
  CartResponse,
  GuestCartLine,
  MergeResponse,
} from '../models/cart.model';
import { apiErrorMessage } from '../utils/api-error';
import { readStored, removeStored, writeStored } from '../utils/browser-storage';

import { translate } from '@jsverse/transloco';
@Injectable({
  providedIn: 'root',
})
export class CartStore {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private clock = inject(ClockService);
  private apiUrl = environment.apiUrl;
  private guestKey = 'scott_guest_cart';

  // Same limit as the API
  static readonly MAX_PER_ITEM = 20;

  // The cart state, kept in Signals so every page updates automatically
  readonly lines = signal<CartLine[]>([]);
  readonly subtotal = signal(0);
  readonly hasIssues = signal(false);
  readonly loading = signal(false);
  // True when the account cart could not be loaded (server error or no connection).
  // The lines on screen are then the last ones we had, so the cart page offers "Try again".
  readonly loadError = signal(false);

  // Number of items (quantities added up), shown next to the cart icon
  readonly itemsCount = computed(() =>
    this.lines().reduce((count, line) => count + line.quantity, 0),
  );

  // Load the cart: from the API when signed in, from the browser for visitors
  refresh(): Observable<unknown> {
    if (!this.auth.isLoggedIn()) {
      this.applyGuestCart(this.readGuestCart());
      return of(null);
    }

    this.loading.set(true);
    return this.http.get<CartResponse>(`${this.apiUrl}/cart`).pipe(
      tap((response) => this.applyServerCart(response.data)),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          // The session has expired: show the visitor cart
          this.applyGuestCart(this.readGuestCart());
          this.loadError.set(false);
        } else {
          // Any other problem: keep the lines we already show (never an empty cart by mistake)
          this.loadError.set(true);
        }
        return of(null);
      }),
      finalize(() => this.loading.set(false)),
    );
  }

  // Add a product (or raise its quantity if it is already in the cart).
  // A product with variants needs the chosen variant.
  add(
    product: Product,
    quantity = 1,
    variant: ProductVariant | null = null,
  ): Observable<unknown> {
    if (product.has_variants && !variant) {
      return throwError(
        () =>
          new Error(translate('product.chooseOptions')),
      );
    }

    if (this.auth.isLoggedIn()) {
      return this.http
        .post<CartResponse>(`${this.apiUrl}/cart/items`, {
          product_id: product.id,
          // Only sent for products with variants
          ...(variant ? { variant_id: variant.id } : {}),
          quantity,
        })
        .pipe(tap((response) => this.applyServerCart(response.data)));
    }

    // defer() makes this code run when someone subscribes
    return defer(() => {
      const stockStatus = variant ? variant.stock_status : product.stock_status;
      if (stockStatus === 'out_of_stock') {
        return throwError(() => new Error(translate('product.outOfStockError')));
      }

      const guest = this.readGuestCart();
      const lineId = this.guestLineId(product, variant);
      const existing = guest.find(
        (line) => this.guestLineId(line.product, line.variant) === lineId,
      );
      const newTotal = (existing?.quantity ?? 0) + quantity;

      if (newTotal > CartStore.MAX_PER_ITEM) {
        return throwError(
          () => new Error(translate('cart.maxPerItem', { max: CartStore.MAX_PER_ITEM })),
        );
      }

      if (existing) {
        existing.quantity = newTotal;
      } else {
        guest.push({ product, variant, quantity: newTotal });
      }

      this.saveGuestCart(guest);
      return of(null);
    });
  }

  // Add several products at once (an old order bought again). The server checks what can still
  // be sold, the stock and the prices of today, and says what it had to leave out.
  addMany(items: { product_id: number; variant_id?: number | null; quantity: number }[]): Observable<MergeResponse> {
    return this.http
      .post<MergeResponse>(`${this.apiUrl}/cart/merge`, { items })
      .pipe(tap((response) => this.applyServerCart(response.data)));
  }

  // Set the quantity of one cart line (it replaces the old quantity)
  setQuantity(lineId: number, quantity: number): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http
        .patch<CartResponse>(`${this.apiUrl}/cart/items/${lineId}`, {
          quantity,
        })
        .pipe(tap((response) => this.applyServerCart(response.data)));
    }

    return defer(() => {
      if (quantity > CartStore.MAX_PER_ITEM) {
        return throwError(
          () => new Error(translate('cart.maxPerItem', { max: CartStore.MAX_PER_ITEM })),
        );
      }

      const guest = this.readGuestCart();
      const line = guest.find(
        (item) => this.guestLineId(item.product, item.variant) === lineId,
      );
      if (line) {
        line.quantity = Math.max(1, Math.floor(quantity));
        this.saveGuestCart(guest);
      }
      return of(null);
    });
  }

  // Remove one line
  remove(lineId: number): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http
        .delete<CartResponse>(`${this.apiUrl}/cart/items/${lineId}`)
        .pipe(tap((response) => this.applyServerCart(response.data)));
    }

    return defer(() => {
      this.saveGuestCart(
        this.readGuestCart().filter(
          (item) => this.guestLineId(item.product, item.variant) !== lineId,
        ),
      );
      return of(null);
    });
  }

  // Remove every line
  clear(): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http
        .delete<CartResponse>(`${this.apiUrl}/cart`)
        .pipe(tap((response) => this.applyServerCart(response.data)));
    }

    return defer(() => {
      this.saveGuestCart([]);
      return of(null);
    });
  }

  // Call this right after signing in or registering.
  // A visitor's browser cart is merged into the account cart, then removed from the browser.
  syncAfterSignIn(): Observable<MergeResponse | null> {
    const guest = this.readGuestCart();

    if (guest.length === 0) {
      return new Observable<MergeResponse | null>((subscriber) => {
        this.refresh().subscribe(() => {
          subscriber.next(null);
          subscriber.complete();
        });
      });
    }

    const items = guest.slice(0, 50).map((line) => ({
      product_id: line.product.id,
      // Only sent for lines that have a variant
      ...(line.variant ? { variant_id: line.variant.id } : {}),
      quantity: line.quantity,
    }));

    return this.http
      .post<MergeResponse>(`${this.apiUrl}/cart/merge`, { items })
      .pipe(
        tap((response) => {
          // Only forget the browser cart once the server has it
          removeStored(this.guestKey);
          this.applyServerCart(response.data);
        }),
      );
  }

  // Call this right after signing out: show the (now empty) visitor cart
  reset(): void {
    this.applyGuestCart(this.readGuestCart());
    this.loadError.set(false);
  }

  // Turns any error from the methods above into a message for the customer.
  // The shared helper also hides "Too Many Attempts." (429) and the raw text of server errors (5xx).
  errorMessage(error: unknown): string {
    return apiErrorMessage(error);
  }

  // ---- Private helpers ----

  // An id for a visitor's cart line. A product without variants uses its product id.
  // A variant uses minus its variant id, so the two can never be mixed up.
  private guestLineId(
    product: Product,
    variant?: ProductVariant | null,
  ): number {
    return variant ? -variant.id : product.id;
  }

  // Show the cart exactly as the server worked it out (fresh lines: no "out of date" note)
  private applyServerCart(cart: Cart): void {
    this.loadError.set(false);
    this.lines.set(cart.items);
    this.subtotal.set(cart.subtotal);
    this.hasIssues.set(cart.has_issues);
  }

  // Build the same shape from the visitor's browser cart (prices for display only)
  private applyGuestCart(guest: GuestCartLine[]): void {
    let subtotalCents = 0;
    let hasIssues = false;

    const lines: CartLine[] = guest.map((line) => {
      const variant = line.variant ?? null;
      const { price, flashSale } = this.guestPrice(line.product, variant);
      const stockStatus = variant
        ? variant.stock_status
        : line.product.stock_status;
      const unitCents = Math.round(price * 100);

      let issue: CartLine['issue'] = null;
      if (line.product.has_variants && !variant) {
        issue = 'unavailable'; // an old line from before the product had options
      } else if (stockStatus === 'out_of_stock') {
        issue = 'out_of_stock';
      }

      if (issue) {
        hasIssues = true;
      } else {
        subtotalCents += unitCents * line.quantity;
      }

      return {
        id: this.guestLineId(line.product, variant),
        quantity: line.quantity,
        unit_price: unitCents / 100,
        line_total: (unitCents * line.quantity) / 100,
        issue,
        available_quantity: null,
        product: line.product,
        variant: variant
          ? { id: variant.id, sku: variant.sku, options: variant.options }
          : null,
        flash_sale: flashSale,
      };
    });

    this.lines.set(lines);
    this.subtotal.set(subtotalCents / 100);
    this.hasIssues.set(hasIssues);
  }

  // The price to SHOW for a visitor's line (the server decides the real price at checkout).
  // The browser copy keeps the flash price it was added with: once that sale has ended,
  // show the normal price instead, worked out like the server does.
  private guestPrice(
    product: Product,
    variant: ProductVariant | null,
  ): { price: number; flashSale: CartLine['flash_sale'] } {
    const item = variant ?? product;
    const flash = item.flash_sale ?? null;

    if (!flash || new Date(flash.ends_at).getTime() > this.clock.now()) {
      return { price: item.current_price, flashSale: flash };
    }

    if (variant) {
      // A variant: its sale price when it has one, otherwise its normal price
      return { price: variant.sale_price ?? variant.price ?? product.price, flashSale: null };
    }
    // A product: the sale price when it is lower than the normal price
    const onSale = product.sale_price !== null && product.sale_price < product.price;
    return { price: onSale ? product.sale_price! : product.price, flashSale: null };
  }

  private readGuestCart(): GuestCartLine[] {
    try {
      const saved = JSON.parse(readStored(this.guestKey) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return []; // damaged data: start with an empty cart
    }
  }

  private saveGuestCart(guest: GuestCartLine[]): void {
    writeStored(this.guestKey, JSON.stringify(guest));
    this.applyGuestCart(guest);
  }
}
