import { Component, DestroyRef, inject, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';
import { Drawer } from '../../ui/drawer/drawer';
import { PluralKeyPipe } from '../../pipes/plural-key.pipe';

// Below this width the filters move into a drawer
const PHONE_QUERY = '(max-width: 767.98px)';

// The filters of an admin list. The page puts its own fields inside:
//   <app-admin-filters [count]="total()" [active]="hasFilters()" (clear)="clearFilters(searchBox)">
//     <label>...</label> <button class="ui-btn ui-btn--sm">Search</button>
//   </app-admin-filters>
// Computer: one tidy bar with the fields and "Clear filters".
// Phone: a "Filters" button that opens a drawer (a real <dialog>: focus stays inside,
// Escape closes it, focus goes back to the button) with "Clear filters" and "Show N results".
// This only moves the fields: what each field does stays in the page.
@Component({
  selector: 'app-admin-filters',
  imports: [NgTemplateOutlet, TranslocoPipe, PluralKeyPipe, Drawer],
  templateUrl: './admin-filters.html',
  styleUrl: './admin-filters.css',
})
export class AdminFilters {
  /** How many results the filters find now (null: the page has no total) */
  readonly count = input<number | null>(null);
  /** Is any filter set? Shows "Clear filters" */
  readonly active = input(false);
  /** The page clears its filters (the same code as its old "Clear filters" button) */
  readonly clear = output<void>();

  protected readonly drawerOpen = signal(false);
  protected readonly phone = signal(false);

  constructor() {
    const query = window.matchMedia(PHONE_QUERY);
    this.phone.set(query.matches);
    const onChange = (event: MediaQueryListEvent) => {
      this.phone.set(event.matches);
      if (!event.matches) {
        this.drawerOpen.set(false);
      }
    };
    query.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
  }
}
