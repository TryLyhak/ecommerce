import en from '../../public/i18n/en.json';
import km from '../../public/i18n/km.json';
import adminEn from '../../public/i18n/admin/en.json';
import adminKm from '../../public/i18n/admin/km.json';
import { ACTIONS, AREAS } from './admin/admin-audit/admin-audit';

// The safety net for the English and Khmer texts: a missing or empty Khmer text would show
// the raw key (like "admin.audit.action.banner.created") to the customer or staff member.

type Texts = Record<string, unknown>;

// { orders: { title: 'Orders' } } becomes { 'orders.title': 'Orders' }
function flatten(texts: Texts, prefix = ''): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(texts)) {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flatten(value as Texts, `${prefix}${key}.`));
    } else {
      result[`${prefix}${key}`] = value;
    }
  }
  return result;
}

// The {{ name }} placeholders of a text, sorted
function placeholders(text: string): string[] {
  return [...new Set([...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((match) => match[1]))].sort();
}

const FILES = [
  { name: 'shop (public/i18n)', english: flatten(en), khmer: flatten(km) },
  { name: 'admin (public/i18n/admin)', english: flatten(adminEn), khmer: flatten(adminKm) },
];

describe('Translation files (English and Khmer)', () => {
  for (const file of FILES) {
    describe(file.name, () => {
      it('has the same keys in both languages', () => {
        const englishKeys = Object.keys(file.english);
        const khmerKeys = Object.keys(file.khmer);
        expect(englishKeys.filter((key) => !(key in file.khmer)))
          .withContext('keys with no Khmer text')
          .toEqual([]);
        expect(khmerKeys.filter((key) => !(key in file.english)))
          .withContext('keys with no English text')
          .toEqual([]);
        expect(englishKeys.length).toBeGreaterThan(100);
      });

      it('has no empty text, only texts, and no note keys like "_todo"', () => {
        for (const [language, texts] of [['en', file.english], ['km', file.khmer]] as const) {
          for (const [key, value] of Object.entries(texts)) {
            expect(typeof value).withContext(`${language}: ${key} is not a text`).toBe('string');
            expect(String(value).trim()).withContext(`${language}: ${key} is empty`).not.toBe('');
            expect(key.split('.').some((part) => part.startsWith('_')))
              .withContext(`${language}: ${key} looks like a note, not a text`)
              .toBeFalse();
          }
        }
      });

      it('uses the same {{ placeholders }} in both languages', () => {
        for (const [key, text] of Object.entries(file.english)) {
          const khmer = file.khmer[key];
          if (typeof text === 'string' && typeof khmer === 'string') {
            expect(placeholders(khmer)).withContext(key).toEqual(placeholders(text));
          }
        }
      });
    });
  }

  it('has a label for every audit action and area, in both languages', () => {
    const english = FILES[1].english;
    const khmer = FILES[1].khmer;
    const keys = [...ACTIONS.map((action) => `audit.action.${action}`), ...Object.keys(AREAS).map((area) => `audit.area.${area}`)];
    expect(keys.filter((key) => !english[key] || !khmer[key])).toEqual([]);
  });
});
