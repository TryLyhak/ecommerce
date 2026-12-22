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
}
