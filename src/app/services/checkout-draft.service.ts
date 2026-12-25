import { Injectable, effect, inject } from '@angular/core';
import { AuthService } from './auth.service';

// What the customer chose on the checkout page, kept while they visit another page
// (e.g. "Add address") and come back. Only the coupon code, the points and the note:
// nothing sensitive, and only in memory (a page reload forgets it).
// The server checks the coupon and the points again when the checkout page asks for its quote.
export interface CheckoutChoices {
  coupon: string | null;
  points: number | null;
  note: string;
}

@Injectable({
  providedIn: 'root',
})
export class CheckoutDraft {
  private auth = inject(AuthService);
  // The choices, and whose they are (so another customer on this browser never sees them)
  private saved: { userId: number; choices: CheckoutChoices } | null = null;

  constructor() {
    // Signing out (or a session that expired) forgets the choices: the next person starts fresh
    effect(() => {
      if (!this.auth.isLoggedIn()) {
        this.clear();
      }
    });
  }

  save(choices: CheckoutChoices): void {
    const userId = this.auth.user()?.id;
    const empty = !choices.coupon && !choices.points && !choices.note.trim();
    // Signed out already (the checkout can close after the sign-out): keep nothing
    this.saved = empty || userId === undefined ? null : { userId, choices: { ...choices } };
  }

  // The saved choices of the customer signed in now (or null)
  read(): CheckoutChoices | null {
    const saved = this.saved;
    if (!saved || saved.userId !== this.auth.user()?.id) {
      return null;
    }
    return { ...saved.choices };
  }

  // After the order is placed, and on sign out
  clear(): void {
    this.saved = null;
  }
}
