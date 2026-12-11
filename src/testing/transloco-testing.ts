import { TranslocoTestingModule } from '@jsverse/transloco';
import en from '../../public/i18n/en.json';
import adminEn from '../../public/i18n/admin/en.json';

// Transloco for unit tests, with the REAL English texts (shop + admin scope),
// so a test checks the sentence a customer or staff member really sees.
// The admin texts sit under "admin", exactly like the "admin" scope in the app.
// Use it in TestBed: imports: [translocoTesting()]
export function translocoTesting() {
  return TranslocoTestingModule.forRoot({
    langs: { en: { ...en, admin: adminEn } },
    translocoConfig: { availableLangs: ['en', 'km'], defaultLang: 'en' },
    preloadLangs: true,
  });
}
