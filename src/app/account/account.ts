import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { apiErrorMessage } from '../utils/api-error';
import { showToast } from '../utils/toast';
import { newPasswordValidators, passwordsMatch } from '../utils/password-rules';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { FORM_ERRORS } from '../directives/field-error.directive';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { FormFocus } from '../utils/form-focus';
import { PasswordEye } from '../ui/password-eye/password-eye';

@Component({
  selector: 'app-account',
  imports: [PasswordEye, ReactiveFormsModule, FORM_ERRORS, RouterLink, TranslocoPipe, PageHeader, Breadcrumbs, EmptyState],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  readonly loading = signal(false);
  readonly loadError = signal('');
  readonly editing = signal(false);
  readonly saving = signal(false);
  readonly formError = signal('');
  readonly serverErrors = signal<Record<string, string[]>>({});

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(255)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    phone: ['', [Validators.pattern(/^\+?[0-9 \-]{8,20}$/)]],
    // Needed only when the email changes (the field is shown then)
    currentPassword: [''],
  });

  // The email in the form as a signal, to show or hide the "Current password" field
  private readonly emailValue = toSignal(this.form.controls.email.valueChanges, { initialValue: '' });

  // "Dara@Mail.com " and "dara@mail.com" are the same address (the API compares them the same way)
  readonly emailChanged = computed(() => {
    const saved = this.auth.user()?.email ?? '';
    return this.editing() && this.emailValue().trim().toLowerCase() !== saved.toLowerCase();
  });

  // ---- Change password (PATCH /auth/password) ----
  readonly changingPassword = signal(false); // the form is open
  readonly savingPassword = signal(false);
  readonly passwordFormError = signal('');
  readonly passwordServerErrors = signal<Record<string, string[]>>({});

  readonly passwordForm = this.fb.nonNullable.group(
    {
      current_password: ['', [Validators.required]],
      password: ['', newPasswordValidators], // 8+ characters, a letter and a number (like the API)
      password_confirmation: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  ngOnInit(): void {
    if (!this.auth.user()) {
      this.loadProfile();
    }
  }

  loadProfile(): void {
    this.loading.set(true);
    this.loadError.set('');

    this.auth
      .loadCurrentUser()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        error: (err) => this.loadError.set(apiErrorMessage(err)),
      });
  }

  goBack(): void {
    const navigationId = history.state?.navigationId;

    if (typeof navigationId === 'number' && navigationId > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/');
  }

  // Move the keyboard focus into each form when it opens, and back to its button when it closes
  private profileFocus = new FormFocus();
  private passwordFocus = new FormFocus();

  startEditing(): void {
    const user = this.auth.user();
    if (!user) {
      return;
    }

    this.form.reset({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      currentPassword: '',
    });
    this.clearFormErrors();
    this.editing.set(true);
    this.profileFocus.opened('#profile-name', '#edit-profile-button');
  }

  cancelEditing(): void {
    this.editing.set(false);
    this.profileFocus.closed();
    this.clearFormErrors();
  }

  saveProfile(): void {
    const emailChanged = this.emailChanged();
    if (this.form.invalid || (emailChanged && !this.form.controls.currentPassword.value)) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.clearFormErrors();
    const value = this.form.getRawValue();

    this.auth
      .updateProfile({
        name: value.name.trim(),
        email: value.email.trim(),
        phone: value.phone.trim() || null,
        // Sent only with a new email; the server checks it and never saves it
        ...(emailChanged ? { current_password: value.currentPassword } : {}),
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.editing.set(false);
          this.profileFocus.closed();
          showToast('success', translate('account.updated'));
        },
        error: (err) => this.handleUpdateError(err),
      });
  }

  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
  }

  startChangingPassword(): void {
    this.passwordForm.reset();
    this.passwordFormError.set('');
    this.passwordServerErrors.set({});
    this.changingPassword.set(true);
    this.passwordFocus.opened('#pw-current', '#change-password-button');
  }

  cancelChangingPassword(): void {
    this.changingPassword.set(false);
    this.passwordFocus.closed();
    this.passwordForm.reset(); // never keep typed passwords around
  }

  passwordServerError(field: string): string {
    return this.passwordServerErrors()[field]?.[0] ?? '';
  }

  savePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.savingPassword.set(true);
    this.passwordFormError.set('');
    this.passwordServerErrors.set({});

    this.auth
      .changePassword(this.passwordForm.getRawValue())
      .pipe(finalize(() => this.savingPassword.set(false)))
      .subscribe({
        next: (response) => {
          // This device stays signed in; the API signed out the others
          this.cancelChangingPassword();
          showToast('success', response.message);
        },
        error: (err: unknown) => {
          if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
            this.passwordServerErrors.set(err.error.errors); // e.g. "The current password is not correct."
          } else {
            this.passwordFormError.set(apiErrorMessage(err));
          }
        },
      });
  }

  private handleUpdateError(err: unknown): void {
    if (
      err instanceof HttpErrorResponse &&
      err.status === 422 &&
      err.error?.errors
    ) {
      this.serverErrors.set(err.error.errors);
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }

  private clearFormErrors(): void {
    this.formError.set('');
    this.serverErrors.set({});
  }
}
