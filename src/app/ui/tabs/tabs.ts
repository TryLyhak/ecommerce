import { Component, ElementRef, input, model, viewChildren } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
}

// The row of tabs (Description | Specifications | Reviews). It follows the WAI-ARIA tabs pattern:
// Tab moves into the row and out of it, the arrow keys (and Home / End) move between tabs.
// The page draws the panel itself, with the ids this component expects:
//   <app-tabs idPrefix="product" [tabs]="tabs" [(selected)]="tab" />
//   <div role="tabpanel" id="product-panel-reviews" aria-labelledby="product-tab-reviews" tabindex="0">...</div>
@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.html',
  styleUrl: './tabs.css',
})
export class Tabs {
  readonly tabs = input.required<TabItem[]>();
  readonly selected = model.required<string>();
  /** Makes the ids unique on the page: "<prefix>-tab-<id>" and "<prefix>-panel-<id>" */
  readonly idPrefix = input.required<string>();
  /** What the row is about, for screen readers */
  readonly label = input<string>();

  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const count = this.tabs().length;
    const moves: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    const target = moves[event.key];
    if (target === undefined) {
      return;
    }
    event.preventDefault();
    this.selected.set(this.tabs()[target].id);
    this.buttons()[target].nativeElement.focus();
  }
}
