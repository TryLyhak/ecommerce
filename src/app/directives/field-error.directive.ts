import {
  Directive,
  ElementRef,
  Injector,
  afterEveryRender,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { FormGroupDirective, NgControl } from '@angular/forms';

/** The class every form error message already uses */
const ERROR_SELECTOR = '.field-error';
const FIELD_SELECTOR = 'input, select, textarea';

let lastErrorId = 0;

/**
 * Sits on every Reactive Forms field (formControlName / formControl) by itself.
 * After each render it:
 *  - finds the field's own error message(s), already in the page in English or Khmer,
 *  - gives each one an id and lists it in the field's aria-describedby,
 *  - sets aria-invalid="true" while an error shows (or the touched control is invalid).
 *
 * Where it looks for the error message:
 *  1. inside the field's <label>, or
 *  2. right after the field (or after its <label>), up to the next field.
 * When the message sits somewhere else, name its id: <input appFieldError="coupon-error">.
 */
@Directive({ selector: '[formControlName], [formControl], [appFieldError]' })
export class FieldErrorDirective {
  /** Optional: the id of this field's error message, when it is not next to the field */
  readonly appFieldError = input('');

  private readonly field = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly control = inject(NgControl, { self: true, optional: true });
  // A hint already linked in the markup (e.g. aria-describedby="password-hint") is kept
  private readonly ownDescribedBy = this.field.getAttribute('aria-describedby') ?? '';
  private shownDescribedBy = this.ownDescribedBy;
  private shownInvalid = false;

  constructor() {
    afterEveryRender({
      earlyRead: () => this.findErrors(),
      write: (errors) => this.update(errors),
    });
  }

  private findErrors(): HTMLElement[] {
    const explicitId = this.appFieldError();
    if (explicitId) {
      const message = this.field.ownerDocument.getElementById(explicitId);
      return message ? [message] : [];
    }

    const label = this.field.closest('label');
    if (label) {
      const inside = Array.from(label.querySelectorAll<HTMLElement>(ERROR_SELECTOR));
      if (inside.length > 0) {
        return inside;
      }
    }

    // Walk the elements after the field (or its label) until the next field starts
    const errors: HTMLElement[] = [];
    let next = (label ?? this.field).nextElementSibling;
    while (next && !next.matches('label') && !next.matches(FIELD_SELECTOR) && !next.querySelector(FIELD_SELECTOR)) {
      if (next.matches(ERROR_SELECTOR)) {
        errors.push(next as HTMLElement);
      }
      next = next.nextElementSibling;
    }
    return errors;
  }

  private update(errors: HTMLElement[]): void {
    for (const message of errors) {
      if (!message.id) {
        message.id = `field-error-${++lastErrorId}`;
      }
    }

    const describedBy = [this.ownDescribedBy, ...errors.map((message) => message.id)].filter(Boolean).join(' ');
    const invalid = errors.length > 0 || (!!this.control?.invalid && !!this.control?.touched);

    // Only touch the page when something changed
    if (describedBy !== this.shownDescribedBy) {
      this.setOrRemove('aria-describedby', describedBy);
      this.shownDescribedBy = describedBy;
    }
    if (invalid !== this.shownInvalid) {
      this.setOrRemove('aria-invalid', invalid ? 'true' : '');
      this.shownInvalid = invalid;
    }
  }

  private setOrRemove(name: string, value: string): void {
    if (value) {
      this.field.setAttribute(name, value);
    } else {
      this.field.removeAttribute(name);
    }
  }
}

/**
 * Sits on every <form [formGroup]> by itself. When the form is sent and a field
 * shows an error, it moves the keyboard focus to the first such field (top to bottom),
 * so a screen reader reads its label and its error message.
 */
@Directive({ selector: 'form[formGroup]', host: { '(submit)': 'focusFirstError()' } })
export class FocusFirstErrorDirective {
  private readonly form = inject<ElementRef<HTMLFormElement>>(ElementRef).nativeElement;
  private readonly formGroup = inject(FormGroupDirective, { self: true });
  private readonly injector = inject(Injector);

  focusFirstError(): void {
    // The page has not shown the error messages yet: wait for the next render.
    // mixedReadWrite runs after the fields' "write" step, so aria-invalid is up to date.
    afterNextRender(
      {
        mixedReadWrite: () => {
          const first = this.form.querySelector<HTMLElement>('[aria-invalid="true"]');
          if (!first || this.formGroup.form.pending) {
            return;
          }
          // A group (e.g. star rating) is not focusable itself: focus its first button or field
          const target = first.matches(`${FIELD_SELECTOR}, button`)
            ? first
            : (first.querySelector<HTMLElement>(`${FIELD_SELECTOR}, button`) ?? first);
          target.scrollIntoView({ block: 'center' });
          target.focus({ preventScroll: true });
        },
      },
      { injector: this.injector },
    );
  }
}

/** Import this in a component that has a Reactive Form */
export const FORM_ERRORS = [FieldErrorDirective, FocusFirstErrorDirective] as const;
