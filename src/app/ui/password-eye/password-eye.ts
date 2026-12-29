import { Component, input, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// The eye button inside a password box: shows or hides what was typed.
// Put it right after the input, inside a .ui-field (the look is in src/ui.css):
//   <input #password type="password" ... />
//   <app-password-eye [field]="password" />
@Component({
  selector: 'app-password-eye',
  imports: [TranslocoPipe],
  template: `
    <button
      type="button"
      [attr.aria-label]="(shown() ? 'auth.hidePassword' : 'auth.showPassword') | transloco"
      [attr.aria-controls]="field().id"
      (click)="toggle()"
    >
      <i class="bi" [class.bi-eye]="!shown()" [class.bi-eye-slash]="shown()" aria-hidden="true"></i>
    </button>
  `,
})
export class PasswordEye {
  readonly field = input.required<HTMLInputElement>();
  readonly shown = signal(false);

  toggle(): void {
    this.shown.update((shown) => !shown);
    this.field().type = this.shown() ? 'text' : 'password';
  }
}
