import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { AppNotification } from '../models/notification.model';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { NotificationTextPipe } from '../pipes/notification-text.pipe';
import { NotificationService } from '../services/notification.service';
import { apiErrorMessage } from '../utils/api-error';
import { notificationIcon, notificationLink } from '../utils/notification-view';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { Pagination } from '../ui/pagination/pagination';
import { Tabs } from '../ui/tabs/tabs';

// The full list of the user's notifications, with pages and an "unread only" filter.
// The same page serves /account/notifications (shop) and /admin/notifications (staff):
// the route's data { admin: true } picks the admin's own look (the shop has the new one).
@Component({
  selector: 'app-notifications-page',
  imports: [TranslocoPipe, LocalDatePipe, NotificationTextPipe, PageHeader, Breadcrumbs, EmptyState, Pagination, Tabs],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.css',
})
export class NotificationsPage implements OnInit {
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  readonly isAdmin = inject(ActivatedRoute).snapshot.data['admin'] === true;

  items = signal<AppNotification[]>([]);
  loading = signal(true);
  error = signal('');
  page = signal(1);
  lastPage = signal(1);
  unreadOnly = signal(false);

  // The same unread count as the bell, so both always agree
  unreadCount = this.notificationService.unreadCount;

  readonly icon = notificationIcon;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set('');

    this.notificationService
      .list(this.page(), this.unreadOnly())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.items.set(response.data);
          this.lastPage.set(response.meta.last_page);
          this.notificationService.unreadCount.set(response.meta.unread_count);
        },
        error: (err) => this.error.set(apiErrorMessage(err)),
      });
  }

  showUnreadOnly(unreadOnly: boolean): void {
    this.unreadOnly.set(unreadOnly);
    this.page.set(1);
    this.load();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.page.set(page);
    this.load();
  }

  // A click: mark it read here and in the bell, then open its order or product
  open(notification: AppNotification): void {
    if (!notification.read) {
      this.notificationService.markRead(notification.id).subscribe({ error: () => {} });
      this.items.update((list) =>
        list.map((item) => (item.id === notification.id ? { ...item, read: true } : item)),
      );
    }

    const link = notificationLink(notification);
    if (link) {
      this.router.navigateByUrl(link);
    }
  }

  markAllRead(): void {
    this.notificationService.markAllRead().subscribe({
      next: () => {
        // In the "unread only" view nothing is left; otherwise every row turns read
        if (this.unreadOnly()) {
          this.load();
        } else {
          this.items.update((list) => list.map((item) => ({ ...item, read: true })));
        }
      },
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }
}
