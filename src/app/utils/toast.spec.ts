import { TestBed } from '@angular/core/testing';
import Swal from 'sweetalert2';
import { startTranslations, waitUntil } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { TOAST_TIME_MS, showToast } from './toast';

describe('showToast', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations(); // translate() needs a running TranslocoService
  });

  afterEach(() => Swal.close());

  const open = async (icon: 'success' | 'error', title: string) => {
    showToast(icon, title);
    await waitUntil(() => Swal.isVisible() && !!Swal.getPopup()?.textContent?.includes(title), 'the toast');
    // sweetalert2 runs didOpen (where the pause is set up) one tick after it shows the toast
    await new Promise((resolve) => setTimeout(resolve, 20));
    return Swal.getPopup()!;
  };

  it('does not dim or block the page: no backdrop behind a toast, clicks reach the page', async () => {
    const behind = document.createElement('button');
    behind.textContent = 'QA page button';
    behind.style.cssText = 'position: fixed; top: 0; right: 0; width: 100vw; height: 100vh;';
    document.body.appendChild(behind);
    try {
      const toast = await open('success', 'Added to cart');
      const container = Swal.getContainer()!;
      // A backdrop fades in (about 0.1 s): look after the fade would have ended
      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(getComputedStyle(container).backgroundColor).withContext('no grey layer').toBe('rgba(0, 0, 0, 0)');
      expect(getComputedStyle(container).pointerEvents).toBe('none');
      // A point inside the toast's corner but beside the card: the page gets the click
      const card = toast.getBoundingClientRect();
      const box = container.getBoundingClientRect();
      const x = Math.max(box.left + 2, card.left - 4);
      const y = card.bottom + 6 < box.bottom ? card.bottom + 6 : box.bottom - 2;
      expect(document.elementFromPoint(x, y)).withContext('what is under the pointer').toBe(behind);

      // The toast card itself is unchanged: a dark card that is read out
      expect(getComputedStyle(toast).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
      expect(toast.getAttribute('role')).toBe('alert');
      expect(getComputedStyle(toast).pointerEvents).not.toBe('none');
    } finally {
      behind.remove();
    }
  });

  it('a dialog opened while a toast is showing still gets its backdrop', async () => {
    await open('success', 'Added to cart');
    void Swal.fire({ title: 'QA dialog after a toast', showClass: { popup: '' }, hideClass: { popup: '' } });
    await waitUntil(() => !!Swal.getPopup()?.textContent?.includes('QA dialog after a toast'), 'the dialog');

    expect(document.body.classList).not.toContain('swal2-toast-shown');
    await waitUntil(
      () => getComputedStyle(Swal.getContainer()!).backgroundColor !== 'rgba(0, 0, 0, 0)',
      'the dialog backdrop',
    );
  });

  it('a real dialog keeps its backdrop', async () => {
    void Swal.fire({ title: 'QA dialog', showClass: { popup: '' }, hideClass: { popup: '' } });
    await waitUntil(() => Swal.isVisible(), 'the dialog');

    // The backdrop fades in, so wait for it (fails after 3 s if it never comes)
    await waitUntil(
      () => getComputedStyle(Swal.getContainer()!).backgroundColor !== 'rgba(0, 0, 0, 0)',
      'the dialog backdrop',
    );
    expect(getComputedStyle(Swal.getContainer()!).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  });

  it('has a close button with a translated name, and closes when it is pressed', async () => {
    const toast = await open('success', 'Saved');
    const close = toast.querySelector<HTMLButtonElement>('.swal2-close')!;
    expect(close).not.toBeNull();
    expect(close.getAttribute('aria-label')).toBe('Close');
    expect(close.style.display).not.toBe('none');

    close.click();
    await waitUntil(() => !Swal.isVisible(), 'the toast to close');
  });

  it('a normal toast counts down 2.5 s and pauses while the mouse is on it or it has the focus', async () => {
    const toast = await open('success', 'Saved');
    expect(Swal.isTimerRunning()).toBeTrue();
    expect(Swal.getTimerLeft()!).toBeLessThanOrEqual(TOAST_TIME_MS);

    toast.dispatchEvent(new MouseEvent('mouseenter'));
    expect(Swal.isTimerRunning()).toBeFalse();
    toast.dispatchEvent(new MouseEvent('mouseleave'));
    expect(Swal.isTimerRunning()).toBeTrue();

    toast.dispatchEvent(new FocusEvent('focusin'));
    expect(Swal.isTimerRunning()).toBeFalse();
    toast.dispatchEvent(new FocusEvent('focusout'));
    expect(Swal.isTimerRunning()).toBeTrue();
  });

  it('an error has no timer: it stays until it is closed', async () => {
    await open('error', 'Could not save');
    expect(Swal.getTimerLeft()).toBeUndefined();
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(Swal.isVisible()).toBeTrue();
  });
});
