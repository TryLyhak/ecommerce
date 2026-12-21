import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { confirmAndWait, popupOpen, startTranslations } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { StockAdjustInput, StockMovement } from '../models/stock.model';
import { AdminStockService } from '../services/admin-stock.service';
import { openStockAdjustDialog } from './stock-adjust-dialog';

describe('openStockAdjustDialog', () => {
  let sent: StockAdjustInput[];
  let answer: () => ReturnType<AdminStockService['adjust']>;
  const service = {
    adjust: (_id: number, input: StockAdjustInput) => {
      sent.push(input);
      return answer();
    },
  } as unknown as AdminStockService;

  const target = { productId: 4, productName: '<b>Earbuds</b>', variantId: 9, optionLabel: 'M', current: 10 };

  beforeEach(() => {
    sent = [];
    answer = () => of({ quantity_after: 15 } as StockMovement);
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations(); // translate() needs a running TranslocoService
  });

  afterEach(() => Swal.close());

  // Types into the pop-up and presses "Save change"
  const fill = async (change: string, reason: string) => {
    await popupOpen('stock-name');
    (document.getElementById('stock-change') as HTMLInputElement).value = change;
    (document.getElementById('stock-reason') as HTMLTextAreaElement).value = reason;
    await confirmAndWait();
  };

  const message = () => document.querySelector('.swal2-validation-message')?.textContent ?? '';

  it('shows the product name as plain text, never as HTML', async () => {
    const result = openStockAdjustDialog(target, service);
    await popupOpen('stock-name');
    const name = document.getElementById('stock-name')!;
    expect(name.textContent).toBe('<b>Earbuds</b> (M)');
    expect(name.querySelector('b')).toBeNull();
    Swal.close();
    expect(await result).toBeNull();
  });

  it('refuses 0, a stock below zero and a short reason without calling the API', async () => {
    const result = openStockAdjustDialog(target, service);

    await fill('0', 'Delivery');
    expect(message()).toContain('whole number other than 0');
    await fill('-11', 'Delivery');
    expect(message()).toContain('below 0');
    await fill('2.5', 'Delivery');
    expect(message()).toContain('whole number');
    await fill('5', 'ab');
    expect(message()).toContain('at least 3 characters');

    expect(sent).toEqual([]);
    Swal.close();
    await result;
  });

  it('sends the change, the reason and the stock on screen, and returns the new row', async () => {
    const result = openStockAdjustDialog(target, service);
    await fill('5', '  Delivery from the supplier ');

    expect(sent).toEqual([{ variant_id: 9, change: 5, expected_quantity: 10, reason: 'Delivery from the supplier' }]);
    expect((await result)?.quantity_after).toBe(15);
  });

  it('keeps the pop-up open with the server message when the stock changed meanwhile', async () => {
    answer = () =>
      throwError(
        () =>
          new HttpErrorResponse({
            status: 422,
            error: { message: 'The stock changed.', errors: { expected_quantity: ['The stock changed to 8.'] } },
          }),
      );
    const result = openStockAdjustDialog(target, service);
    await fill('5', 'Delivery');

    expect(message()).toContain('The stock changed');
    expect(Swal.isVisible()).toBeTrue();
    Swal.close();
    expect(await result).toBeNull();
  });

  it('marks the wrong field, links the message to it and focuses it', async () => {
    const result = openStockAdjustDialog(target, service);
    const change = () => document.getElementById('stock-change')!;
    const reason = () => document.getElementById('stock-reason')!;
    const linkedText = (field: HTMLElement) =>
      document.getElementById(field.getAttribute('aria-describedby') ?? '')?.textContent ?? '';

    await fill('0', 'Delivery');
    expect(change().getAttribute('aria-invalid')).toBe('true');
    expect(linkedText(change())).toContain('whole number other than 0');
    expect(document.activeElement).toBe(change());

    // Fixing the number moves the mark to the reason
    await fill('5', 'ab');
    expect(change().hasAttribute('aria-invalid')).toBeFalse();
    expect(reason().getAttribute('aria-invalid')).toBe('true');
    expect(linkedText(reason())).toContain('at least 3 characters');
    expect(document.activeElement).toBe(reason());

    Swal.close();
    await result;
  });
});
