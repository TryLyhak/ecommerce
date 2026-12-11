import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

// Tells our API which language to answer in: "en" or "km" (the server's SetLocale middleware reads it).
// The language comes from <html lang>, which LanguageService (and the script in index.html) keeps up to date.
// Reading it here, instead of injecting LanguageService, avoids a loop: LanguageService itself makes HTTP calls.
export const languageInterceptor: HttpInterceptorFn = (request, next) => {
  // Only our own API: other websites do not need to know
  if (!request.url.startsWith(environment.apiUrl)) {
    return next(request);
  }

  const lang = document.documentElement.lang === 'km' ? 'km' : 'en';

  return next(request.clone({ setHeaders: { 'Accept-Language': lang } }));
};
