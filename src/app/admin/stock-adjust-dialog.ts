import { translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { StockMovement } from '../models/stock.model';
import { AdminStockService } from '../services/admin-stock.service';
import { apiErrorMessage } from '../utils/api-error';
import { showToast } from '../utils/toast';
import { fillRequiredMarks, showDialogError } from '../utils/dialog-error';

// What is being adjusted: a product without options, or one option of a product
export interface StockAdjustTarget {
  productId: number;
  productName: string;
  variantId: number | null;
  optionLabel: string | null; // e.g. "M / Black"
  current: number; // the stock shown on screen right now
}

/**
 * The "Adjust stock" pop-up: a change (+ adds, - removes) and a required reason.
 * The request runs inside the pop-up, so a server error (e.g. "the stock changed meanwhile")
 * is shown there. Returns the new history row, or null when cancelled.
 */
export async function openStockAdjustDialog(
  target: StockAdjustTarget,
  stockService: AdminStockService,
): Promise<StockMovement | null> {
  const name = target.optionLabel ? `${target.productName} (${target.optionLabel})` : target.productName;

  const result = await Swal.fire({
    // titleText is plain text: a product name can never be read as HTML
    titleText: translate('admin.stock.adjustTitle'),
    html:
      '<p id="stock-name" class="stock-dialog-name"></p>' +
      '<p id="stock-now" class="stock-dialog-now"></p>' +
      '<label class="stock-dialog-label" for="stock-change"><span id="stock-change-label"></span> <span class="field-req" data-required-mark></span></label>' +
      '<input id="stock-change" class="swal2-input" type="number" step="1" inputmode="numeric">' +
      '<p id="stock-after" class="stock-dialog-after" aria-live="polite"></p>' +
      '<label class="stock-dialog-label" for="stock-reason"><span id="stock-reason-label"></span></label>' +
      '<textarea id="stock-reason" class="swal2-textarea" maxlength="500"></textarea>',
    showCancelButton: true,
    confirmButtonText: translate('admin.stock.save'),
    cancelButtonText: translate('common.cancel'),
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    didOpen: () => {
      // Texts are put in with textContent, so names with odd characters stay plain text
      const text = (id: string, value: string) => ((document.getElementById(id) as HTMLElement).textContent = value);
      text('stock-name', name);
      text('stock-now', translate('admin.stock.nowInStock', { count: target.current }));
      text('stock-change-label', translate('admin.stock.changeLabel'));
      text('stock-reason-label', translate('admin.stock.reasonLabel'));
      fillRequiredMarks();
      const changeBox = document.getElementById('stock-change') as HTMLInputElement;
      const reasonBox = document.getElementById('stock-reason') as HTMLTextAreaElement;
      changeBox.placeholder = translate('admin.stock.changePlaceholder');
      reasonBox.placeholder = translate('admin.stock.reasonPlaceholder');

      // Shows the stock after the change while typing, e.g. "New stock: 15"
      changeBox.addEventListener('input', () => {
        const change = Number(changeBox.value);
        text(
          'stock-after',
          changeBox.value !== '' && Number.isInteger(change) && target.current + change >= 0
            ? translate('admin.stock.newStock', { count: target.current + change })
            : '',
        );
      });
      changeBox.focus();
    },
    preConfirm: async () => {
      const changeText = (document.getElementById('stock-change') as HTMLInputElement).value.trim();
      const reason = (document.getElementById('stock-reason') as HTMLTextAreaElement).value.trim();
      const change = Number(changeText);

      if (changeText === '' || !Number.isInteger(change) || change === 0) {
        showDialogError(translate('admin.stock.changeRequired'), 'stock-change');
        return false;
      }
      if (target.current + change < 0) {
        showDialogError(translate('admin.stock.belowZero', { count: target.current }), 'stock-change');
        return false;
      }
      if (reason.length < 3) {
        showDialogError(translate('admin.stock.reasonRequired'), 'stock-reason');
        return false;
      }

      try {
        return await firstValueFrom(
          stockService.adjust(target.productId, {
            variant_id: target.variantId,
            change,
            expected_quantity: target.current,
            reason,
          }),
        );
      } catch (err) {
        showDialogError(apiErrorMessage(err));
        return false;
      }
    },
  });

  if (!result.isConfirmed) {
    return null;
  }

  const movement = result.value as StockMovement;
  showToast('success', translate('admin.stock.saved', { count: movement.quantity_after }));
  return movement;
}
