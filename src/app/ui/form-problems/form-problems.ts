import { Component, ElementRef, afterEveryRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroupDirective } from '@angular/forms';
import { ErrorSummary, FieldProblem } from '../error-summary/error-summary';

let nextFieldId = 0;

/**
 * The error summary for a form that already shows its errors under the fields.
 * Put it as the first thing inside a <form [formGroup]>:  <app-form-problems />
 *
 * After the first "Save" it lists every field that shows an error (the field's own message,
 * as a link that jumps to the field). The list follows the form: it shrinks while fields are
 * fixed, and it also shows the server's messages once they appear under the fields.
 * It reads what the page shows (aria-invalid and the linked .field-error messages, both set by
 * the field error directive), so the form keeps its own checks and messages.
 */
@Component({
  selector: 'app-form-problems',
  imports: [ErrorSummary],
  template: '<app-error-summary [problems]="problems()" />',
})
export class FormProblems {
  protected readonly problems = signal<FieldProblem[]>([]);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly formGroup = inject(FormGroupDirective);
  private submitted = false;

  constructor() {
    // Nothing is listed before the first "Save"
    this.formGroup.ngSubmit.pipe(takeUntilDestroyed()).subscribe(() => (this.submitted = true));

    // "read" runs after the directive has set aria-invalid on the fields in this render
    afterEveryRender({
      read: () => {
        if (!this.submitted) {
          return;
        }
        const found = this.findProblems();
        if (JSON.stringify(found) !== JSON.stringify(this.problems())) {
          this.problems.set(found);
        }
      },
    });
  }

  private findProblems(): FieldProblem[] {
    const form = this.host.closest('form');
    if (!form) {
      return [];
    }
    const problems: FieldProblem[] = [];
    for (const field of Array.from(form.querySelectorAll<HTMLElement>('[aria-invalid="true"]'))) {
      // The field's message: the .field-error elements its aria-describedby points to
      const message = (field.getAttribute('aria-describedby') ?? '')
        .split(' ')
        .map((id) => (id ? form.ownerDocument.getElementById(id) : null))
        .filter((el): el is HTMLElement => !!el && el.matches('.field-error'))
        .map((el) => el.textContent?.trim() ?? '')
        .find((text) => text !== '');
      if (!message) {
        continue;
      }
      // A group (e.g. a fieldset of checkboxes) is not focusable: link to its first box
      const target = field.matches('input, select, textarea, button')
        ? field
        : (field.querySelector<HTMLElement>('input, select, textarea, button') ?? field);
      if (!target.id) {
        target.id = `form-field-${++nextFieldId}`; // the summary links to the field by its id
      }
      const name = this.fieldName(field);
      problems.push({ fieldId: target.id, message: name ? `${name}: ${message}` : message });
    }
    return problems;
  }

  /** The field's name as the page shows it (its label or legend, without "(required)") */
  private fieldName(field: HTMLElement): string {
    const holder =
      field.closest('label')?.querySelector(':scope > span:first-child') ??
      (field.matches('fieldset') ? field.querySelector(':scope > legend') : null);
    if (!holder) {
      return field.getAttribute('aria-label')?.trim() ?? '';
    }
    const copy = holder.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('.field-req').forEach((mark) => mark.remove());
    return copy.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }
}
