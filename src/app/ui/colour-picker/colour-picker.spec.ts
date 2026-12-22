import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { colourHex } from '../../utils/colour-names';
import { PickerOption } from '../picker-option';
import { ColourPicker } from './colour-picker';

const COLOURS: PickerOption[] = [
  { value: '10', label: 'Navy' },
  { value: '11', label: 'ស', colourName: 'White' }, // a Khmer label still finds its colour
  { value: '12', label: 'Moonlight', soldOut: true }, // not in the colour list
];

describe('colour names', () => {
  it('finds a swatch colour whatever the capitals and spaces', () => {
    expect(colourHex('Navy')).toBe('#1f2a4d');
    expect(colourHex('  light   BLUE ')).toBe('#a9c4e8');
    expect(colourHex('Moonlight')).toBeNull();
  });
});

describe('ColourPicker', () => {
  const render = (value: string | null = null) => {
    TestBed.configureTestingModule({ imports: [ColourPicker, translocoTesting()] });
    const fixture = TestBed.createComponent(ColourPicker);
    fixture.componentRef.setInput('options', COLOURS);
    fixture.componentRef.setInput('value', value);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const radios = Array.from(element.querySelectorAll('input[type=radio]')) as HTMLInputElement[];
    const swatches = Array.from(element.querySelectorAll('.colour-swatch')) as HTMLElement[];
    return { fixture, element, radios, swatches };
  };

  it('writes the chosen colour name next to the title', () => {
    const { fixture, element, radios } = render('10');
    expect(element.querySelector('legend')?.textContent).toContain('Colour');
    expect(element.querySelector('.colour-chosen')?.textContent).toBe('Navy');

    radios[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('11');
    expect(element.querySelector('.colour-chosen')?.textContent).toBe('ស');
  });

  it('paints known colours and gives unknown ones a neutral pattern', () => {
    const { swatches } = render();
    expect(swatches[0].style.backgroundColor).toBe('rgb(31, 42, 77)');
    expect(swatches[1].style.backgroundColor).toBe('rgb(255, 255, 255)');
    expect(swatches[2].classList).toContain('is-unknown');
  });

  it('names every colour for screen readers and blocks a sold-out one', () => {
    const { element, radios } = render();
    const labels = Array.from(element.querySelectorAll('.colour-option')).map((label) => label.textContent ?? '');
    expect(labels[0]).toContain('Navy');
    expect(labels[2]).toContain('Out of stock');
    expect(radios[2].disabled).toBeTrue();
  });

  it('can use its own title, let a sold-out colour be picked, and clear the chosen one on a second click', () => {
    const { fixture, element, radios } = render('10');
    fixture.componentRef.setInput('label', 'Color');
    fixture.componentRef.setInput('soldOutSelectable', true);
    fixture.componentRef.setInput('clearable', true);
    fixture.detectChanges();

    expect(element.querySelector('legend')?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Color Navy');

    radios[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBeNull();

    expect(radios[2].disabled).toBeFalse();
    radios[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('12');
  });
});
