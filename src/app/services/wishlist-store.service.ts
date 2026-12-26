import {
  Injectable,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { Product } from '../models/product.model';
import { readStored, removeStored, writeStored } from '../utils/browser-storage';

// Where a visitor's heart tap waits while they sign in
const PENDING_KEY = 'scott-pending-wishlist';

@Injectable({
  providedIn: 'root',
})
export class WishlistStore {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private apiUrl = environment.apiUrl;

  // The numbers of the saved products (used by every heart button)
  readonly ids = signal<number[]>([]);

  // The saved products themselves (used by the Wishlist page)
  readonly products = signal<Product[]>([]);

  // The number shown next to the heart in the navbar
  readonly count = computed(() => this.ids().length);

  constructor() {
    // Runs now and again whenever the signed-in user changes
    effect(() => {
      const user = this.auth.user();

      untracked(() => {
        if (user) {
          this.loadIds();
        } else {
          // Signed out: forget everything
          this.ids.set([]);
          this.products.set([]);
        }
      });
    });
  }

  // Is this product saved?
  has(productId: number): boolean {
    return this.ids().includes(productId);
  }

  // GET /wishlist/ids: only the numbers, so it is quick
  loadIds(): void {
    this.http.get<{ data: number[] }>(`${this.apiUrl}/wishlist/ids`).subscribe({
      next: (response) => this.ids.set(response.data),
      error: () => this.ids.set([]),
    });
  }

  // GET /wishlist: the full products, for the Wishlist page
  loadProducts(): Observable<{ data: Product[] }> {
    return this.http.get<{ data: Product[] }>(`${this.apiUrl}/wishlist`).pipe(
      tap((response) => {
        this.products.set(response.data);
        this.ids.set(response.data.map((product) => product.id));
      }),
    );
  }

  // A visitor tapped a heart: remember the product until they have signed in.
  // sessionStorage: kept for this tab only, and gone when the tab is closed.
  rememberForAfterSignIn(productId: number): void {
    writeStored(PENDING_KEY, String(productId), 'session');
  }

  // After signing in: save the remembered product (if any), then forget it.
  // Emits true when a product was saved. A failure is not shown: the heart simply stays empty.
  savePendingAfterSignIn(): Observable<boolean> {
    const productId = Number(readStored(PENDING_KEY, 'session'));
    removeStored(PENDING_KEY, 'session');

    if (!Number.isInteger(productId) || productId <= 0) {
      return of(false);
    }

    return this.add(productId).pipe(
      map(() => true),
      catchError(() => of(false)),
    );
  }

  // POST /wishlist/{id}: save a product
  add(productId: number): Observable<unknown> {
    return this.http
      .post(`${this.apiUrl}/wishlist/${productId}`, {})
      .pipe(
        tap(() =>
          this.ids.update((ids) =>
            ids.includes(productId) ? ids : [...ids, productId],
          ),
        ),
      );
  }

  // DELETE /wishlist/{id}: remove a product
  remove(productId: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/wishlist/${productId}`).pipe(
      tap(() => {
        this.ids.update((ids) => ids.filter((id) => id !== productId));
        this.products.update((products) =>
          products.filter((product) => product.id !== productId),
        );
      }),
    );
  }
}
