import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { PickerOption } from '../picker-option';
import { SizePicker } from './size-picker';

const SIZES: PickerOption[] = [
  { value: '1', label: 'S' },
  { value: '2', label: 'M' },
  { value: '3', label: 'L', soldOut: true },
];

describe('SizePicker', () => {
  const render = (value: string | null = null) => {
    TestBed.configureTestingModule({ imports: [SizePicker, translocoTesting()] });
    const fixture = TestBed.createComponent(SizePicker);
    fixture.componentRef.setInput('options', SIZES);
    fixture.componentRef.setInput('value', value);
    fixture.detectChanges();
    const radios = Array.from(fixture.nativeElement.querySelectorAll('input[type=radio]')) as HTMLInputElement[];
    return { fixture, radios, element: fixture.nativeElement as HTMLElement };
  };

  it('shows one radio button per size inside a titled group', () => {
    const { radios, element } = render();
    expect(element.querySelector('legend')?.textContent?.trim()).toBe('Size');
    expect(radios.map((radio) => radio.value)).toEqual(['1', '2', '3']);
    expect(radios.every((radio) => radio.name === 'size')).toBeTrue();
  });

  it('marks the chosen size and reports a new choice', () => {
    const { fixture, radios } = render('1');
    expect(radios[0].checked).toBeTrue();

    radios[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('2');
  });

  it('crosses out a sold-out size, says so, and does not let it be chosen', () => {
    const { fixture, radios, element } = render();
    const soldOut = element.querySelectorAll('.size-option')[2];

    expect(radios[2].disabled).toBeTrue();
    expect(soldOut.classList).toContain('is-sold-out');
    expect(soldOut.textContent).toContain('Out of stock');

    radios[2].click();
    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('can use its own title, let a sold-out size be picked, and clear the chosen one on a second click', () => {
    const { fixture, radios, element } = render('2');
    fixture.componentRef.setInput('label', 'Storage');
    fixture.componentRef.setInput('soldOutSelectable', true);
    fixture.componentRef.setInput('clearable', true);
    fixture.detectChanges();

    expect(element.querySelector('legend')?.textContent?.trim()).toBe('Storage');

    // the chosen box again: no choice any more
    radios[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBeNull();
    expect(radios[1].checked).toBeFalse();

    // a sold-out size can be picked, and still says so
    expect(radios[2].disabled).toBeFalse();
    radios[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('3');
    expect(element.querySelectorAll('.size-option')[2].textContent).toContain('Out of stock');
  });
});
