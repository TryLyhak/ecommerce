import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { ThemeService } from '../services/theme.service';

// The moon / sun button. Used in the shop header and in the admin top bar.
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      type="button"
      class="theme-toggle"
      (click)="themeService.toggle()"
      [attr.aria-label]="label()"
      [attr.title]="label()"
      [attr.aria-pressed]="isDark()"
    >
      <i class="bi" [class.bi-sun]="isDark()" [class.bi-moon-stars]="!isDark()" aria-hidden="true"></i>
    </button>
  `,
  styles: `
    .theme-toggle {
      align-items: center;
      align-self: center;
      background: transparent;
      border: 1px solid var(--line);
      border-radius: 999px;
      color: var(--ink);
      cursor: pointer;
      display: inline-flex;
      flex: 0 0 auto;
      font-size: 1rem;
      height: 2.4rem;
      justify-content: center;
      transition: border-color 0.2s ease, color 0.2s ease;
      width: 2.4rem;
    }

    .theme-toggle:hover {
      border-color: var(--accent);
      color: var(--accent);
    }
  `,
})
export class ThemeToggle {
  readonly themeService = inject(ThemeService);
  private transloco = inject(TranslocoService);

  readonly isDark = computed(() => this.themeService.theme() === 'dark');
  // The button says what it WILL do (signals, so the text follows the language).
  // selectTranslate reads the SHOP texts (public/i18n), even inside the admin area:
  // translateSignal would follow the admin scope and look for "admin.theme.toLight", which does not exist.
  private readonly toLight = toSignal(this.transloco.selectTranslate('theme.toLight'), { initialValue: '' });
  private readonly toDark = toSignal(this.transloco.selectTranslate('theme.toDark'), { initialValue: '' });
  readonly label = computed(() => (this.isDark() ? this.toLight() : this.toDark()));
}
