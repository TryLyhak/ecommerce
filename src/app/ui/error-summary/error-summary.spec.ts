import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { ErrorSummary } from './error-summary';

describe('ErrorSummary', () => {
  const render = () => {
    TestBed.configureTestingModule({ imports: [ErrorSummary, translocoTesting()] });
    const fixture = TestBed.createComponent(ErrorSummary);
    fixture.componentRef.setInput('problems', [{ fieldId: 'test-phone', message: 'Enter a phone number.' }]);
    fixture.detectChanges();
    const field = document.createElement('input');
    field.id = 'test-phone';
    document.body.append(fixture.nativeElement, field);
    return { fixture, field, element: fixture.nativeElement as HTMLElement };
  };

  it('can take the focus, then each link moves the focus to its field', () => {
    const { fixture, field, element } = render();
    expect(element.querySelector('h2')?.textContent).toContain('Please check these fields');

    fixture.componentInstance.focus();
    expect(document.activeElement).toBe(element.querySelector('.error-summary'));

    (element.querySelector('a') as HTMLAnchorElement).click();
    expect(document.activeElement).toBe(field);
    field.remove();
    element.remove();
  });

  it('shows nothing when there are no problems', () => {
    TestBed.configureTestingModule({ imports: [ErrorSummary, translocoTesting()] });
    const fixture = TestBed.createComponent(ErrorSummary);
    fixture.componentRef.setInput('problems', []);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.error-summary')).toBeNull();
  });
});
