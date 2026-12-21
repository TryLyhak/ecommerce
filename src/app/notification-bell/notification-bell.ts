import { Component, ElementRef, HostListener, computed, inject, input, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { AppNotification } from '../models/notification.model';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { NotificationTextPipe } from '../pipes/notification-text.pipe';
import { NotificationService } from '../services/notification.service';
import { notificationIcon, notificationLink } from '../utils/notification-view';

// The bell with the unread badge and a dropdown of the latest notifications.
// Used in the shop header (listLink = /account/notifications) and the admin top bar (/admin/notifications).
@Component({
  selector: 'app-notification-bell',
  imports: [RouterLink, TranslocoPipe, LocalDatePipe, NotificationTextPipe],
  templateUrl: './notification-bell.html',
  styleUrl: './notification-bell.css',
})
export class NotificationBell {
  private notifications = inject(NotificationService);
  private router = inject(Router);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private bellButton = viewChild.required<ElementRef<HTMLButtonElement>>('bellButton');

  // The full list page this bell's "View all" link opens
  listLink = input('/account/notifications');

  open = signal(false);
  latest = this.notifications.latest;
  unreadCount = this.notifications.unreadCount;

  // "9+" keeps the badge small
  badgeText = computed(() => (this.unreadCount() > 9 ? '9+' : String(this.unreadCount())));

  readonly icon = notificationIcon;

  toggle(): void {
    this.open.update((isOpen) => !isOpen);
    // Opening the dropdown is a good moment to ask for news
    if (this.open()) {
      this.notifications.refresh();
    }
  }

  close(): void {
    this.open.set(false);
  }

  // A click on a notification: mark it read, then open its order or product
  openNotification(notification: AppNotification): void {
    if (!notification.read) {
      this.notifications.markRead(notification.id).subscribe({ error: () => {} });
    }
    this.close();

    const link = notificationLink(notification);
    if (link) {
      this.router.navigateByUrl(link);
    }
  }

  markAllRead(): void {
    this.notifications.markAllRead().subscribe({ error: () => {} });
  }

  // Close when the user clicks anywhere outside the bell
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  // Close with the Escape key. If the keyboard focus was in the panel, it goes back to the bell
  // (otherwise it would be lost, because the panel and its buttons disappear).
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.open()) {
      return;
    }
    const focusWasInside = this.host.nativeElement.contains(document.activeElement);
    this.close();
    if (focusWasInside) {
      this.bellButton().nativeElement.focus();
    }
  }
}
