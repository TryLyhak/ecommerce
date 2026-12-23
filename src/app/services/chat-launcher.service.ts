import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService } from './auth.service';

// A request to open the chat panel, and the button that asked (focus goes back to it on close)
export interface ChatOpenRequest {
  opener: HTMLElement | null;
}

// Lets any page open the floating chat widget (for example the contact page's "Chat with us" button).
// The widget itself lives in the app shell and listens to `request`.
@Injectable({ providedIn: 'root' })
export class ChatLauncher {
  private auth = inject(AuthService);

  // Same rule as the widget: guests (who are asked to sign in) and customers. Staff answer chats in the admin.
  readonly available = computed(
    () => !this.auth.isLoggedIn() || (this.auth.profileLoaded() && !this.auth.isStaff()),
  );

  // A new object every time, so the widget sees each click (even two in a row)
  readonly request = signal<ChatOpenRequest | null>(null);

  open(opener: HTMLElement | null = null): void {
    this.request.set({ opener });
  }

  // The widget calls this once it has opened the panel, so an old request is never used twice
  // (for example when the widget is drawn again after a visit to the admin area)
  clear(): void {
    this.request.set(null);
  }
}
