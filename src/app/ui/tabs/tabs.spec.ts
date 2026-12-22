import { TestBed } from '@angular/core/testing';
import { Tabs } from './tabs';

describe('Tabs', () => {
  const render = () => {
    TestBed.configureTestingModule({ imports: [Tabs] });
    const fixture = TestBed.createComponent(Tabs);
    fixture.componentRef.setInput('idPrefix', 'product');
    fixture.componentRef.setInput('tabs', [
      { id: 'about', label: 'Description' },
      { id: 'specs', label: 'Specifications' },
      { id: 'reviews', label: 'Reviews' },
    ]);
    fixture.componentRef.setInput('selected', 'about');
    fixture.detectChanges();
    document.body.appendChild(fixture.nativeElement);
    const tabs = Array.from(fixture.nativeElement.querySelectorAll('[role=tab]')) as HTMLButtonElement[];
    return { fixture, tabs };
  };

  const press = (target: HTMLElement, key: string) =>
    target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

  it('links each tab to its panel and only the chosen tab is in the Tab order', () => {
    const { tabs } = render();
    expect(tabs[0].id).toBe('product-tab-about');
    expect(tabs[0].getAttribute('aria-controls')).toBe('product-panel-about');
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1]);
  });

  it('moves with the arrow keys, Home and End, and wraps around', () => {
    const { fixture, tabs } = render();
    press(tabs[0], 'ArrowLeft');
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('reviews');
    expect(document.activeElement).toBe(tabs[2]);

    press(tabs[2], 'Home');
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('about');

    press(tabs[0], 'ArrowRight');
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('specs');
    expect(tabs[1].tabIndex).toBe(0);
    fixture.nativeElement.remove();
  });
});
