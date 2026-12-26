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

// sweetalert2 gives the focus back 100 ms after a pop-up has closed (RESTORE_FOCUS_TIMEOUT)
const FOCUS_RETURN_MS = 100;

/**
 * Closes any pop-up and waits until it is really finished: removed from the page (after its
 * closing animation) AND the focus given back. Without this, a pop-up closed at the end of one
 * test kept working during the next test: it moved the focus away, or a new pop-up opened
 * while the old one was still closing (the flaky drawer and pop-up tests).
 * It also makes sweetalert2 forget the button it remembered: a toast that opens right after a pop-up
 * closed cancels the focus return, and the NEXT pop-up would give the focus to that old button.
 * `appeared`: a pop-up was shown during the test (it may already be gone, with its focus
 * return still waiting).
 */
export async function settlePopups(appeared = !!document.querySelector('.swal2-container')): Promise<void> {
  if (!appeared) {
    return;
  }
  // Close only a pop-up that is still there: closing again would start another focus return
  if (document.querySelector('.swal2-container')) {
    Swal.close();
    // sweetalert2 removes a closing pop-up when its closing animation sends "animationend".
    // A browser window in the background may not run that animation for seconds, so send the
    // event ourselves: sweetalert2 then finishes the close at once (its own steps, nothing faked
    // about the result). We do not test the animation here, only a clean start for the next test.
    Swal.getPopup()?.dispatchEvent(new AnimationEvent('animationend'));
    await waitUntil(() => !document.querySelector('.swal2-container'), 'the pop-up to leave the page');
  }
  // One empty pop-up, opened and closed at once: its own focus return (waited for below) uses up
  // the remembered button. No extra waiting, and nothing is left for the next test.
  void Swal.fire({ showClass: { popup: '' }, hideClass: { popup: '' } });
  Swal.close();
  await new Promise((resolve) => setTimeout(resolve, FOCUS_RETURN_MS + 20));
}

/**
 * Notices whether a pop-up appears while a test runs. Used by the shared cleanup that runs
 * after every test (src/testing/popup-cleanup.spec.ts).
 */
export function watchForPopups(): { appeared: () => boolean; stop: () => void } {
  let seen = !!document.querySelector('.swal2-container');
  // Read the ADDED nodes: a pop-up opened and closed quickly is already gone when we look
  const note = (records: MutationRecord[]) => {
    seen ||= records.some((record) =>
      Array.from(record.addedNodes).some(
        (node) => node instanceof HTMLElement && node.classList.contains('swal2-container'),
      ),
    );
  };
  const observer = new MutationObserver(note);
  observer.observe(document.body, { childList: true });
  return {
    // takeRecords(): also the changes the observer has not reported yet (it reports a bit later)
    appeared: () => {
      note(observer.takeRecords());
      return seen;
    },
    stop: () => observer.disconnect(),
  };
}

/**
 * The shared cleanup after each test: finish every pop-up the test started.
 * A toast opens a moment AFTER showToast() (it first awaits import('sweetalert2')), so a test
 * that ends at once still has its toast on the way. Wait until it is in the page before
 * we look; otherwise it opened during the NEXT test and replaced that test's
 * own toast (the flaky "signs out quietly ... short message" test).
 */
export async function finishPopups(watch: ReturnType<typeof watchForPopups>): Promise<void> {
  // Ask for sweetalert2 too: the answers come in order, so when ours arrives, a toast
  // started by the test has already been opened (no guessed waiting time)
  await import('sweetalert2');
  const appeared = watch.appeared();
  watch.stop();
  await settlePopups(appeared);
}
