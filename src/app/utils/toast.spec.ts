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
