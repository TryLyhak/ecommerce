import { Injectable, computed, inject, signal } from '@angular/core';
import { retry } from 'rxjs';
import { Category, ShopMenuData } from '../models/product.model';
import { readStored, writeStored } from '../utils/browser-storage';
import { CatalogService } from './catalog.service';
import { ClockService } from './clock.service';

const STORAGE_KEY = 'scott_menu';
const RETRY_AFTER_MS = 2000;

// What the header, the phone menu and the footer need to draw their shop links.
// The last menu is remembered in the browser, so the categories are there at once after a refresh.
// The API then replaces it quietly; if the API does not answer, the remembered menu stays.
@Injectable({ providedIn: 'root' })
export class ShopMenu {
  private catalog = inject(CatalogService);
  private clock = inject(ClockService);

  private readonly menu = signal<ShopMenuData>(this.readSaved());

  // The real category tree from the API (active categories only, in the admin's order)
  readonly categories = computed<Category[]>(() => this.menu().categories);
  // The "Best sellers" link is only shown when the home page has best sellers
  readonly hasBestSellers = computed(() => this.menu().hasBestSellers);

  // The "Top deals" link: only while a flash sale with products to show is really running.
  // clock.now() ticks every second, so the link goes away by itself when the last sale ends.
  private readonly saleEndTimes = signal<number[]>([]);
  readonly saleRunning = computed(() => {
    const now = this.clock.now();
    return this.saleEndTimes().some((endsAt) => endsAt > now);
  });

  // Called once by the header. A failed request is tried one more time.
  load(): void {
    const onceMore = { count: 1, delay: RETRY_AFTER_MS };

    this.catalog.getMenu().pipe(retry(onceMore)).subscribe({
      next: (menu) => {
        this.menu.set(menu);
        writeStored(STORAGE_KEY, JSON.stringify(menu));
      },
      error: () => undefined, // keep the remembered menu
    });

    this.catalog.getActiveFlashSales().pipe(retry(onceMore)).subscribe({
      next: (sales) => {
        // The home page leaves out a sale whose products are all hidden, so the menu does too
        const shown = sales.filter((sale) => sale.products.length > 0);
        this.saleEndTimes.set(shown.map((sale) => new Date(sale.ends_at).getTime()));
      },
      error: () => this.saleEndTimes.set([]),
    });
  }

  private readSaved(): ShopMenuData {
    try {
      const saved = JSON.parse(readStored(STORAGE_KEY) ?? 'null') as ShopMenuData | null;
      if (Array.isArray(saved?.categories) && saved.categories.every((category) => category?.slug)) {
        return { categories: saved.categories, hasBestSellers: saved.hasBestSellers === true };
      }
    } catch {
      // damaged data: start with an empty menu
    }
    return { categories: [], hasBestSellers: false };
  }
}
