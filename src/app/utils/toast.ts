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
  // Read the text now (the language could change while sweetalert2 downloads)
  const closeLabel = translate('common.close');

  // sweetalert2 (about 76 kB) is downloaded the first time a toast opens, not when the shop starts.
  // The browser keeps it after that, so later toasts open at once.
  void import('sweetalert2').then(({ default: Swal }) =>
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon,
      titleText: title,
      showConfirmButton: false,
      showCloseButton: true,
      closeButtonAriaLabel: closeLabel,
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
    }),
  ).catch((error: unknown) => console.error('The message box could not be loaded', error));
}
