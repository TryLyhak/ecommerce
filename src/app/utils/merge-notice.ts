import { translate } from '@jsverse/transloco';
import Swal from 'sweetalert2';
import { MergeResponse } from '../models/cart.model';
import { showToast } from './toast';

import { pluralKey } from './plural';
// Tells the customer what happened when their browser cart was merged
export function showMergeNotice(result: MergeResponse | null): void {
  // null means there was no browser cart to merge
  if (!result) {
    return;
  }

  const problems: string[] = [];

  if (result.skipped.length > 0) {
    problems.push(translate(pluralKey('cart.merge.skipped', result.skipped.length), { count: result.skipped.length }));
  }
  if (result.adjusted.length > 0) {
    problems.push(translate(pluralKey('cart.merge.adjusted', result.adjusted.length), { count: result.adjusted.length }));
  }

  // Everything was merged without changes: a small message is enough
  if (problems.length === 0) {
    showToast('success', translate('cart.merge.success'));
    return;
  }

  // Something changed: use a message the customer has to read and close
  Swal.fire({
    icon: 'info',
    titleText: translate('cart.merge.updatedTitle'),
    text: problems.join(' · '),
    confirmButtonText: translate('common.ok'),
  });
}
