import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { catchError, map, of, switchMap } from 'rxjs';
import { LocalizedPipe } from '../../pipes/localized.pipe';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { CatalogService } from '../../services/catalog.service';

const MAX_SUGGESTIONS = 5;

// The products shown under the header's search box while someone types.
// The header decides when it is open (navbar.ts); this only looks up and lists the products.
@Component({
  selector: 'app-search-suggestions',
  imports: [CurrencyPipe, LocalizedPipe, PluralKeyPipe, RouterLink, TranslocoPipe],
  templateUrl: './search-suggestions.html',
  styleUrl: './search-suggestions.css',
})
export class SearchSuggestions {
  readonly term = input.required<string>();

  private catalog = inject(CatalogService);

  // null = nothing to show (still loading, or the request failed: Enter still searches).
  // switchMap drops the answer of an older word, so the newest word always wins.
  readonly found = toSignal(
    toObservable(this.term).pipe(
      switchMap((search) =>
        this.catalog.getProducts({ search, per_page: MAX_SUGGESTIONS }).pipe(
          map((response) => ({ search, products: response.data, total: response.meta.total })),
          catchError(() => of(null)),
        ),
      ),
    ),
    { initialValue: null },
  );
}
