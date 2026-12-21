import Swal from 'sweetalert2';
import { translate } from '@jsverse/transloco';

/** How long a normal toast stays (an error stays until it is closed) */
export const TOAST_TIME_MS = 2500;

// A small message in the top-right corner.
// - success / info / warning close after 2.5 seconds, but wait while the mouse is on it
//   or the keyboard focus is inside it, so there is time to read it.
// - error stays until the close button (×) is pressed.
// Screen readers read it out: sweetalert2 gives a toast role="alert".
export function showToast(
  icon: 'success' | 'error' | 'info' | 'warning',
  title: string,
): void {
  const staysOpen = icon === 'error';

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon,
    title,
    showConfirmButton: false,
    showCloseButton: true,
    closeButtonAriaLabel: translate('common.close'),
    timer: staysOpen ? undefined : TOAST_TIME_MS,
    timerProgressBar: !staysOpen,
    didOpen: (toast) => {
      if (staysOpen) {
        return;
      }
      // Pause the countdown while it is being read
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
      toast.addEventListener('focusin', Swal.stopTimer);
      toast.addEventListener('focusout', Swal.resumeTimer);
    },
  });
}
