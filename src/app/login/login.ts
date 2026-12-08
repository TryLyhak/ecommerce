import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { showMergeNotice } from '../utils/merge-notice';
import { showToast } from '../utils/toast';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, TranslocoPipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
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

  ngOnInit(): void {
    // Someone who is already signed in has no reason to see this page
    if (this.auth.isLoggedIn()) {
      this.router.navigateByUrl('/');
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      return;
    }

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
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.showError(err);
      },
    });
  }

  private finishSignIn(): void {
    this.submitting.set(false);
    this.router.navigateByUrl('/');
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
