import { TestBed } from '@angular/core/testing';
import Swal from 'sweetalert2';
import { startTranslations, waitUntil } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { showDialogError } from './dialog-error';

describe('showDialogError', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations();
  });

  afterEach(async () => {
    Swal.close();
    await waitUntil(() => !Swal.isVisible(), 'the pop-up to close');
  });

  // E.g. the staff "Reset password" dialog: it uses sweetalert2's own input (input: 'password')
  it('keeps the error linked to sweetalert2\'s own input, so a screen reader hears it', async () => {
    void Swal.fire({ titleText: 'Reset password', input: 'password' });
    await waitUntil(() => Swal.isVisible(), 'the pop-up');

    showDialogError('Use at least 10 characters & numbers.');

    const input = Swal.getInput()!;
    const message = Swal.getValidationMessage()!;
    expect(message.textContent).toBe('Use at least 10 characters & numbers.');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(message.id);
  });

  it('moves the mark from an old wrong field to the new one', async () => {
    void Swal.fire({ titleText: 'Test', html: '<input id="first"><input id="second">' });
    await waitUntil(() => Swal.isVisible(), 'the pop-up');

    showDialogError('First is wrong', 'first');
    showDialogError('Second is wrong', 'second');

    expect(document.getElementById('first')!.hasAttribute('aria-invalid')).toBeFalse();
    expect(document.getElementById('second')!.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement?.id).toBe('second');
  });
});
