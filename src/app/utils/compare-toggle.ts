import { translate } from '@jsverse/transloco';
import { CompareStore, COMPARE_MAX } from '../services/compare-store.service';
import { apiErrorMessage } from './api-error';
import { showToast } from './toast';

// The "Compare" button of a product card or product page: add or remove the product,
// then say what happened (a 5th product gets "You can compare up to 4 products...").
// `done` runs at the end either way (to switch the button back on).
export function toggleCompare(store: CompareStore, productId: number, done: () => void = () => undefined): void {
  store.toggle(productId).subscribe({
    next: (added) => {
      done();
      showToast(
        'success',
        added ? translate('compare.added', { count: store.count(), max: COMPARE_MAX }) : translate('compare.removed'),
      );
    },
    error: (err: unknown) => {
      done();
      // A guest's full list is our own Error; a signed-in one is the server's 422
      showToast('error', err instanceof Error ? err.message : apiErrorMessage(err));
    },
  });
}
