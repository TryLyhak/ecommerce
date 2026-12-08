import { Component, computed, inject } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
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

  readonly isDark = computed(() => this.themeService.theme() === 'dark');
  // The button says what it WILL do (signals, so the text follows the language)
  private readonly toLight = translateSignal('theme.toLight');
  private readonly toDark = translateSignal('theme.toDark');
  readonly label = computed(() => (this.isDark() ? this.toLight() : this.toDark()));
}
