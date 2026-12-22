import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Stepper } from './stepper';

describe('Stepper', () => {
  it('marks the current step and says which steps are done', () => {
    TestBed.configureTestingModule({ imports: [Stepper, translocoTesting()] });
    const fixture = TestBed.createComponent(Stepper);
    fixture.componentRef.setInput('steps', ['Address', 'Delivery', 'Payment', 'Review']);
    fixture.componentRef.setInput('current', 2);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const items = Array.from(element.querySelectorAll('li'));

    expect(element.querySelector('ol')?.getAttribute('aria-label')).toBe('Steps');
    expect(items.map((li) => li.getAttribute('aria-current'))).toEqual([null, null, 'step', null]);
    expect(items[0].textContent).toContain('(Done)');
    expect(items[2].textContent).not.toContain('(Done)');
    expect(items[3].querySelector('.step-mark')?.textContent?.trim()).toBe('4');
  });
});
