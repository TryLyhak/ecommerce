import { Component, computed, effect, inject, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ClockService } from '../services/clock.service';

// A flash sale countdown: "⚡ Ends in 1d 02:14:09".
// It only DISPLAYS time. Prices are always decided by the server.
@Component({
  imports: [TranslocoPipe],
  selector: 'app-countdown',
  standalone: true,
  templateUrl: './countdown.html',
  styleUrl: './countdown.css',
})
export class Countdown {
  private clock = inject(ClockService);

  // The moment the sale ends (ISO time from the API)
  readonly endsAt = input.required<string>();
  // small = on a product card, large = on the product page and the homepage
  readonly size = input<'small' | 'large'>('small');
  // Optional text before the time, e.g. the sale name
  readonly label = input('');

  // Fires once when the time is up, so the page can ask the server for the new price
  readonly ended = output<void>();

  // Milliseconds left (never below 0). Recalculated every second by the shared clock.
  readonly remainingMs = computed(() =>
    Math.max(0, new Date(this.endsAt()).getTime() - this.clock.now()),
  );

  readonly isOver = computed(() => this.remainingMs() === 0);

  // The time parts, each with two digits: { days: 1, hours: '02', minutes: '14', seconds: '09' }
  readonly parts = computed(() => {
    const totalSeconds = Math.floor(this.remainingMs() / 1000);
    const pad = (value: number) => String(value).padStart(2, '0');

    return {
      days: Math.floor(totalSeconds / 86400),
      hours: pad(Math.floor((totalSeconds % 86400) / 3600)),
      minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
      seconds: pad(totalSeconds % 60),
    };
  });

  private endedSent = false;

  constructor() {
    // When the time reaches 0, tell the parent (only once per end time)
    effect(() => {
      if (!this.isOver()) {
        this.endedSent = false; // a new end time was given: allow a new "ended"
      } else if (!this.endedSent) {
        this.endedSent = true;
        this.ended.emit();
      }
    });
  }
}
