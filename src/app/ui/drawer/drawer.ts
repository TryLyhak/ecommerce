import { Component, ElementRef, effect, input, model, viewChild } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

let nextId = 0;

// A panel that slides in from the side (filters, the mini cart, the phone menu).
// It is a real <dialog> opened with showModal(), so the browser does the hard parts:
// the rest of the page cannot be clicked or tabbed to, Escape closes it,
// and the keyboard focus goes back to the button that opened it.
// Use it like: <app-drawer [(open)]="filtersOpen" heading="Filters">...</app-drawer>
@Component({
  selector: 'app-drawer',
  imports: [TranslocoPipe],
  templateUrl: './drawer.html',
  styleUrl: './drawer.css',
})
export class Drawer {
  readonly open = model(false);
  readonly heading = input.required<string>();
  /** 'end': from the right in English (and Khmer); 'start': from the left */
  readonly side = input<'start' | 'end'>('end');

  protected readonly titleId = `drawer-title-${nextId++}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    // Open or close the <dialog> whenever "open" changes
    effect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) {
        dialog.showModal();
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
  }

  // The browser closed it (Escape) or we did: keep "open" in step
  onClosed(): void {
    this.open.set(false);
  }

  // Tab on the last control goes back to the first one (Shift+Tab: the other way round),
  // so the keyboard focus stays in the panel instead of leaving for the browser's address bar
  onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }
    const dialog = this.dialog().nativeElement;
    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((control) => control.getClientRects().length > 0); // only the visible ones
    if (controls.length === 0) {
      return;
    }
    const first = controls[0];
    const last = controls[controls.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // A click on the dark area outside the panel closes it
  onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.open.set(false);
    }
  }
}
