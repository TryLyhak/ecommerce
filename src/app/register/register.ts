import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { AuthService } from '../services/auth.service';
import { CartStore } from '../services/cart-store.service';
import { LanguageService } from '../services/language.service';
import { showMergeNotice } from '../utils/merge-notice';
import { showToast } from '../utils/toast';

// Group-level check: the two password boxes must match
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmation = group.get('password_confirmation')?.value;
  return password === confirmation ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, TranslocoPipe],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private cart = inject(CartStore);
  private language = inject(LanguageService);

  form = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.maxLength(20)]],
      // Same rule as the API: at least 8 characters, with a letter and a number
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/(?=.*\p{L})(?=.*\p{N})/u)]],
      password_confirmation: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  submitting = signal(false);
  // Our own error, as a translation key (so it follows a language switch)
  errorKey = signal('');
  // Messages from the API for each field, e.g. { email: ['The email has already been taken.'] }
  serverErrors = signal<Record<string, string[]>>({});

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
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);

        if (err.status === 422 && err.error?.errors) {
          // Validation errors from Laravel, grouped by field name
          this.serverErrors.set(err.error.errors);
        } else if (err.status === 0) {
          this.errorKey.set('common.errors.network');
        } else {
          this.errorKey.set('common.errors.generic');
        }
      },
    });
  }

  private finishSignIn(): void {
    this.submitting.set(false);
    this.router.navigateByUrl('/');
  }

  // First API message for a field, or an empty text
  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }
}
