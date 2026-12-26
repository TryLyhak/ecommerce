import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AuthService, ProfileLoadError } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { PostSignIn } from '../services/post-sign-in.service';
import { LanguageService } from '../services/language.service';
import { showMergeNotice } from '../utils/merge-notice';
import { showToast } from '../utils/toast';
import { newPasswordValidators, passwordsMatch } from '../utils/password-rules';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { ErrorSummary, FieldProblem } from '../ui/error-summary/error-summary';

// The id of each field in the page (the error summary links to them)
const FIELD_IDS: Record<string, string> = {
  name: 'register-name',
  email: 'register-email',
  phone: 'register-phone',
  password: 'register-password',
  password_confirmation: 'register-confirm',
};

// The look of this page is shared by the 4 sign-in pages: src/app/ui/auth-page.css
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe, ErrorSummary],
  templateUrl: './register.html',
  styleUrl: '../ui/auth-page.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private postSignIn = inject(PostSignIn);
  private cart = inject(CartStore);
  private language = inject(LanguageService);

  form = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.maxLength(20)]],
      // Same rule as the API: at least 8 characters, with a letter and a number
      password: ['', newPasswordValidators], // 8+ characters, a letter and a number (like the API)
      password_confirmation: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  submitting = signal(false);
  // Our own error, as a translation key (so it follows a language switch)
  errorKey = signal('');
  // Messages from the API for each field, e.g. { email: ['The email has already been taken.'] }
  serverErrors = signal<Record<string, string[]>>({});
  // The same problems as under the fields, listed above the form (each one links to its field)
  problems = signal<FieldProblem[]>([]);

  // Where to go after signing in (checked by PostSignIn before it is used).
  // Also passed on to the "Create account" / "Sign in" link, so it is not lost.
  // (A signed-in user never sees this page: guestGuard sends them on.)
  readonly returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      this.problems.set(this.findProblems());
      return;
    }

    this.problems.set([]);
    this.submitting.set(true);
    this.errorKey.set('');
    this.serverErrors.set({});

    const { phone, ...rest } = this.form.getRawValue();

    // Send the phone number only when the customer typed one
    const base = { ...rest, language: this.language.lang() }; // the new account keeps the chosen language
    const payload = phone.trim() ? { ...base, phone: phone.trim() } : base;

    this.auth.register(payload).subscribe({
      next: () => {
        // Move a visitor's browser cart into the new account, then go home
        this.cart.syncAfterSignIn().subscribe({
          next: (result) => {
            showMergeNotice(result);
            this.finishSignIn();
          },
          error: () => {
            showToast('warning', translate('auth.register.mergeFailed'));
            this.cart.refresh().subscribe();
            this.finishSignIn();
          },
        });
      },
      error: (err: HttpErrorResponse | ProfileLoadError) => {
        this.submitting.set(false);
        if (err instanceof ProfileLoadError) {
          // The account exists, but the visitor is not signed in: say so, and point to "Sign in"
          this.errorKey.set('auth.register.profileFailed');
          return;
        }

        if (err.status === 422 && err.error?.errors) {
          // Validation errors from Laravel, grouped by field name
          this.serverErrors.set(err.error.errors);
          this.problems.set(
            Object.entries(err.error.errors as Record<string, string[]>)
              .filter(([name]) => FIELD_IDS[name])
              .map(([name, messages]) => ({ fieldId: FIELD_IDS[name], message: messages[0] })),
          );
        } else if (err.status === 0) {
          this.errorKey.set('common.errors.network');
        } else {
          this.errorKey.set('common.errors.generic');
        }
      },
    });
  }

  // The wrong fields, in page order, with the message shown under each one
  private findProblems(): FieldProblem[] {
    const { name, email, phone, password } = this.form.controls;
    const problems: FieldProblem[] = [];
    if (name.invalid) {
      problems.push({ fieldId: FIELD_IDS['name'], message: translate('auth.register.errors.name') });
    }
    if (email.invalid) {
      problems.push({ fieldId: FIELD_IDS['email'], message: translate('auth.errors.email') });
    }
    if (phone.invalid) {
      problems.push({ fieldId: FIELD_IDS['phone'], message: translate('auth.register.errors.phoneTooLong') });
    }
    if (password.invalid) {
      problems.push({ fieldId: FIELD_IDS['password'], message: translate('auth.register.errors.passwordMin') });
    }
    if (this.form.hasError('passwordMismatch')) {
      problems.push({ fieldId: FIELD_IDS['password_confirmation'], message: translate('auth.register.errors.mismatch') });
    }
    return problems;
  }

  private finishSignIn(): void {
    this.submitting.set(false);
    this.postSignIn.finish(this.returnUrl);
  }

  // First API message for a field, or an empty text
  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }
}
