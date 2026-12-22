import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { apiErrorMessage } from '../utils/api-error';
import { FORM_ERRORS } from '../directives/field-error.directive';

// "Forgot password?": the customer types their email and the API sends a reset link.
// The API gives the same answer whether or not the email has an account, so this page
// always shows that same message (it never says "this email does not exist").
// The look of this page is shared by the 4 sign-in pages: src/app/ui/auth-page.css
@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe],
  templateUrl: './forgot-password.html',
  styleUrl: '../ui/auth-page.css',
})
export class ForgotPassword {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
  });

  submitting = signal(false);
  // The API's answer after sending (already in the customer's language)
  sentMessage = signal('');
  // An error from the API: under the field (422) or above the button (others)
  emailError = signal('');
  formError = signal('');

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.emailError.set('');
    this.formError.set('');

    this.auth
      .forgotPassword(this.form.getRawValue().email.trim())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (response) => this.sentMessage.set(response.message),
        error: (err: unknown) => {
          const fieldError = err instanceof HttpErrorResponse && err.status === 422 ? err.error?.errors?.email?.[0] : '';
          if (fieldError) {
            this.emailError.set(fieldError);
          } else {
            this.formError.set(apiErrorMessage(err)); // e.g. too many requests, or no connection
          }
        },
      });
  }

  // "Send again" / "use another email": back to the form
  startOver(): void {
    this.sentMessage.set('');
  }
}
