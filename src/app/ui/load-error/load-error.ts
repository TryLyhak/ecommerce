import { Component, ElementRef, afterNextRender, input, output, viewChild } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { EmptyState } from '../empty-state/empty-state';

// "We couldn't load this" with a "Try again" button: the shared look for a page (or part of a
// page) whose data did not arrive. The page decides what "Try again" does: (retry)="load()".
// Keyboard focus: the Try again button disappears while the page loads again, so
// - if it fails again, give [focusOnShow]="true" and the new button takes the focus;
// - if it works, the page moves the focus itself (focusMainHeading()).
@Component({
  selector: 'app-load-error',
  imports: [EmptyState, TranslocoPipe],
  template: `
    <div role="alert">
      <app-empty-state
        icon="bi-cloud-slash"
        [level]="level()"
        [title]="title() || ('common.errors.loadTitle' | transloco)"
        [text]="text()"
      >
        <button #retryButton type="button" class="ui-btn" (click)="retry.emit()">
          {{ 'common.tryAgain' | transloco }}
        </button>
      </app-empty-state>
    </div>
  `,
})
export class LoadError {
  /** The reason, e.g. the API's message */
  readonly text = input<string>();
  /** The heading; "We couldn't load this" when empty */
  readonly title = input<string>('');
  /** The heading level, so the page keeps a correct outline */
  readonly level = input<2 | 3>(2);
  /** True after a "Try again" that failed again: the new button takes the focus */
  readonly focusOnShow = input(false);
  readonly retry = output<void>();

  private readonly button = viewChild<ElementRef<HTMLButtonElement>>('retryButton');

  constructor() {
    afterNextRender(() => {
      if (this.focusOnShow()) {
        this.button()?.nativeElement.focus();
      }
    });
  }
}
