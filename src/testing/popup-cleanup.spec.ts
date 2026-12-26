import Swal from 'sweetalert2';
import { TestBed } from '@angular/core/testing';
import { showToast } from '../app/utils/toast';
import { translocoTesting } from './transloco-testing';
import { finishPopups, settlePopups, startTranslations, waitUntil, watchForPopups } from './popup-testing';

// SHARED CLEANUP for every test of the app (a top-level afterEach applies to all specs):
// when a sweetalert2 pop-up appeared during a test, wait until it is completely finished
// before the next test starts. See settlePopups() and finishPopups() for the causes.
let popupWatch: ReturnType<typeof watchForPopups> | null = null;

// Load sweetalert2 once before the first test, so a toast never waits for a download
beforeAll(async () => {
  await import('sweetalert2');
});

beforeEach(() => {
  popupWatch = watchForPopups();
});

afterEach(async () => {
  if (popupWatch) {
    await finishPopups(popupWatch);
    popupWatch = null;
  }
});

// The fix, shown with two buttons
describe('Pop-up cleanup between tests', () => {
  let before: HTMLButtonElement;
  let other: HTMLButtonElement;

  // Opens a pop-up while `before` has the focus (no animation, to keep the test short)
  const openPopup = async () => {
    before.focus();
    void Swal.fire({ title: 'QA pop-up', showClass: { popup: '' }, hideClass: { popup: '' } });
    await waitUntil(() => Swal.isVisible(), 'the pop-up to open');
  };

  beforeEach(() => {
    before = document.createElement('button');
    other = document.createElement('button');
    document.body.append(before, other);
  });

  afterEach(() => {
    before.remove();
    other.remove();
  });

  // The cause (not tested here, it is sweetalert2's own timing): after Swal.close() alone,
  // sweetalert2 moves the focus back about 100 ms later, in the middle of the next test.

  it('the fix: settlePopups() returns only when the pop-up is gone and the focus has been given back', async () => {
    await openPopup();

    await settlePopups();

    expect(document.querySelector('.swal2-container')).toBeNull();
    expect(document.activeElement).toBe(before); // given back now, inside this test

    other.focus();
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(document.activeElement).toBe(other); // nothing jumps later any more
  });

  it('WEB-24: forgets the old button when a toast opened right after the pop-up closed', async () => {
    // An earlier test: a pop-up closes and a toast opens at once (e.g. "Item removed"), then its page
    // goes away. The toast cancels the focus return, so sweetalert2 still remembers the old button.
    const watch = watchForPopups();
    await openPopup();
    Swal.close();
    void Swal.fire({ toast: true, title: 'QA toast' });
    before.remove();
    await finishPopups(watch);

    // The next test: its pop-up gives the focus back to its own button, not to the old one
    other.focus();
    void Swal.fire({ title: 'QA next pop-up', showClass: { popup: '' }, hideClass: { popup: '' } });
    await waitUntil(() => Swal.isVisible(), 'the next pop-up to open');
    await settlePopups();
    expect(document.activeElement).toBe(other);
  });

  it('a toast still on its way when the test ends is finished too (not left for the next test)', async () => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations(); // showToast() translates the close button's label
    const watch = watchForPopups();
    showToast('success', 'QA late toast'); // the test "ends" here, the toast is not open yet
    expect(watch.appeared()).withContext('the toast opens a moment later').toBeFalse();

    await finishPopups(watch);

    expect(document.querySelector('.swal2-container')).toBeNull();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(document.querySelector('.swal2-container')).withContext('nothing opens later').toBeNull();
  });

  it('finishes a pop-up whose closing animation does not end (a slow or background browser window)', async () => {
    // A closing animation of 60 seconds stands for an animation the browser does not run
    const style = document.createElement('style');
    style.textContent = '.qa-slow-hide { animation: qa-slow-hide 60s; } @keyframes qa-slow-hide { to { opacity: 0.5; } }';
    document.head.appendChild(style);
    try {
      void Swal.fire({ title: 'QA slow pop-up', showClass: { popup: '' }, hideClass: { popup: 'qa-slow-hide' } });
      await waitUntil(() => Swal.isVisible(), 'the pop-up to open');
      const started = Date.now();

      await settlePopups();

      expect(document.querySelector('.swal2-container')).toBeNull();
      expect(Date.now() - started).withContext('milliseconds').toBeLessThan(1000);
    } finally {
      style.remove();
    }
  });

  it('also waits for a pop-up the test closed itself (its focus return may still be pending)', async () => {
    const watch = watchForPopups();
    await openPopup();
    Swal.close();
    await waitUntil(() => !document.querySelector('.swal2-container'), 'the pop-up to leave the page');

    await settlePopups(watch.appeared());
    watch.stop();

    other.focus();
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(document.activeElement).toBe(other);
  });
});
