import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AdminFilters } from './admin-filters';

// A list page with one field, like the real ones
@Component({
  imports: [AdminFilters],
  template: `
    <app-admin-filters [count]="count()" [active]="active()" (clear)="cleared = cleared + 1">
      <label><span>Status</span><select id="status-box"><option>All</option></select></label>
    </app-admin-filters>
  `,
})
class HostPage {
  count = signal<number | null>(12);
  active = signal(true);
  cleared = 0;
}

// Part 10: the filters of an admin list
describe('AdminFilters', () => {
  // Pretend the screen is a phone (or not): the component reads a media query
  const setup = (phone: boolean) => {
    spyOn(window, 'matchMedia').and.returnValue({
      matches: phone,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    } as unknown as MediaQueryList);
    TestBed.configureTestingModule({ imports: [HostPage, translocoTesting()] });
    const fixture = TestBed.createComponent(HostPage);
    fixture.detectChanges();
    return fixture;
  };

  const buttons = (root: HTMLElement) => Array.from(root.querySelectorAll('button'));
  const text = (element: Element) => element.textContent!.replace(/\s+/g, ' ').trim();

  it('computer: one bar with the page fields and "Clear filters"', () => {
    const fixture = setup(false);
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.filters-bar #status-box')).not.toBeNull();
    expect(page.querySelector('app-drawer')).toBeNull();

    const clear = buttons(page).find((b) => text(b) === 'Clear filters')!;
    clear.click();
    expect(fixture.componentInstance.cleared).toBe(1);

    // No filter set: no "Clear filters"
    fixture.componentInstance.active.set(false);
    fixture.detectChanges();
    expect(buttons(page).some((b) => text(b) === 'Clear filters')).toBeFalse();
  });

  it('phone: a "Filters" button opens the drawer with the fields, "Clear filters" and "Show N results"', () => {
    const fixture = setup(true);
    const page = fixture.nativeElement as HTMLElement;
    const dialog = page.querySelector('dialog')!;

    // The fields are in the (closed) drawer, not in a bar on the page
    expect(dialog.querySelector('#status-box')).not.toBeNull();
    expect(dialog.open).toBeFalse();

    const open = buttons(page).find((b) => text(b) === 'Filters')!;
    expect(open.getAttribute('aria-haspopup')).toBe('dialog');
    open.click();
    fixture.detectChanges();
    expect(dialog.open).toBeTrue();

    const inDrawer = buttons(dialog);
    inDrawer.find((b) => text(b) === 'Clear filters')!.click();
    expect(fixture.componentInstance.cleared).toBe(1);

    const show = inDrawer.find((b) => text(b) === 'Show 12 results')!;
    expect(show).toBeDefined();
    show.click();
    fixture.detectChanges();
    expect(dialog.open).toBeFalse();
  });

  it('phone: "Show 1 result" for one, and "Show results" when the page has no total', () => {
    const fixture = setup(true);
    const dialog = (fixture.nativeElement as HTMLElement).querySelector('dialog')!;

    fixture.componentInstance.count.set(1);
    fixture.detectChanges();
    expect(buttons(dialog).some((b) => text(b) === 'Show 1 result')).toBeTrue();

    fixture.componentInstance.count.set(null);
    fixture.detectChanges();
    expect(buttons(dialog).some((b) => text(b) === 'Show results')).toBeTrue();
  });
});
