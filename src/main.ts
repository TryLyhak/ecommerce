import { inject, isDevMode, provideAppInitializer } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeKm from '@angular/common/locales/km';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideTransloco } from '@jsverse/transloco';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app/app.routes';
import { App } from './app/app';
import { authInterceptor } from './app/interceptors/auth.interceptor';
import { languageInterceptor } from './app/interceptors/language.interceptor';
import { TranslocoHttpLoader } from './app/i18n/transloco-loader';
import { LanguageService } from './app/services/language.service';

// Khmer month and day names for the localDate pipe
registerLocaleData(localeKm, 'km');

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    // The language goes first, so every API request carries Accept-Language (en or km)
    provideHttpClient(withInterceptors([languageInterceptor, authInterceptor])),
    // Translations: English and Khmer, switched at runtime from public/i18n/*.json
    provideTransloco({
      config: {
        availableLangs: ['en', 'km'],
        defaultLang: 'en',
        fallbackLang: 'en', // a Khmer text that is missing shows the English one
        missingHandler: { useFallbackTranslation: true, logMissingKey: isDevMode() },
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    // Load the chosen language before the first screen, so no keys flash on screen
    provideAppInitializer(() => inject(LanguageService).init()),
  ],
}).catch((err) => console.error(err));
