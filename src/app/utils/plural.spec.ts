import { TestBed } from '@angular/core/testing';
import { TranslocoService } from '@jsverse/transloco';
import { translocoTesting } from '../../testing/transloco-testing';
import en from '../../../public/i18n/en.json';
import km from '../../../public/i18n/km.json';
import adminEn from '../../../public/i18n/admin/en.json';
import adminKm from '../../../public/i18n/admin/km.json';
import { pluralKey } from './plural';

describe('pluralKey (English "1 item" / "2 items")', () => {
  it('uses the "one" form only for exactly 1', () => {
    expect(pluralKey('orders.itemCount', 1)).toBe('orders.itemCount.one');
    expect(pluralKey('orders.itemCount', '1')).toBe('orders.itemCount.one');
    for (const count of [0, 2, 12, 1.5, null, undefined]) {
      expect(pluralKey('orders.itemCount', count)).withContext(String(count)).toBe('orders.itemCount.other');
    }
  });

  it('gives real English sentences', () => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    const transloco = TestBed.inject(TranslocoService);
    const text = (key: string, count: number) => transloco.translate(pluralKey(key, count), { count });

    expect(text('orders.itemCount', 1)).toBe('1 item');
    expect(text('orders.itemCount', 2)).toBe('2 items');
    expect(text('catalog.count', 1)).toBe('1 product');
    expect(text('catalog.count', 12)).toBe('12 products');
    expect(text('reviews.count', 1)).toBe('1 review');
    expect(text('wishlist.count', 0)).toBe('0 products');
    expect(text('admin.dashboard.ordersCount', 0)).toBe('0 orders');
  });

  it('has both forms for every counted text, in English and Khmer; Khmer keeps one text', () => {
    const files = { en, km, 'admin/en': adminEn, 'admin/km': adminKm };
    const plurals = (tree: object, path = ''): [string, { one: string; other: string }][] =>
      Object.entries(tree).flatMap(([key, value]) =>
        typeof value !== 'object'
          ? []
          : 'one' in value || 'other' in value
            ? [[path + key, value]]
            : plurals(value, `${path}${key}.`),
      );

    for (const [name, tree] of Object.entries(files)) {
      for (const [key, forms] of plurals(tree)) {
        expect(typeof forms.one).withContext(`${name} ${key}.one`).toBe('string');
        expect(typeof forms.other).withContext(`${name} ${key}.other`).toBe('string');
        if (name.endsWith('km')) {
          expect(forms.one).withContext(`${name} ${key}`).toBe(forms.other);
        }
      }
    }
    // the same counted texts in both languages
    expect(plurals(km).map(([key]) => key)).toEqual(plurals(en).map(([key]) => key));
    expect(plurals(adminKm).map(([key]) => key)).toEqual(plurals(adminEn).map(([key]) => key));
  });
});
