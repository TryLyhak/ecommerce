import { Injectable, signal } from '@angular/core';

// A page could not open because the server did not answer (not because the user must sign in).
// The app shows "We couldn't open this page" with a "Try again" button (see app.html).
@Injectable({
  providedIn: 'root',
})
export class PageLoadError {
  // The address of the page that could not open, or null when all is well
  readonly failedUrl = signal<string | null>(null);

  show(url: string): void {
    this.failedUrl.set(url);
  }

  clear(): void {
    this.failedUrl.set(null);
  }
}
