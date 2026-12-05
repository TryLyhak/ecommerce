import {
  AuthService
} from "./chunk-UIITDNV5.js";
import {
  HttpClient,
  HttpErrorResponse,
  Injectable,
  Observable,
  catchError,
  computed,
  defer,
  environment,
  finalize,
  inject,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-6U52LOEE.js";

// src/app/services/cart-store.service.ts
var CartStore = class _CartStore {
  http = inject(HttpClient);
  auth = inject(AuthService);
  apiUrl = environment.apiUrl;
  guestKey = "scott_guest_cart";
  // Same limit as the API
  static MAX_PER_ITEM = 20;
  // The cart state, kept in Signals so every page updates automatically
  lines = signal([], ...ngDevMode ? [{ debugName: "lines" }] : []);
  subtotal = signal(0, ...ngDevMode ? [{ debugName: "subtotal" }] : []);
  hasIssues = signal(false, ...ngDevMode ? [{ debugName: "hasIssues" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  // Number of items (quantities added up), shown next to the cart icon
  itemsCount = computed(() => this.lines().reduce((count, line) => count + line.quantity, 0), ...ngDevMode ? [{ debugName: "itemsCount" }] : []);
  // Load the cart: from the API when signed in, from the browser for visitors
  refresh() {
    if (!this.auth.isLoggedIn()) {
      this.applyGuestCart(this.readGuestCart());
      return of(null);
    }
    this.loading.set(true);
    return this.http.get(`${this.apiUrl}/cart`).pipe(tap((response) => this.applyServerCart(response.data)), catchError(() => {
      this.applyGuestCart(this.readGuestCart());
      return of(null);
    }), finalize(() => this.loading.set(false)));
  }
  // Add a product (or raise its quantity if it is already in the cart)
  add(product, quantity = 1) {
    if (this.auth.isLoggedIn()) {
      return this.http.post(`${this.apiUrl}/cart/items`, {
        product_id: product.id,
        quantity
      }).pipe(tap((response) => this.applyServerCart(response.data)));
    }
    return defer(() => {
      if (product.stock_status === "out_of_stock") {
        return throwError(() => new Error("This product is out of stock."));
      }
      const guest = this.readGuestCart();
      const existing = guest.find((line) => line.product.id === product.id);
      const newTotal = (existing?.quantity ?? 0) + quantity;
      if (newTotal > _CartStore.MAX_PER_ITEM) {
        return throwError(() => new Error(`You can order at most ${_CartStore.MAX_PER_ITEM} of one product.`));
      }
      if (existing) {
        existing.quantity = newTotal;
      } else {
        guest.push({ product, quantity: newTotal });
      }
      this.saveGuestCart(guest);
      return of(null);
    });
  }
  // Set the quantity of one cart line (it replaces the old quantity)
  setQuantity(lineId, quantity) {
    if (this.auth.isLoggedIn()) {
      return this.http.patch(`${this.apiUrl}/cart/items/${lineId}`, {
        quantity
      }).pipe(tap((response) => this.applyServerCart(response.data)));
    }
    return defer(() => {
      if (quantity > _CartStore.MAX_PER_ITEM) {
        return throwError(() => new Error(`You can order at most ${_CartStore.MAX_PER_ITEM} of one product.`));
      }
      const guest = this.readGuestCart();
      const line = guest.find((item) => item.product.id === lineId);
      if (line) {
        line.quantity = Math.max(1, Math.floor(quantity));
        this.saveGuestCart(guest);
      }
      return of(null);
    });
  }
  // Remove one line
  remove(lineId) {
    if (this.auth.isLoggedIn()) {
      return this.http.delete(`${this.apiUrl}/cart/items/${lineId}`).pipe(tap((response) => this.applyServerCart(response.data)));
    }
    return defer(() => {
      this.saveGuestCart(this.readGuestCart().filter((item) => item.product.id !== lineId));
      return of(null);
    });
  }
  // Remove every line
  clear() {
    if (this.auth.isLoggedIn()) {
      return this.http.delete(`${this.apiUrl}/cart`).pipe(tap((response) => this.applyServerCart(response.data)));
    }
    return defer(() => {
      this.saveGuestCart([]);
      return of(null);
    });
  }
  // Call this right after signing in or registering.
  // A visitor's browser cart is merged into the account cart, then removed from the browser.
  syncAfterSignIn() {
    const guest = this.readGuestCart();
    if (guest.length === 0) {
      return new Observable((subscriber) => {
        this.refresh().subscribe(() => {
          subscriber.next(null);
          subscriber.complete();
        });
      });
    }
    const items = guest.slice(0, 50).map((line) => ({
      product_id: line.product.id,
      quantity: line.quantity
    }));
    return this.http.post(`${this.apiUrl}/cart/merge`, { items }).pipe(tap((response) => {
      localStorage.removeItem(this.guestKey);
      this.applyServerCart(response.data);
    }));
  }
  // Call this right after signing out: show the (now empty) visitor cart
  reset() {
    this.applyGuestCart(this.readGuestCart());
  }
  // Turns any error from the methods above into a message for the customer
  errorMessage(error) {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return "Cannot reach the server. Please try again later.";
      }
      const firstGroup = error.error?.errors ? Object.values(error.error.errors)[0] : null;
      return firstGroup?.[0] ?? error.error?.message ?? "Something went wrong. Please try again.";
    }
    if (error instanceof Error) {
      return error.message;
    }
    return "Something went wrong. Please try again.";
  }
  // ---- Private helpers ----
  // Show the cart exactly as the server worked it out
  applyServerCart(cart) {
    this.lines.set(cart.items);
    this.subtotal.set(cart.subtotal);
    this.hasIssues.set(cart.has_issues);
  }
  // Build the same shape from the visitor's browser cart (prices for display only)
  applyGuestCart(guest) {
    let subtotalCents = 0;
    let hasIssues = false;
    const lines = guest.map((line) => {
      const unitCents = Math.round(line.product.current_price * 100);
      const issue = line.product.stock_status === "out_of_stock" ? "out_of_stock" : null;
      if (issue) {
        hasIssues = true;
      } else {
        subtotalCents += unitCents * line.quantity;
      }
      return {
        id: line.product.id,
        quantity: line.quantity,
        unit_price: unitCents / 100,
        line_total: unitCents * line.quantity / 100,
        issue,
        available_quantity: null,
        product: line.product
      };
    });
    this.lines.set(lines);
    this.subtotal.set(subtotalCents / 100);
    this.hasIssues.set(hasIssues);
  }
  readGuestCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.guestKey) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }
  saveGuestCart(guest) {
    localStorage.setItem(this.guestKey, JSON.stringify(guest));
    this.applyGuestCart(guest);
  }
  static \u0275fac = function CartStore_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartStore)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartStore, factory: _CartStore.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartStore, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  CartStore
};
//# sourceMappingURL=chunk-A6C3UO57.js.map
