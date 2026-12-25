import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { translate } from '@jsverse/transloco';

// A page that can say whether it has changes that are not saved yet
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

// Leaving a form with unsaved changes asks first (the shared pop-up look).
// "Keep editing" (Cancel) has the focus, so Enter or Escape keeps the changes.
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = async (page) => {
  // Nothing changed, or the staff member is already signed out (sign out, expired session):
  // nothing could be saved any more, so do not ask
  if (!page.hasUnsavedChanges() || !inject(AuthService).isLoggedIn()) {
    return true;
  }
  // The pop-up code loads only when it is needed (the routes file stays small)
  const { default: Swal } = await import('sweetalert2');
  const result = await Swal.fire({
    titleText: translate('admin.unsaved.title'),
    text: translate('admin.unsaved.text'),
    icon: 'warning',
    showCancelButton: true,
    focusCancel: true, // Cancel is the safe choice for Enter
    customClass: { confirmButton: 'swal2-danger' },
    confirmButtonText: translate('admin.unsaved.leave'),
    cancelButtonText: translate('admin.unsaved.stay'),
  });
  return result.isConfirmed;
};
