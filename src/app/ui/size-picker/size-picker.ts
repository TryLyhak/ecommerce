import { Component, input, model } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { PickerOption } from '../picker-option';

// Size boxes (S, M, L...). Under the boxes are real radio buttons, so the keyboard works
// like everywhere else: Tab into the group, arrow keys to move, the screen reader reads
// "M, 2 of 5". Sold-out sizes are crossed out and cannot be chosen.
// Use it like: <app-size-picker [options]="sizes()" [(value)]="chosenSize" />
@Component({
  selector: 'app-size-picker',
  imports: [TranslocoPipe],
  templateUrl: './size-picker.html',
  styleUrl: './size-picker.css',
})
export class SizePicker {
  readonly options = input.required<PickerOption[]>();

  /** The chosen option's value (null: nothing chosen yet) */
  readonly value = model<string | null>(null);

  /** The radio group name: give each picker on the same page its own */
  readonly name = input('size');

  /** The group title. Empty = "Size". Other options (e.g. "Storage") use the same boxes with their own title. */
  readonly label = input('');

  /** true: a sold-out choice can still be picked (the page then says "Out of stock").
   *  The product page works like this, so its rules stay the same. */
  readonly soldOutSelectable = input(false);

  /** true: a click (or Space) on the chosen box takes the choice away again */
  readonly clearable = input(false);

  // A click on the box that is already chosen. (A click on another box changes the radio,
  // and (change) handles that: at this moment value() is still the old choice.)
  protected onClick(option: PickerOption): void {
    if (this.clearable() && this.value() === option.value) {
      this.value.set(null);
    }
  }
}
