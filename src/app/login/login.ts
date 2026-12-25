import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AuthService, ProfileLoadError } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { PostSignIn } from '../services/post-sign-in.service';
import { showMergeNotice } from '../utils/merge-notice';
import { showToast } from '../utils/toast';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { ErrorSummary, FieldProblem } from '../ui/error-summary/error-summary';

// The look of this page is shared by the 4 sign-in pages: src/app/ui/auth-page.css
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe, ErrorSummary],
  templateUrl: './login.html',
  styleUrl: '../ui/auth-page.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private postSignIn = inject(PostSignIn);
  private cart = inject(CartStore);

  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  submitting = signal(false);
  // Our own error, as a translation key (so it follows a language switch)
  errorKey = signal('');
  // An error text sent by the API, shown as it is
  serverMessage = signal('');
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
    this.serverMessage.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        // Move a visitor's browser cart into the account cart, then go home
        this.cart.syncAfterSignIn().subscribe({
          next: (result) => {
            showMergeNotice(result);
            this.finishSignIn();
          },
          error: () => {
            // Signed in, but the merge failed: the browser cart is kept, so nothing is lost
            showToast('warning', translate('auth.login.mergeFailed'));
            this.cart.refresh().subscribe();
            this.finishSignIn();
          },
        });
      },
      error: (err: HttpErrorResponse | ProfileLoadError) => {
        this.submitting.set(false);
        if (err instanceof ProfileLoadError) {
          this.errorKey.set('auth.login.profileFailed'); // not signed in: say so clearly
          return;
        }
        this.showError(err);
      },
    });
  }

  // The wrong fields, in page order, with the message shown under each one
  private findProblems(): FieldProblem[] {
    const { email, password } = this.form.controls;
    const problems: FieldProblem[] = [];
    if (email.invalid) {
      problems.push({ fieldId: 'login-email', message: translate('auth.errors.email') });
    }
    if (password.invalid) {
      problems.push({ fieldId: 'login-password', message: translate('auth.errors.password') });
    }
    return problems;
  }

  private finishSignIn(): void {
    this.submitting.set(false);
    this.postSignIn.finish(this.returnUrl);
  }

  // Turns an API error into a friendly message
  private showError(err: HttpErrorResponse): void {
    switch (err.status) {
      case 0:
        this.errorKey.set('common.errors.network');
        break;
      case 401:
      case 403:
        // e.g. wrong password or a disabled account: the server explains it
        if (err.error?.message) {
          this.serverMessage.set(err.error.message);
        } else {
          this.errorKey.set('auth.login.failed');
        }
        break;
      case 422:
        this.errorKey.set('auth.login.checkCredentials');
        break;
      case 429:
        this.errorKey.set('common.errors.tooMany');
        break;
      default:
        this.errorKey.set('common.errors.generic');
    }
  }
}
