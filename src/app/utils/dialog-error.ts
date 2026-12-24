import { translate } from '@jsverse/transloco';
import Swal from 'sweetalert2';
import { escapeHtml } from './safe-text';

/**
 * Shows an error inside an open SweetAlert dialog that has its own fields (html: '...').
 * SweetAlert links its message only to its built-in input, so for our own fields we:
 *  - mark the wrong field with aria-invalid and link the message with aria-describedby,
 *  - put the keyboard focus on it, so a screen reader reads its label and the error.
 * Without a fieldId (e.g. an error from the server) only the message is shown.
 * sweetalert2 reads the message as HTML, so it is escaped first: a server message that repeats
 * something a person typed can never become HTML or run code. Use this, not Swal.showValidationMessage.
 */
export function showDialogError(message: string, fieldId?: string): void {
  Swal.showValidationMessage(escapeHtml(message));

  const popup = Swal.getPopup();
  // A field marked by an earlier try is not wrong any more. sweetalert2's own input (#swal2-input)
  // was just marked by showValidationMessage itself, so it keeps its mark.
  popup?.querySelectorAll('[aria-invalid="true"]:not(#swal2-input)').forEach((old) => {
    old.removeAttribute('aria-invalid');
    old.removeAttribute('aria-describedby');
  });

  const field = fieldId ? popup?.querySelector<HTMLElement>(`#${fieldId}`) : null;
  const messageBox = Swal.getValidationMessage();
  if (field && messageBox?.id) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', messageBox.id);
    field.focus();
  }
}

/**
 * Writes "(required)" into every [data-required-mark] span of the open dialog
 * (the dialog's HTML is built as a string, so the words are put in afterwards as plain text).
 */
export function fillRequiredMarks(): void {
  Swal.getPopup()
    ?.querySelectorAll<HTMLElement>('[data-required-mark]')
    .forEach((mark) => (mark.textContent = translate('admin.common.requiredMark')));
}
