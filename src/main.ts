import { inject, isDevMode, provideAppInitializer } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeKm from '@angular/common/locales/km';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideTransloco } from '@jsverse/transloco';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app/app.routes';
import { App } from './app/app';
import { authInterceptor } from './app/interceptors/auth.interceptor';
import { languageInterceptor } from './app/interceptors/language.interceptor';
import { TranslocoHttpLoader } from './app/i18n/transloco-loader';
import { LanguageService } from './app/services/language.service';
import { TranslatedTitleStrategy } from './app/i18n/translated-title.strategy';

// Khmer month and day names for the localDate pipe
registerLocaleData(localeKm, 'km');

bootstrapApplication(App, {
  providers: [
    // New pages open at the top; Back / Forward return to where you were;
    // a link with a #fragment scrolls to that part of the page
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    // Tab titles from each route's "title" key, in the chosen language
    // useExisting: pages can inject TranslatedTitleStrategy and get this same one
    { provide: TitleStrategy, useExisting: TranslatedTitleStrategy },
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
