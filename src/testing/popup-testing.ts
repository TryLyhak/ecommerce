import { TestBed } from '@angular/core/testing';
import { TranslocoService } from '@jsverse/transloco';
import Swal from 'sweetalert2';

/**
 * Helpers for tests of sweetalert2 pop-ups that use Transloco's translate() function.
 *
 * 1. translate() works only once a TranslocoService exists. A test that only configures
 *    TestBed never creates one, so it worked only when an EARLIER test file had (the files
 *    run in random order). startTranslations() creates it for this test.
 * 2. Instead of waiting a fixed time (too short on a busy computer), waitUntil() checks
 *    again and again until the pop-up is really ready.
 */
export function startTranslations(): void {
  TestBed.inject(TranslocoService);
}

// Checks every 5 ms until check() is true; fails the test with a clear message after `timeout` ms
export async function waitUntil(check: () => boolean, what: string, timeout = 3000): Promise<void> {
  const end = Date.now() + timeout;
  while (!check()) {
    if (Date.now() > end) {
      throw new Error(`Waited ${timeout} ms for: ${what}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

// The pop-up is open AND filled in: its texts are written just after it opens (didOpen),
// so we wait until the element with this id has some text
export function popupOpen(textId: string): Promise<void> {
  return waitUntil(
    () => Swal.isVisible() && !!document.getElementById(textId)?.textContent?.trim(),
    `the pop-up text #${textId}`,
  );
}

// Presses the confirm button, then waits until sweetalert2 has answered:
// a (new) error message shows inside the pop-up, or the pop-up closed.
// The old message is cleared first, so a message from an earlier try does not count.
export async function confirmAndWait(): Promise<void> {
  Swal.resetValidationMessage();
  Swal.clickConfirm();
  await waitUntil(() => {
    const message = Swal.getValidationMessage();
    const messageShown = !!message && message.style.display !== 'none' && !!message.textContent;
    return !Swal.isVisible() || messageShown;
  }, 'the pop-up to show an error or to close');
}
