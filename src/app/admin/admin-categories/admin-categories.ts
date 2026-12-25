import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import {
  AdminCategory,
  AdminCategoryInput,
} from '../../models/admin-category.model';
import { AdminCategoryService } from '../../services/admin-category.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { LocalizedPipe } from '../../pipes/localized.pipe';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { scrollBehavior } from '../../utils/motion';

// The position must be a whole number
function wholeNumber(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  return value === null || value === '' || Number.isInteger(value)
    ? null
    : { whole: true };
}

@Component({
  selector: 'app-admin-categories',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, ReactiveFormsModule, FORM_ERRORS, NgTemplateOutlet, TranslocoPipe, LocalizedPipe],
  templateUrl: './admin-categories.html',
  styleUrl: './admin-categories.css',
})
export class AdminCategories {
  private fb = inject(FormBuilder);
  private categoryService = inject(AdminCategoryService);
  private auth = inject(AuthService);

  // What this person may do (the API checks every action again)
  readonly canCreate = computed(() =>
    this.auth.hasPermission('categories.create'),
  );
  readonly canUpdate = computed(() =>
    this.auth.hasPermission('categories.update'),
  );
  readonly canDelete = computed(() =>
    this.auth.hasPermission('categories.delete'),
  );

  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.group({
    name: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(255),
    ]),
    name_km: this.fb.nonNullable.control('', [Validators.maxLength(255)]),
    slug: this.fb.nonNullable.control('', [
      Validators.maxLength(255),
      Validators.pattern(/^[A-Za-z0-9_-]*$/),
    ]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(2000)]),
    parent_id: new FormControl<number | null>(null),
    sort_order: new FormControl<number | null>(null, [
      Validators.min(0),
      Validators.max(100000),
      wholeNumber,
    ]),
    is_active: this.fb.nonNullable.control(true),
  });

  // Signals: the template updates automatically when they change
  categories = signal<AdminCategory[]>([]); // the top-level categories, each with its children
  loading = signal(true);
  loadError = signal('');
  showForm = signal(false);
  editingId = signal<number | null>(null); // null = a new category
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');
  serverErrors = signal<Record<string, string[]>>({});
  busyId = signal<number | null>(null); // the category whose change is being sent

  // The categories that can be chosen as a parent: top-level ones, never the category being edited
  parentOptions = computed(() =>
    this.categories().filter((category) => category.id !== this.editingId()),
  );

  // True when the category being edited has sub-categories (so it must stay top-level)
  editingHasChildren = computed(() => {
    const id = this.editingId();
    const category = this.categories().find((item) => item.id === id);
    return !!category && (category.children?.length ?? 0) > 0;
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.loadError.set('');

    this.categoryService
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (categories) => this.categories.set(categories),
        error: (err) => this.loadError.set(apiErrorMessage(err)),
      });
  }

  // Open the empty form (with a parent already chosen when adding a sub-category)
  openAdd(parentId: number | null): void {
    this.editingId.set(null);
    this.form.controls.parent_id.enable();
    this.form.reset({
      name: '',
      name_km: '',
      slug: '',
      description: '',
      parent_id: parentId,
      sort_order: null,
      is_active: true,
    });
    this.clearErrors();
    this.submitted.set(false); // a fresh form: no messages until Save is pressed
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  // Open the form filled with an existing category
  openEdit(category: AdminCategory): void {
    this.editingId.set(category.id);

    // A category that has sub-categories must stay top-level, so its parent menu is switched off
    if ((category.children?.length ?? 0) > 0) {
      this.form.controls.parent_id.disable();
    } else {
      this.form.controls.parent_id.enable();
    }

    this.form.reset({
      name: category.name,
      name_km: category.name_km ?? '',
      slug: category.slug,
      description: category.description ?? '',
      parent_id: category.parent_id,
      sort_order: category.sort_order,
      is_active: category.is_active,
    });
    this.clearErrors();
    this.submitted.set(false); // a fresh form: no messages until Save is pressed
    this.showForm.set(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() }); // a jump when "reduce motion" is on
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.clearErrors();
  }

  save(): void {
    this.submitted.set(true);
    this.clearErrors();

    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every field error at once
      return;
    }

    this.saving.set(true);

    const id = this.editingId();
    const payload = this.buildPayload();
    const request =
      id === null
        ? this.categoryService.create(payload)
        : this.categoryService.update(id, payload);

    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast(
          'success',
          translate(id === null ? 'admin.categories.created' : 'admin.categories.updated'),
        );
        this.closeForm();
        this.load();
      },
      error: (err) => this.handleSaveError(err),
    });
  }

  // What is sent to the API
  private buildPayload(): AdminCategoryInput {
    const value = this.form.getRawValue();
    const text = (input: string) => input.trim() || null;
    const slug = value.slug.trim();

    const payload: AdminCategoryInput = {
      name: value.name.trim(),
      name_km: text(value.name_km),
      description: text(value.description),
      is_active: value.is_active,
      // An empty slug is left out: the server builds it (new) or keeps it (edit)
      ...(slug ? { slug } : {}),
      // An empty position on a new category puts it last
      ...(value.sort_order !== null ? { sort_order: value.sort_order } : {}),
    };

    // A category with sub-categories cannot change parent, so its parent is not sent
    if (this.form.controls.parent_id.enabled) {
      payload.parent_id = value.parent_id;
    }

    return payload;
  }

  // Switch a category on or off
  setActive(category: AdminCategory, active: boolean): void {
    if (this.busyId() !== null) {
      return;
    }

    if (active) {
      this.sendActive(category, true);
      return;
    }

    // Switching off changes the shop menu, so explain what happens first
    Swal.fire({
      titleText: translate('admin.categories.switchOffTitle', { name: category.name }),
      text: translate(
        (category.children?.length ?? 0) > 0
          ? 'admin.categories.switchOffTextChildren'
          : 'admin.categories.switchOffText',
      ),
      icon: 'question',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      confirmButtonText: translate('admin.categories.switchOffConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendActive(category, false);
      }
    });
  }

  private sendActive(category: AdminCategory, active: boolean): void {
    this.busyId.set(category.id);

    this.categoryService
      .update(category.id, { is_active: active })
      .pipe(finalize(() => this.busyId.set(null)))
      .subscribe({
        next: () => {
          showToast(
            'success',
            translate(active ? 'admin.categories.switchedOn' : 'admin.categories.switchedOff'),
          );
          this.load();
        },
        error: (err) => showToast('error', apiErrorMessage(err)),
      });
  }

  // Delete for good (the server refuses if the category still has products or sub-categories)
  deleteCategory(category: AdminCategory): void {
    if (this.busyId() !== null) {
      return;
    }

    Swal.fire({
      titleText: translate('admin.categories.deleteTitle'),
      text: translate('admin.categories.deleteText', { name: category.name }),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('admin.common.keepIt'),
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busyId.set(category.id);

      this.categoryService
        .remove(category.id)
        .pipe(finalize(() => this.busyId.set(null)))
        .subscribe({
          next: () => {
            showToast('success', translate('admin.categories.deleted'));
            this.load();
          },
          // The server explains why, for example "This category has 2 product(s). Move them..."
          error: (err) =>
            Swal.fire({
              icon: 'info',
              titleText: translate('admin.products.couldNotDelete'),
              text: apiErrorMessage(err),
              confirmButtonText: translate('common.ok'),
            }),
        });
    });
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

    // The template calls this on every render, so the message follows a language switch
    const errors = control.errors;
    if (errors['required']) return translate('admin.common.required');
    if (errors['whole']) return translate('admin.common.wholeNumber');
    if (errors['min']) return translate('admin.common.negative');
    if (errors['max']) return translate('admin.common.tooHigh');
    if (errors['maxlength']) return translate('admin.common.tooLong');
    if (errors['pattern']) return translate('admin.common.slugPattern');
    return translate('admin.common.checkValue');
  }
}
