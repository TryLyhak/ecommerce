import { Component, computed, effect, inject, untracked } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartStore } from '../../services/cart-store.service';
import { AdminChatService } from '../../services/admin-chat.service';
import { AdminSharedStyles } from '../admin-shared-styles';

import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageSwitcher } from '../../language-switcher/language-switcher';
import { ThemeToggle } from '../../theme-toggle/theme-toggle';
import { NotificationBell } from '../../notification-bell/notification-bell';

// The role names are translation keys: admin.roles.super_admin and so on (public/i18n/admin/*.json)
@Component({
  selector: 'app-admin-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ThemeToggle,
    LanguageSwitcher,
    NotificationBell,
    TranslocoPipe,
    AdminSharedStyles,
  ],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  readonly auth = inject(AuthService);
  private router = inject(Router);
  private cartStore = inject(CartStore);
  private adminChat = inject(AdminChatService);

  // Unread customer chat messages: the badge on the "Support chat" menu item
  readonly chatUnread = this.adminChat.unreadTotal;

  constructor() {
    // Staff who can see chats join the live staff channel (it feeds the menu badge)
    effect(() => {
      if (this.auth.hasPermission('chat.view')) {
        untracked(() => this.adminChat.start());
      }
    });
  }

  // Every menu item. "ready" is false until its page is built in a later step.
  private menu = [
    {
      labelKey: 'admin.menu.dashboard',
      path: '/admin',
      icon: 'bi-speedometer2',
      permission: null,
      exact: true,
      ready: true,
    },
    {
      labelKey: 'admin.menu.orders',
      path: '/admin/orders',
      icon: 'bi-receipt',
      permission: 'orders.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.customers',
      path: '/admin/customers',
      icon: 'bi-people',
      permission: 'customers.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.staff',
      path: '/admin/staff',
      icon: 'bi-person-badge',
      permission: 'staff.manage',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.audit',
      path: '/admin/audit',
      icon: 'bi-journal-text',
      permission: 'audit.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.chat',
      path: '/admin/chat',
      icon: 'bi-chat-dots',
      permission: 'chat.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.reviews',
      path: '/admin/reviews',
      icon: 'bi-star',
      permission: 'reviews.moderate',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.coupons',
      path: '/admin/coupons',
      icon: 'bi-ticket-perforated',
      permission: 'promotions.manage',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.flashSales',
      path: '/admin/flash-sales',
      icon: 'bi-lightning-charge',
      permission: 'promotions.manage',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.products',
      path: '/admin/products',
      icon: 'bi-box-seam',
      permission: 'products.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.options',
      path: '/admin/options',
      icon: 'bi-sliders',
      permission: 'products.update',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.categories',
      path: '/admin/categories',
      icon: 'bi-diagram-3',
      permission: 'categories.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.delivery',
      path: '/admin/delivery',
      icon: 'bi-truck',
      permission: 'settings.manage',
      exact: false,
      ready: true,
    },
  ];

  // Only the items this person's permissions allow
  visibleMenu = computed(() =>
    this.menu.filter(
      (item) =>
        item.permission === null || this.auth.hasPermission(item.permission),
    ),
  );

  logout(): void {
    const finish = () => {
      this.cartStore.reset();
      this.router.navigateByUrl('/');
    };
    // The session is cleared even if the request fails, so we leave the page either way
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
}
