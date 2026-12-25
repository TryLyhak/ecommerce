import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize, firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { pageFromUrl, valueFromUrl, writeListUrl } from '../list-url';
import Swal from 'sweetalert2';
import {
  RoleOverview,
  StaffInput,
  StaffMember,
} from '../../models/admin-staff.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminStaffService } from '../../services/admin-staff.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showDialogError } from '../../utils/dialog-error';
import { showToast } from '../../utils/toast';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { AdminFilters } from '../admin-filters/admin-filters';
import { Pagination } from '../../ui/pagination/pagination';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { scrollBehavior } from '../../utils/motion';
// A strong password: at least 10 characters, with letters and numbers (the same rule as the server)
function isStrongPassword(value: string): boolean {
  return value.length >= 10 && /\p{L}/u.test(value) && /\p{N}/u.test(value);
}

function strongPassword(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value ?? '';
  return value === '' || isStrongPassword(value) ? null : { weak: true };
}

@Component({
  selector: 'app-admin-staff',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, PluralKeyPipe, ReactiveFormsModule, FORM_ERRORS, LocalDatePipe, TranslocoPipe, AdminFilters, Pagination],
  templateUrl: './admin-staff.html',
  styleUrl: './admin-staff.css',
})
export class AdminStaff {
  private fb = inject(FormBuilder);
  private staffService = inject(AdminStaffService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.group({
    name: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(255),
    ]),
    email: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(255),
    ]),
    phone: this.fb.nonNullable.control('', [Validators.maxLength(20)]),
    password: this.fb.nonNullable.control(''),
  });

  // Signals: the template updates automatically when they change
  staff = signal<StaffMember[]>([]);
  roles = signal<RoleOverview[]>([]);
  search = signal('');
  roleFilter = signal('');
  activeFilter = signal(''); // '' = all, '1' = active, '0' = deactivated
  currentPage = signal(1);
  lastPage = signal(1);
  total = signal(0);
  loading = signal(true);
  errorMessage = signal('');

  showForm = signal(false);
  editing = signal<StaffMember | null>(null); // null = a new account
  selectedRoles = signal<string[]>([]);
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');
  serverErrors = signal<Record<string, string[]>>({});
  busyId = signal<number | null>(null);

  // Nobody can change their own roles (the server enforces this too)
  rolesLocked = computed(() => this.editing()?.is_you === true);

  hasFilters = computed(
    () => !!(this.search() || this.roleFilter() || this.activeFilter()),
  );

  // Used to ignore an old answer when the filters change quickly
  private requestNumber = 0;

  ngOnInit(): void {
    this.staffService.roles().subscribe({
      next: (roles) => this.roles.set(roles),
      error: (err) => console.error('Error loading roles:', err),
    });
    // The filters and page live in the address, so Back, a reload and a shared link keep them
    this.route.queryParamMap.subscribe((params) => {
      this.search.set(valueFromUrl(params, 'search'));
      this.roleFilter.set(valueFromUrl(params, 'role', /^[a-z0-9_-]+$/));
      this.activeFilter.set(valueFromUrl(params, 'is_active', ['1', '0']));
      this.load(pageFromUrl(params));
    });
  }

  load(page: number): void {
    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.staffService
      .list({
        search: this.search(),
        role: this.roleFilter(),
        is_active: this.activeFilter(),
        page,
      })
      .pipe(
        finalize(() => {
          if (requestNumber === this.requestNumber) {
            this.loading.set(false);
          }
        }),
      )
      .subscribe({
        next: (response) => {
          if (requestNumber !== this.requestNumber) {
            return;
          }
          this.staff.set(response.data);
          this.currentPage.set(response.meta.current_page);
          this.lastPage.set(response.meta.last_page);
          this.total.set(response.meta.total);
        },
        error: (err) => {
          if (requestNumber === this.requestNumber) {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // Any filter change starts again from page 1
  setRoleFilter(event: Event): void {
    this.roleFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  setActiveFilter(event: Event): void {
    this.activeFilter.set((event.target as HTMLSelectElement).value);
    this.writeUrl(1);
  }

  applySearch(text: string): void {
    this.search.set(text.trim());
    this.writeUrl(1);
  }

  clearFilters(searchBox: HTMLInputElement): void {
    searchBox.value = '';
    this.search.set('');
    this.roleFilter.set('');
    this.activeFilter.set('');
    this.writeUrl(1);
  }

  // A filter change only writes the address; ngOnInit's subscription then loads the list
  private writeUrl(page: number): void {
    writeListUrl(
      this.router,
      this.route,
      { search: this.search(), role: this.roleFilter(), is_active: this.activeFilter() },
      page,
      () => this.load(page),
    );
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.writeUrl(page);
  }

  // ---- The form ----

  openAdd(): void {
    this.editing.set(null);

    // A new account needs a password
    const password = this.form.controls.password;
    password.enable();
    password.setValidators([Validators.required, strongPassword]);

    this.form.reset({ name: '', email: '', phone: '', password: '' });
    this.selectedRoles.set([]);
    this.clearErrors();
    this.submitted.set(false); // a fresh form: no messages until Save is pressed
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  openEdit(member: StaffMember): void {
    this.editing.set(member);

    // Passwords are never edited here: use "Reset password"
    const password = this.form.controls.password;
    password.clearValidators();
    password.disable();

    this.form.reset({
      name: member.name,
      email: member.email,
      phone: member.phone ?? '',
      password: '',
    });
    this.selectedRoles.set(member.roles.map((role) => role.name));
    this.clearErrors();
    this.submitted.set(false); // a fresh form: no messages until Save is pressed
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editing.set(null);
    this.clearErrors();
  }

  toggleRole(name: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.selectedRoles.update((current) =>
      checked
        ? [...new Set([...current, name])]
        : current.filter((role) => role !== name),
    );
  }

  save(): void {
    this.submitted.set(true);
    this.clearErrors();

    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      return;
    }

    // At least one role (your own roles are not sent, so they are not checked)
    if (!this.rolesLocked() && this.selectedRoles().length === 0) {
      return;
    }

    this.saving.set(true);

    const editing = this.editing();
    const value = this.form.getRawValue();

    const payload: StaffInput = {
      name: value.name.trim(),
      email: value.email.trim(),
      phone: value.phone.trim() || null,
    };

    if (!this.rolesLocked()) {
      payload.roles = this.selectedRoles();
    }
    if (editing === null) {
      payload.password = value.password;
    }

    const request =
      editing === null
        ? this.staffService.create(payload)
        : this.staffService.update(editing.id, payload);

    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast(
          'success',
          translate(editing === null ? 'admin.staff.created' : 'admin.staff.updated'),
        );
        this.closeForm();
        this.load(editing === null ? 1 : this.currentPage());
        this.refreshRoles();
      },
      error: (err) => this.handleSaveError(err),
    });
  }

  // ---- Status and password ----

  toggleActive(member: StaffMember): void {
    if (this.busyId() !== null) {
      return;
    }

    const activate = !member.is_active;

    Swal.fire({
      titleText: translate(activate ? 'admin.staff.activateTitle' : 'admin.staff.deactivateTitle', {
        name: member.name,
      }),
      text: translate(activate ? 'admin.staff.activateText' : 'admin.staff.deactivateText'),
      icon: activate ? 'question' : 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: activate ? '' : 'swal2-danger' },
      confirmButtonText: translate(activate ? 'admin.common.activateConfirm' : 'admin.common.deactivateConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busyId.set(member.id);

      this.staffService
        .update(member.id, { is_active: activate })
        .pipe(finalize(() => this.busyId.set(null)))
        .subscribe({
          next: () => {
            showToast(
              'success',
              translate(activate ? 'admin.common.activated' : 'admin.common.deactivatedToast'),
            );
            this.load(this.currentPage());
          },
          // For example: "There must always be at least one active Super Administrator."
          error: (err) =>
            Swal.fire({
              icon: 'info',
              titleText: translate('admin.staff.couldNotChange'),
              text: apiErrorMessage(err),
              confirmButtonText: translate('common.ok'),
            }),
        });
    });
  }

  resetPassword(member: StaffMember): void {
    if (this.busyId() !== null) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.staff.resetTitle', { name: member.name }),
      text: translate('admin.staff.resetText'),
      input: 'password',
      inputLabel: `${translate('admin.staff.newPasswordLabel')} ${translate('admin.common.requiredMark')}`,
      inputAttributes: { autocapitalize: 'off', autocomplete: 'new-password' },
      showCancelButton: true,
      confirmButtonText: translate('admin.staff.resetPassword'),
      cancelButtonText: translate('common.cancel'),
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      // The request runs inside the prompt, so the server's answer is shown there
      preConfirm: async (password: string) => {
        if (!isStrongPassword(password)) {
          showDialogError(translate('admin.staff.weakPassword'));
          return false;
        }

        try {
          await firstValueFrom(
            this.staffService.resetPassword(member.id, password),
          );
          return true;
        } catch (err) {
          showDialogError(apiErrorMessage(err));
          return false;
        }
      },
    }).then((result) => {
      if (result.isConfirmed) {
        showToast('success', translate('admin.staff.passwordReset'));
      }
    });
  }

  // ---- Helpers ----

  private refreshRoles(): void {
    this.staffService
      .roles()
      .subscribe({ next: (roles) => this.roles.set(roles) });
  }

  private handleSaveError(err: unknown): void {
    if (
      err instanceof HttpErrorResponse &&
      err.status === 422 &&
      err.error?.errors
    ) {
      // Validation errors from Laravel, grouped by field name
      this.serverErrors.set(err.error.errors);
      this.formError.set(translate('admin.common.checkFields'));
    } else {
      this.formError.set(apiErrorMessage(err));
    }
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  private clearErrors(): void {
    this.formError.set('');
    this.serverErrors.set({});
  }

  // The message to show under a field (the server's message first, then our own checks)
  errorFor(name: string): string {
    const server = this.serverErrors()[name]?.[0];
    if (server) {
      return server;
    }

    const control = this.form.get(name);
    if (!control || !(control.touched || this.submitted()) || !control.errors) {
      return '';
    }

    const errors = control.errors;
    // Our own messages are translated; the template calls this on every render
    if (errors['required']) return translate('admin.common.required');
    if (errors['email']) return translate('admin.common.invalidEmail');
    if (errors['weak']) return translate('admin.staff.weakPassword');
    if (errors['maxlength']) return translate('admin.common.tooLong');
    return translate('admin.common.checkValue');
  }

  // The message to show under the roles (the server's keys can be "roles" or "roles.0")
  rolesProblem(): string {
    for (const [key, messages] of Object.entries(this.serverErrors())) {
      if (key === 'roles' || key.startsWith('roles.')) {
        return messages[0];
      }
    }

    return this.submitted() &&
      !this.rolesLocked() &&
      this.selectedRoles().length === 0
      ? translate('admin.staff.chooseRole')
      : '';
  }
}
