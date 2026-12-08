import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { apiErrorMessage } from '../utils/api-error';
import { showToast } from '../utils/toast';
import { TranslocoPipe, translate } from '@jsverse/transloco';

@Component({
  selector: 'app-account',
  imports: [ReactiveFormsModule, RouterLink, TranslocoPipe],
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
  });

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

  startEditing(): void {
    const user = this.auth.user();
    if (!user) {
      return;
    }

    this.form.reset({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
    });
    this.clearFormErrors();
    this.editing.set(true);
  }

  cancelEditing(): void {
    this.editing.set(false);
    this.clearFormErrors();
  }

  saveProfile(): void {
    if (this.form.invalid) {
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
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.editing.set(false);
          showToast('success', translate('account.updated'));
        },
        error: (err) => this.handleUpdateError(err),
      });
  }

  serverError(field: string): string {
    return this.serverErrors()[field]?.[0] ?? '';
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
