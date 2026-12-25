import { Component, input } from '@angular/core';

// "Your cart is empty" and friends: a picture, one sentence that says what to do, and a button.
// Put the button(s) inside: <app-empty-state icon="bi-bag" [title]="..." [text]="...">
//   <a class="ui-btn" routerLink="/product-page">Browse products</a></app-empty-state>
// The icon name must be written in full (bi-bag), so the icon check can find it.
@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  readonly icon = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input<string>();
  /** The heading level, so the page keeps a correct outline (h2 by default; h1 when it is the whole page) */
  readonly level = input<1 | 2 | 3>(2);
}
