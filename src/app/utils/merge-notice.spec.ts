import { TestBed } from '@angular/core/testing';
import { TranslocoService } from '@jsverse/transloco';
import en from '../../../public/i18n/en.json';
import km from '../../../public/i18n/km.json';
import { popupOpen } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { MergeResponse } from '../models/cart.model';
import { showMergeNotice } from './merge-notice';

describe('The message after products were added to the cart', () => {
  const result = (changes: Partial<MergeResponse> = {}): MergeResponse => ({
    merged: 2,
    adjusted: [],
    skipped: [],
    data: { items: [], items_count: 0, subtotal: 0, has_issues: false },
    ...changes,
  });
  const gone = { product_id: 1, reason: 'unavailable' };
  const text = async (id: string) => {
    await popupOpen(id);
    return document.getElementById(id)!.textContent!.trim();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [translocoTesting()] }));

  for (const [lang, texts] of [['en', en], ['km', km]] as const) {
    it(`says how many products were left out or reduced (${lang})`, async () => {
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation(texts, lang);
      transloco.setActiveLang(lang);
      showMergeNotice(result({ skipped: [gone, gone], adjusted: [{ product_id: 2, requested: 5, added: 3 }] }));

      expect(await text('swal2-title')).toBe(texts.cart.merge.updatedTitle);
      const { skipped, adjusted } = texts.cart.merge;
      expect(await text('swal2-html-container')).toBe(
        `${skipped.other.replace('{{ count }}', '2')} · ${adjusted.one.replace('{{ count }}', '1')}`,
      );
    });
  }

  it('after signing in it still says that the cart was added to the account', async () => {
    TestBed.inject(TranslocoService);
    showMergeNotice(result());
    expect(await text('swal2-title')).toBe('Your cart was added to your account');
  });
});
