import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, defer, map, of, tap, throwError } from 'rxjs';
import { translate } from '@jsverse/transloco';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { readStored, removeStored, writeStored } from '../utils/browser-storage';

// A guest's compare list in this browser (product ids, oldest first)
export const GUEST_COMPARE_KEY = 'scott_compare';
export const COMPARE_MAX = 4;

/**
 * The compare list (at most 4 products).
 * Signed in: kept on the server (only the customer's own list is ever sent).
 * Guest: kept in this browser; after sign-in it is merged into the account and removed here.
 * The products themselves (prices, stock, specs) always come from the server.
 */
@Injectable({ providedIn: 'root' })
export class CompareStore {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private url = `${environment.apiUrl}/compare`;

  readonly ids = signal<number[]>([]);
  readonly count = computed(() => this.ids().length);
  readonly full = computed(() => this.count() >= COMPARE_MAX);

  private loadedForUserId: number | null | undefined = undefined; // undefined = not loaded yet

  constructor() {
    // Load the right list at start, after sign-in and after sign-out (only when the
    // person changes: saving the profile replaces the user object but keeps the id)
    effect(() => {
      const userId = this.auth.user()?.id ?? null;
      untracked(() => {
        if (userId === this.loadedForUserId) {
          return;
        }
        this.loadedForUserId = userId;
        this.reload();
      });
    });
  }

  has(productId: number): boolean {
    return this.ids().includes(productId);
  }

  // Reads the list again (from the server when signed in, else from this browser)
  reload(): void {
    if (!this.auth.isLoggedIn()) {
      this.ids.set(this.readGuest());
      return;
    }
    this.http.get<{ data: number[] }>(this.url).subscribe({
      next: (response) => this.ids.set(response.data),
      error: () => this.ids.set([]),
    });
  }

  // Adds the product, or removes it when it is in the list already.
  // Emits true when it was added. A 5th product is refused with a clear message.
  toggle(productId: number): Observable<boolean> {
    return this.has(productId) ? this.remove(productId).pipe(map(() => false)) : this.add(productId).pipe(map(() => true));
  }

  add(productId: number): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http.post<{ data: number[] }>(`${this.url}/${productId}`, {}).pipe(tap((response) => this.ids.set(response.data)));
    }
    return defer(() => {
      const ids = this.readGuest();
      if (ids.includes(productId)) {
        return of(null);
      }
      if (ids.length >= COMPARE_MAX) {
        return throwError(() => new Error(translate('compare.full', { max: COMPARE_MAX })));
      }
      this.saveGuest([...ids, productId]);
      return of(null);
    });
  }

  remove(productId: number): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http.delete<{ data: number[] }>(`${this.url}/${productId}`).pipe(tap((response) => this.ids.set(response.data)));
    }
    return defer(() => {
      this.saveGuest(this.readGuest().filter((id) => id !== productId));
      return of(null);
    });
  }

  clear(): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http.delete<{ data: number[] }>(this.url).pipe(tap((response) => this.ids.set(response.data)));
    }
    return defer(() => {
      this.saveGuest([]);
      return of(null);
    });
  }

  // The compare page found products that are no longer for sale: forget them (guest list only;
  // the server already leaves hidden products out of a signed-in list)
  forget(missing: number[]): void {
    if (!this.auth.isLoggedIn() && missing.length > 0) {
      this.saveGuest(this.readGuest().filter((id) => !missing.includes(id)));
    }
  }

  // Right after sign-in: send the browser list to the account, then forget it here.
  // Emits how many products did not fit (the account list was already full).
  // A failure keeps the browser list (to try again next time) and does not stop the sign-in.
  mergeAfterSignIn(): Observable<number> {
    const ids = this.readGuest();
    if (ids.length === 0) {
      return of(0);
    }
    return this.http.post<{ data: number[]; not_added: number }>(`${this.url}/merge`, { ids }).pipe(
      tap((response) => {
        removeStored(GUEST_COMPARE_KEY);
        this.ids.set(response.data);
      }),
      map((response) => response.not_added),
      catchError(() => of(0)),
    );
  }

  // The browser list, cleaned: whole positive ids, no repeats, at most 4
  // (anyone can edit localStorage, so it is never trusted as it is)
  private readGuest(): number[] {
    let saved: unknown;
    try {
      saved = JSON.parse(readStored(GUEST_COMPARE_KEY) ?? '[]');
    } catch {
      return [];
    }
    if (!Array.isArray(saved)) {
      return [];
    }
    const ids = saved.map(Number).filter((id) => Number.isInteger(id) && id > 0);
    return [...new Set(ids)].slice(0, COMPARE_MAX);
  }

  private saveGuest(ids: number[]): void {
    const clean = ids.slice(0, COMPARE_MAX);
    writeStored(GUEST_COMPARE_KEY, JSON.stringify(clean));
    this.ids.set(clean);
  }
}
