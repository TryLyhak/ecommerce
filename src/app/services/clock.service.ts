import { Injectable, signal } from '@angular/core';

// ONE clock for the whole shop. Every countdown reads now(), so 20 product cards
// share a single timer instead of starting 20 timers of their own.
@Injectable({
  providedIn: 'root',
})
export class ClockService {
  // How far the device's clock is from the server's clock, in milliseconds
  private offsetMs = 0;

  private readonly time = signal(Date.now());
  private timer: ReturnType<typeof setInterval> | undefined;

  // The current time in milliseconds (server time when we know it). Updates every second.
  now(): number {
    this.start();
    return this.time();
  }

  // The server said what time it is: remember the difference with this device
  syncWithServer(serverTimeIso: string): void {
    const serverMs = new Date(serverTimeIso).getTime();

    if (!Number.isNaN(serverMs)) {
      this.offsetMs = serverMs - Date.now();
      this.time.set(Date.now() + this.offsetMs);
    }
  }

  // The timer only starts when a countdown is shown for the first time
  private start(): void {
    if (this.timer !== undefined) {
      return;
    }

    this.timer = setInterval(() => this.time.set(Date.now() + this.offsetMs), 1000);
  }
}
