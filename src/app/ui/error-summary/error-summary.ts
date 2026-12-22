import { Component, ElementRef, inject, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

let nextId = 0;

/** One problem: the id of the field it belongs to, and the message shown under that field */
export interface FieldProblem {
  fieldId: string;
  message: string;
}

// The box at the top of a long form after a failed "Save": a list of the problems, each one a
// link that jumps to its field. The page calls focus() on it after the failed save, so screen
// readers read it out at once. The messages under the fields stay as they are.
// Use it like: <app-error-summary #summary [problems]="problems()" />  then  summary.focus()
@Component({
  selector: 'app-error-summary',
  imports: [TranslocoPipe],
  templateUrl: './error-summary.html',
  styleUrl: './error-summary.css',
})
export class ErrorSummary {
  readonly problems = input.required<FieldProblem[]>();
  protected readonly titleId = `error-summary-title-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Move the keyboard focus to the box (call it after a failed save) */
  focus(): void {
    this.host.nativeElement.querySelector<HTMLElement>('.error-summary')?.focus();
  }

  /** Jump to the field instead of only scrolling to it */
  protected goToField(event: Event, fieldId: string): void {
    const field = document.getElementById(fieldId);
    if (field) {
      event.preventDefault();
      field.focus();
    }
  }
}
