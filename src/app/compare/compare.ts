import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { Product } from '../models/product.model';
import { LocalizedPipe, localizedField } from '../pipes/localized.pipe';
import { toKHRPipe } from '../custom-pipe/to-khr-pipe';
import { CatalogService } from '../services/catalog.service';
import { COMPARE_MAX, CompareStore } from '../services/compare-store.service';
import { LanguageService } from '../services/language.service';
import { showToast } from '../utils/toast';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';

// One row of the table: its label and one text per product ('' = not given).
// Our own rows (category, brand, rating) have no label here: the template translates their
// names, so they follow the language even when its file arrives after the switch.
// Option and spec names come from the server (label).
interface CompareRow {
  key: string;
  label?: string;
  cells: string[];
  differs: boolean; // the products do not all have the same value
}

// The Compare page: up to 4 products side by side (prices, stock, options and specs).
// On a phone 2 columns show at a time, and the table is swiped sideways.
@Component({
  selector: 'app-compare',
  imports: [RouterLink, TranslocoPipe, CurrencyPipe, LocalizedPipe, toKHRPipe, PageHeader, Breadcrumbs, EmptyState],
  templateUrl: './compare.html',
  styleUrl: './compare.css',
})
export class Compare {
  private catalog = inject(CatalogService);
  private language = inject(LanguageService);
  readonly store = inject(CompareStore);
  readonly max = COMPARE_MAX;

  products = signal<Product[]>([]);
  loading = signal(false);
  errorMessage = signal('');
  busy = signal(false);
  private loadedKey = ''; // the ids shown now, e.g. "3,8"

  constructor() {
    // Load the products whenever the list holds other ids (after sign-in, in another tab...)
    effect(() => {
      const ids = this.store.ids();
      untracked(() => {
        const key = ids.join(',');
        if (key !== this.loadedKey) {
          this.load(ids);
        }
      });
    });
  }

  load(ids = this.store.ids()): void {
    this.loadedKey = ids.join(',');
    this.errorMessage.set('');
    if (ids.length === 0) {
      this.products.set([]);
      return;
    }

    this.loading.set(true);
    this.catalog.compareProducts(ids).subscribe({
      next: (response) => {
        this.products.set(response.data);
        // Remember what is really shown, so forgetting the missing ids does not load again
        this.loadedKey = response.data.map((p) => p.id).join(',');
        this.store.forget(response.missing); // no longer for sale: leave the guest list
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set(translate('compare.loadError'));
        this.loading.set(false);
      },
    });
  }

  // The rows: the same few for every product, then each option and each specification.
  // A spec only some products have shows "—" for the others, so products of different
  // categories can still be compared.
  readonly rows = computed<CompareRow[]>(() => {
    const products = this.products();
    const lang = this.language.lang();
    const text = (record: object | null | undefined, field = 'name') => localizedField(record, field, lang);
    const rows: CompareRow[] = [
      { key: 'category', cells: products.map((p) => text(p.category)) },
      { key: 'brand', cells: products.map((p) => p.brand ?? '') },
      {
        key: 'rating',
        // The numbers only (to compare them); the template writes the sentence
        cells: products.map((p) => ((p.reviews_count ?? 0) > 0 ? `${p.rating_average}/${p.reviews_count}` : '')),
      },
    ].map((row) => ({ ...row, differs: false }));

    // Options (Size, Color...): every value a product offers
    const optionNames = new Map<string, string>();
    products.forEach((p) => p.options?.forEach((o) => optionNames.has(o.slug) || optionNames.set(o.slug, text(o))));
    for (const [slug, label] of optionNames) {
      rows.push({
        key: `option-${slug}`,
        label,
        cells: products.map((p) => p.options?.find((o) => o.slug === slug)?.values.map((v) => text(v, 'value')).join(', ') ?? ''),
        differs: false,
      });
    }

    // Specifications: matched by name (not case sensitive), in the order they first appear
    const specNames = new Map<string, string>();
    products.forEach((p) => p.specs?.forEach((s) => specNames.has(s.name.toLowerCase()) || specNames.set(s.name.toLowerCase(), text(s))));
    for (const [key, label] of specNames) {
      rows.push({
        key: `spec-${key}`,
        label,
        cells: products.map((p) => {
          const spec = p.specs?.find((s) => s.name.toLowerCase() === key);
          return spec ? text(spec, 'value') : '';
        }),
        differs: false,
      });
    }

    // Hide rows no product has; mark rows whose values differ (when 2+ products)
    return rows
      .filter((row) => row.cells.some((cell) => cell !== ''))
      .map((row) => ({ ...row, differs: products.length > 1 && new Set(row.cells).size > 1 }));
  });

  remove(product: Product): void {
    this.busy.set(true);
    this.store.remove(product.id).subscribe({
      next: () => {
        this.busy.set(false);
        this.products.update((list) => list.filter((p) => p.id !== product.id));
        this.loadedKey = this.products().map((p) => p.id).join(',');
      },
      error: () => {
        this.busy.set(false);
        showToast('error', translate('compare.changeFailed'));
      },
    });
  }

  clearAll(): void {
    this.busy.set(true);
    this.store.clear().subscribe({
      next: () => {
        this.busy.set(false);
        this.products.set([]);
        this.loadedKey = '';
      },
      error: () => {
        this.busy.set(false);
        showToast('error', translate('compare.changeFailed'));
      },
    });
  }
}
