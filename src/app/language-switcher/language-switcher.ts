import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Language, LanguageService } from '../services/language.service';

// "EN | ខ្មែរ". Used in the shop header and in the admin top bar.
// Each language name is written in its own language, so everyone can find theirs.
@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div class="lang-switch" role="group" [attr.aria-label]="'lang.label' | transloco">
      <button
        type="button"
        lang="en"
        aria-label="English"
        [class.active]="language.lang() === 'en'"
        [attr.aria-pressed]="language.lang() === 'en'"
        (click)="choose('en')"
      >
        EN
      </button>
      <span class="divider" aria-hidden="true">|</span>
      <button
        type="button"
        lang="km"
        class="km"
        [class.active]="language.lang() === 'km'"
        [attr.aria-pressed]="language.lang() === 'km'"
        (click)="choose('km')"
      >
        ខ្មែរ
      </button>
    </div>
  `,
  styles: `
    .lang-switch {
      align-items: center;
      align-self: center;
      border: 1px solid var(--line);
      border-radius: 999px;
      display: inline-flex;
      flex: 0 0 auto;
      height: 2.4rem;
      padding: 0 0.35rem;
    }

    button {
      background: transparent;
      border: 0;
      border-radius: 999px;
      color: var(--muted);
      cursor: pointer;
      font-size: 0.8rem;
      font-weight: 700;
      line-height: 1;
      padding: 0.4rem 0.5rem;
    }

    button:hover {
      color: var(--accent);
    }

    button.active {
      color: var(--ink);
    }

    /* The Khmer label always uses the Khmer font, also in English mode */
    .km {
      font-family: 'Noto Sans Khmer', var(--font-body);
      font-weight: 600;
    }

    .divider {
      color: var(--line);
      font-size: 0.8rem;
    }
  `,
})
export class LanguageSwitcher {
  readonly language = inject(LanguageService);

  choose(lang: Language): void {
    this.language.setLanguage(lang);
  }
}
