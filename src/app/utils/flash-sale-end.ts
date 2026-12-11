import { effect, inject, untracked } from '@angular/core';
import { ClockService } from '../services/clock.service';

// Reloads a page's prices the moment a flash sale on it ends, so the customer
// does not keep seeing a flash price that is no longer valid.
//
// Call it in a component's constructor (it needs Angular's injection context):
//   reloadWhenFlashSaleEnds(
//     () => this.store.lines().map((line) => line.flash_sale?.ends_at),
//     () => this.store.refresh().subscribe(),
//   );
//
// endTimes: the flash sale end times shown on the page (null/undefined = no flash sale)
// reload:   asks the server (or the browser cart) for the prices again
export function reloadWhenFlashSaleEnds(
  endTimes: () => (string | null | undefined)[],
  reload: () => void,
): void {
  const clock = inject(ClockService);
  let reloadedFor: number | null = null; // the end time we already reloaded for (no reload loop)

  effect(() => {
    const ends = endTimes()
      .filter((time): time is string => !!time)
      .map((time) => new Date(time).getTime())
      .filter((ms) => !Number.isNaN(ms));

    // No flash sale on the page: do not even start the clock
    if (ends.length === 0) {
      return;
    }

    const nextEnd = Math.min(...ends);
    // clock.now() changes every second, so this check runs every second while a sale is shown
    if (clock.now() >= nextEnd && reloadedFor !== nextEnd) {
      reloadedFor = nextEnd;
      untracked(reload);
    }
  });
}
