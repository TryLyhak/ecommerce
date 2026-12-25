import { Injectable, effect, inject, signal, untracked } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';

export type Language = 'en' | 'km';

// The key in localStorage. The small script in index.html reads the same key.
const STORAGE_KEY = 'scott-lang';

// English or Khmer for the whole site (shop and admin).
// The choice is kept in the browser and, for a signed-in customer, on their account.
@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private transloco = inject(TranslocoService);
  private auth = inject(AuthService);

  // The language on screen right now
  readonly lang = signal<Language>(this.savedChoice() ?? 'en');

  // The account we already took the language from (so we do it once per sign-in)
  private appliedForUserId: number | null = null;

  constructor() {
    // When a customer signs in, or the page opens with a session, the account's language wins:
    // the choice follows them to other devices.
    effect(() => {
      const user = this.auth.user();
      if (!user) {
        this.appliedForUserId = null;
        return;
      }
      if (user.id === this.appliedForUserId) {
        return;
      }
      this.appliedForUserId = user.id;
      untracked(() => {
        if (user.language !== this.lang()) {
          this.apply(user.language);
        }
      });
    });
  }

  // Runs once before the app is shown, so the first screen is already translated
  async init(): Promise<void> {
    const lang = this.lang();
    document.documentElement.lang = lang;
    this.transloco.setActiveLang(lang);

    try {
      await firstValueFrom(this.transloco.load(lang));
    } catch {
      // The file could not load: show English instead of keys, for this visit only.
      // The saved choice stays, so the next visit tries the chosen language again.
      this.apply('en', false);
    }
  }

  // The switcher: change the language, remember it, and save it on the account
  setLanguage(lang: Language): void {
    if (lang === this.lang()) {
      return;
    }
    this.apply(lang);
    this.saveOnAccount(lang);
  }

  private apply(lang: Language, remember = true): void {
    this.transloco.setActiveLang(lang);
    document.documentElement.lang = lang; // the Khmer font and screen readers use this
    this.lang.set(lang);
    if (!remember) {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Private mode can block storage: the language still changes for this visit
    }
  }

  // Signed-in customers keep their choice on the server too (PATCH /auth/me)
  private saveOnAccount(lang: Language): void {
    const user = this.auth.user();
    if (!user || user.language === lang) {
      return;
    }

    // The profile route needs the name and email too, so we send them unchanged
    this.auth
      .updateProfile({ name: user.name, email: user.email, phone: user.phone, language: lang })
      .subscribe({
        // Not important enough to bother the customer: the browser still remembers it
        error: () => {},
      });
  }

  private savedChoice(): Language | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' || saved === 'km' ? saved : null;
    } catch {
      return null;
    }
  }
}
