import { Component, computed, input, model } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { colourHex } from '../../utils/colour-names';
import { PickerOption } from '../picker-option';

// Round colour swatches with the chosen colour's name written next to the title
// ("Colour: Navy"), so nobody has to guess a colour from the circle alone.
// Real radio buttons underneath, like the size picker.
// Use it like: <app-colour-picker [options]="colours()" [(value)]="chosenColour" />
@Component({
  selector: 'app-colour-picker',
  imports: [TranslocoPipe],
  templateUrl: './colour-picker.html',
  styleUrl: './colour-picker.css',
})
export class ColourPicker {
  readonly options = input.required<PickerOption[]>();
  readonly value = model<string | null>(null);
  readonly name = input('colour');

  /** The group title. Empty = "Colour". */
  readonly label = input('');

  /** true: a sold-out colour can still be picked (the page then says "Out of stock") */
  readonly soldOutSelectable = input(false);

  /** true: a click (or Space) on the chosen colour takes the choice away again */
  readonly clearable = input(false);

  // A click on the colour that is already chosen (see SizePicker.onClick)
  protected onClick(option: PickerOption): void {
    if (this.clearable() && this.value() === option.value) {
      this.value.set(null);
    }
  }

  /** The chosen colour's name, shown after the title */
  readonly chosenLabel = computed(() => this.options().find((option) => option.value === this.value())?.label ?? '');

  /** The swatch colour; a colour that is not in our list gets a neutral striped swatch */
  swatch(option: PickerOption): string | null {
    return colourHex(option.colourName ?? option.label);
  }
}
