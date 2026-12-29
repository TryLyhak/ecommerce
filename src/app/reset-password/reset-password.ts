import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { apiErrorMessage } from '../utils/api-error';
import { newPasswordValidators, passwordsMatch } from '../utils/password-rules';
import { showToast } from '../utils/toast';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { ErrorSummary, FieldProblem } from '../ui/error-summary/error-summary';
import { PasswordEye } from '../ui/password-eye/password-eye';

// The page the emailed link opens: /reset-password?token=...&email=...
// The customer chooses a new password; the API checks the token (60 minutes, works once).
// The look of this page is shared by the 4 sign-in pages: src/app/ui/auth-page.css
@Component({
  selector: 'app-reset-password',
  imports: [PasswordEye, ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe, ErrorSummary],
  templateUrl: './reset-password.html',
  styleUrl: '../ui/auth-page.css',
})
export class ResetPassword {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Read once from the link
  readonly token = this.route.snapshot.queryParamMap.get('token') ?? '';
  readonly email = this.route.snapshot.queryParamMap.get('email') ?? '';

  // A link without its token or email cannot work (e.g. cut off when copied)
  readonly linkComplete = this.token !== '' && this.email !== '';

  form = this.fb.nonNullable.group(
    {
      password: ['', newPasswordValidators], // 8+ characters, a letter and a number (like the API)
      password_confirmation: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  submitting = signal(false);
  formError = signal('');
  // True when the API says the link is wrong, expired or already used
  linkExpired = signal(false);
  serverErrors = signal<Record<string, string[]>>({});
  // The same problems as under the fields, listed above the form (each one links to its field)
  problems = signal<FieldProblem[]>([]);

  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.problems.set(this.findProblems());
      return;
    }

    this.problems.set([]);
    this.submitting.set(true);
    this.formError.set('');
    this.serverErrors.set({});

    this.auth
      .resetPassword({ token: this.token, email: this.email, ...this.form.getRawValue() })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (response) => {
          // Every device was signed out: sign in again with the new password
          if (this.auth.isLoggedIn()) {
            this.auth.clearSession();
          }
          showToast('success', response.message);
          this.router.navigateByUrl('/login');
        },
        error: (err: unknown) => this.showError(err),
      });
  }

  // The wrong fields, in page order, with the message shown under each one
  private findProblems(): FieldProblem[] {
    const problems: FieldProblem[] = [];
    if (this.form.controls.password.invalid) {
      problems.push({ fieldId: 'reset-password', message: translate('auth.register.errors.passwordMin') });
    }
    if (this.form.controls.password_confirmation.hasError('required')) {
      problems.push({ fieldId: 'reset-confirm', message: translate('auth.register.errors.confirmRequired') });
    } else if (this.form.hasError('passwordMismatch')) {
      problems.push({ fieldId: 'reset-confirm', message: translate('auth.register.errors.mismatch') });
    }
    return problems;
  }

  private showError(err: unknown): void {
    const errors = err instanceof HttpErrorResponse && err.status === 422 ? err.error?.errors : null;

    if (errors?.token || errors?.email) {
      // The link itself is the problem: offer a new one
      this.linkExpired.set(true);
      this.formError.set(errors.token?.[0] ?? errors.email?.[0]);
    } else if (errors) {
      this.serverErrors.set(errors); // e.g. the password rule, under the field
      if (errors.password?.[0]) {
        this.problems.set([{ fieldId: 'reset-password', message: errors.password[0] }]);
      }
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }
}
