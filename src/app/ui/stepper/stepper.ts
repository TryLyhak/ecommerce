import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// The checkout steps: 1 Address, 2 Delivery, 3 Payment, 4 Review. Steps before the current one
// get a check mark (and the hidden word "Done" for screen readers); the current one is marked
// with aria-current="step". It only shows where you are: it does not change any checkout logic.
// Use it like: <app-stepper [steps]="['Address', 'Delivery', 'Payment', 'Review']" [current]="1" />
@Component({
  selector: 'app-stepper',
  imports: [TranslocoPipe],
  templateUrl: './stepper.html',
  styleUrl: './stepper.css',
})
export class Stepper {
  readonly steps = input.required<string[]>();
  /** The current step, counted from 0 */
  readonly current = input.required<number>();
}
