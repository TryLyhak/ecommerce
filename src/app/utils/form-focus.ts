import { ElementRef, inject } from '@angular/core';
import { scrollBehavior } from './motion';

// For a form that opens on the same page (Add / Edit buttons):
// - opened(): the keyboard focus moves to the form (its heading or first field) and the form
//   scrolls into view, so keyboard and screen-reader users know it is there;
// - closed(): the focus goes back to the button that opened it.
// Create it as a field of the component: private formFocus = new FormFocus();
export class FormFocus {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private opener: HTMLElement | null = null;
  private openerSelector = '';

  /**
   * @param target   where the focus goes in the form, e.g. 'form h2' or '#profile-name'
   * @param opener   a selector for the button, when it is drawn again after the form closes
   */
  opened(target: string, opener = ''): void {
    const active = document.activeElement;
    this.opener = active instanceof HTMLElement && active !== document.body ? active : null;
    this.openerSelector = opener;
    setTimeout(() => {
      // Wait one moment: Angular draws the form first
      const element = this.host.querySelector<HTMLElement>(target);
      if (!element) {
        return;
      }
      if (!element.matches('input, select, textarea, button')) {
        element.setAttribute('tabindex', '-1'); // lets the browser focus a heading
      }
      element.focus({ preventScroll: true });
      element.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    });
  }

  closed(): void {
    const opener = this.opener;
    const selector = this.openerSelector;
    this.opener = null;
    setTimeout(() => {
      // The same button if it is still on the page, otherwise the one drawn in its place,
      // otherwise (gone or switched off, e.g. the list is reloading) the page title
      const usable = (element: HTMLElement | null | undefined): element is HTMLElement =>
        !!element?.isConnected && !element.matches(':disabled');
      const fallback = selector ? this.host.querySelector<HTMLElement>(selector) : null;
      const title = document.querySelector<HTMLElement>('main h1');
      const target = usable(opener) ? opener : usable(fallback) ? fallback : title;
      if (target === title) {
        title?.setAttribute('tabindex', '-1'); // lets the browser focus a heading
      }
      target?.focus({ preventScroll: true });
    });
  }
}
