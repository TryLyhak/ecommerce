import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Drawer } from './drawer';

// A tiny page with a button that opens the drawer
@Component({
  imports: [Drawer],
  template: `
    <button type="button" id="opener" (click)="open.set(true)">Filters</button>
    <app-drawer [(open)]="open" heading="Filters"><a href="#" id="inside">Inside</a></app-drawer>
  `,
})
class Host {
  readonly open = signal(false);
}

describe('Drawer', () => {
  const render = () => {
    TestBed.configureTestingModule({ imports: [Host, translocoTesting()] });
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const dialog = element.querySelector('dialog') as HTMLDialogElement;
    return { fixture, element, dialog };
  };

  afterEach(() => document.querySelectorAll('dialog').forEach((dialog) => dialog.closest('div')?.remove()));

  it('opens as a modal dialog named by its title', () => {
    const { fixture, element, dialog } = render();
    expect(dialog.open).toBeFalse();

    (element.querySelector('#opener') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(dialog.open).toBeTrue();
    expect(dialog.matches(':modal')).withContext('showModal() keeps the page behind out of reach').toBeTrue();
    const title = document.getElementById(dialog.getAttribute('aria-labelledby')!);
    expect(title?.textContent).toBe('Filters');
    expect(element.querySelector('#inside')).not.toBeNull();
  });

  it('keeps the keyboard focus inside: Tab on the last control goes to the first, Shift+Tab back', () => {
    const { fixture, element, dialog } = render();
    (element.querySelector('#opener') as HTMLButtonElement).click();
    fixture.detectChanges();

    const close = dialog.querySelector('.ui-icon-btn') as HTMLButtonElement; // the first control
    const inside = dialog.querySelector('#inside') as HTMLAnchorElement; // the last control
    const tab = (shiftKey: boolean) => {
      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true });
      document.activeElement!.dispatchEvent(event);
      return event.defaultPrevented;
    };

    inside.focus();
    expect(tab(false)).toBeTrue();
    expect(document.activeElement).toBe(close);

    expect(tab(true)).toBeTrue();
    expect(document.activeElement).toBe(inside);

    // In the middle, Tab is left to the browser
    close.focus();
    expect(tab(false)).toBeFalse();
  });

  it('closes with its close button', () => {
    const { fixture, element, dialog } = render();
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    (element.querySelector('.drawer-head button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(dialog.open).toBeFalse();
    expect(fixture.componentInstance.open()).toBeFalse();
  });

  it('keeps "open" in step when the browser closes it (Escape)', async () => {
    const { fixture, dialog } = render();
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    // The "close" event comes a moment later: wait for the event itself, not a fixed time
    const closed = new Promise((resolve) => dialog.addEventListener('close', resolve, { once: true }));
    dialog.close(); // what Escape does
    await closed;
    expect(fixture.componentInstance.open()).toBeFalse();
  });

  it('closes on a click on the dark backdrop, but not on a click inside', () => {
    const { fixture, element, dialog } = render();
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    (element.querySelector('.drawer-body') as HTMLElement).click();
    expect(fixture.componentInstance.open()).toBeTrue();

    dialog.click(); // the target is the <dialog> itself only outside the panel
    expect(fixture.componentInstance.open()).toBeFalse();
  });
});
