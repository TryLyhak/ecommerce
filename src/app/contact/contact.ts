import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ChatLauncher } from '../services/chat-launcher.service';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';

// The contact page: the real ways to reach the shop (chat, email, phone) and where it is based.
@Component({
  selector: 'app-contact',
  imports: [TranslocoPipe, PageHeader, Breadcrumbs],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private launcher = inject(ChatLauncher);

  // Staff do not get the shop chat (they answer it in the admin), so they do not see the button
  readonly chatAvailable = this.launcher.available;

  // Open the floating chat; focus comes back to this button when the chat is closed
  openChat(button: HTMLElement): void {
    this.launcher.open(button);
  }
}
