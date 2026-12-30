import { Component, inject, signal, viewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { apiErrorMessage } from '../utils/api-error';
import { newPasswordValidators, passwordsMatch } from '../utils/password-rules';
import { showToast } from '../utils/toast';
import { FORM_ERRORS, FocusFirstErrorDirective } from '../directives/field-error.directive';
import { PasswordEye } from '../ui/password-eye/password-eye';

// The page the emailed link opens: /reset-password?token=...&email=...
// The customer chooses a new password; the API checks the token (60 minutes, works once).
// The look of this page is shared by the 4 sign-in pages: src/app/ui/auth-page.css
@Component({
  selector: 'app-reset-password',
  imports: [PasswordEye, ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe],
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
  private errorFocus = viewChild(FocusFirstErrorDirective);

  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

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

  private showError(err: unknown): void {
    const errors = err instanceof HttpErrorResponse && err.status === 422 ? err.error?.errors : null;

    if (errors?.token || errors?.email) {
      // The link itself is the problem: offer a new one
      this.linkExpired.set(true);
      this.formError.set(errors.token?.[0] ?? errors.email?.[0]);
    } else if (errors) {
      this.serverErrors.set(errors); // e.g. the password rule, under the field
      this.errorFocus()?.focusFirstError();
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }
}
