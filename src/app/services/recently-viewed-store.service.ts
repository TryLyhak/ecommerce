import { Injectable, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';
import { AuthService } from './auth.service';
import { CatalogService } from './catalog.service';
import { readStored, removeStored, writeStored } from '../utils/browser-storage';

// A guest's list in the browser: the newest first
export const GUEST_VIEWED_KEY = 'scott_recently_viewed';
export const VIEWED_KEEP = 20; // kept (the same limit as the server)
export const VIEWED_SHOW = 8; // shown on the home page

interface GuestView {
  id: number; // the product id
  viewed_at: string; // ISO time
}

/**
 * Recently viewed products.
 * Signed in: the list lives on the server (only the customer's own list is ever sent).
 * Guest: the list lives in this browser (localStorage); after sign-in it is merged into
 * the account and removed from the browser.
 */
@Injectable({ providedIn: 'root' })
export class RecentlyViewedStore {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private catalog = inject(CatalogService);
  private url = `${environment.apiUrl}/recently-viewed`;

  // The products to show (newest first, at most 8). null = not loaded yet.
  readonly products = signal<Product[] | null>(null);

  // The id of the user whose list may be on screen (null = nobody known yet)
  private shownForUserId: number | null = null;

  constructor() {
    // Signed out, or another account signed in: never keep showing the previous list.
    // Only the id counts: the user object is also replaced when the same person saves
    // their profile (e.g. the language), and that must not hide their list.
    effect(() => {
      const userId = this.auth.user()?.id ?? null;
      untracked(() => {
        if (this.shownForUserId !== null && userId !== this.shownForUserId) {
          this.products.set(null);
        }
        this.shownForUserId = userId;
      });
    });
  }

  // The product page was opened. A failure is ignored: it only affects this list.
  record(product: Product): void {
    if (this.auth.isLoggedIn()) {
      this.http.post(`${this.url}/${product.id}`, {}).subscribe({ error: () => undefined });
      return;
    }
    const others = this.readGuest().filter((view) => view.id !== product.id);
    this.saveGuest([{ id: product.id, viewed_at: new Date().toISOString() }, ...others]);
  }

  // Loads the products to show into products()
  load(): Observable<Product[]> {
    const request = this.auth.isLoggedIn() ? this.loadFromServer() : this.loadGuest();

    return request.pipe(
      catchError(() => of([] as Product[])), // the section is a bonus: hide it on failure
      tap((products) => this.products.set(products)),
    );
  }

  // The Clear button
  clear(): Observable<unknown> {
    const request: Observable<unknown> = this.auth.isLoggedIn()
      ? this.http.delete(this.url)
      : of(removeStored(GUEST_VIEWED_KEY));

    return request.pipe(tap(() => this.products.set([])));
  }

  // Right after sign-in: send the browser list to the account, then forget it here.
  // If it fails the browser list is kept, so it can be merged next time.
  mergeAfterSignIn(): Observable<void> {
    const views = this.readGuest();
    if (views.length === 0) {
      return of(undefined);
    }

    const items = views.map((view) => ({ product_id: view.id, viewed_at: view.viewed_at }));
    return this.http.post(`${this.url}/merge`, { items }).pipe(
      tap(() => removeStored(GUEST_VIEWED_KEY)),
      map(() => undefined),
      catchError(() => of(undefined)),
    );
  }

  private loadFromServer(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(this.url).pipe(map((response) => response.data));
  }

  // A guest: ask the server for the products (it checks they are still for sale and
  // works out the prices), then forget the ids it no longer knows
  private loadGuest(): Observable<Product[]> {
    const views = this.readGuest();
    if (views.length === 0) {
      return of([]);
    }

    return this.catalog.lookupProducts(views.map((view) => view.id)).pipe(
      tap((response) => {
        if (response.missing.length > 0) {
          this.saveGuest(views.filter((view) => !response.missing.includes(view.id)));
        }
      }),
      map((response) => response.data.slice(0, VIEWED_SHOW)),
    );
  }

  // The browser list, cleaned: whole positive ids only, no repeats, at most 20.
  // (Anyone can edit localStorage, so it is never trusted as it is.)
  private readGuest(): GuestView[] {
    let saved: unknown;
    try {
      saved = JSON.parse(readStored(GUEST_VIEWED_KEY) ?? '[]');
    } catch {
      return [];
    }
    if (!Array.isArray(saved)) {
      return [];
    }

    const seen = new Set<number>();
    const views: GuestView[] = [];
    for (const item of saved) {
      const id = Number(item?.id);
      const time = typeof item?.viewed_at === 'string' && !isNaN(Date.parse(item.viewed_at)) ? item.viewed_at : null;
      if (Number.isInteger(id) && id > 0 && time && !seen.has(id)) {
        seen.add(id);
        views.push({ id, viewed_at: time });
      }
    }
    return views.slice(0, VIEWED_KEEP);
  }

  private saveGuest(views: GuestView[]): void {
    writeStored(GUEST_VIEWED_KEY, JSON.stringify(views.slice(0, VIEWED_KEEP)));
  }
}
