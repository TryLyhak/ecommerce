import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

// The key in localStorage. The small script in index.html reads the same key.
const STORAGE_KEY = 'scott-theme';

// Light or dark mode for the whole site (shop and admin).
// The script in index.html already set the theme before Angular started (no flash);
// this service reads it, switches it, and remembers the customer's choice.
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  // The theme on screen right now
  readonly theme = signal<Theme>(this.currentFromPage());

  constructor() {
    // The customer has not chosen yet: follow the device when it changes (e.g. at sunset)
    window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      if (!this.savedChoice()) {
        this.apply(event.matches ? 'dark' : 'light');
      }
    });
  }

  // The toggle button: switch, and remember the choice (the saved choice wins from now on)
  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.apply(next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode can block storage: the theme still changes for this visit
    }
  }

  private apply(theme: Theme): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme); // our own CSS variables
    root.setAttribute('data-bs-theme', theme); // Bootstrap's components
    this.theme.set(theme);
  }

  // What index.html set (light when the script did not run, e.g. in tests)
  private currentFromPage(): Theme {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  private savedChoice(): Theme | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null;
    }
  }
}
