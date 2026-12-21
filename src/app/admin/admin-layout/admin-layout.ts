import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import {
  NavigationEnd,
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

  // Phones: is the menu drawer open? (On wider screens the menu is always shown.)
  readonly menuOpen = signal(false);
  private sidebar = viewChild.required<ElementRef<HTMLElement>>('sidebar');
  private menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private destroyRef = inject(DestroyRef);

  constructor() {
    // A chosen page closes the drawer
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.closeMenu(false));

    // While the drawer is open, the page behind it does not scroll
    effect(() => {
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
    this.destroyRef.onDestroy(() => (document.body.style.overflow = ''));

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
      labelKey: 'admin.menu.payments',
      path: '/admin/payments',
      icon: 'bi-credit-card',
      permission: 'payments.view',
      exact: false,
      ready: true,
    },
    {
      labelKey: 'admin.menu.reports',
      path: '/admin/reports',
      icon: 'bi-bar-chart-line',
      permission: 'reports.view',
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
      labelKey: 'admin.menu.banners',
      path: '/admin/banners',
      icon: 'bi-images',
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
      labelKey: 'admin.menu.stock',
      path: '/admin/stock',
      icon: 'bi-clock-history',
      permission: 'inventory.view',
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

  openMenu(): void {
    this.menuOpen.set(true);
    // Move keyboard focus into the drawer (after it has become visible)
    setTimeout(() => this.focusables()[0]?.focus());
  }

  // returnFocus: give focus back to the menu button (not after a navigation,
  // where the new page should take over)
  closeMenu(returnFocus = true): void {
    if (!this.menuOpen()) {
      return;
    }
    this.menuOpen.set(false);
    if (returnFocus) {
      this.menuButton().nativeElement.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  // Tab and Shift+Tab stay inside the open drawer (the page behind it is covered)
  trapFocus(event: KeyboardEvent): void {
    if (!this.menuOpen() || event.key !== 'Tab') {
      return;
    }
    const items = this.focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusables(): HTMLElement[] {
    return Array.from(
      this.sidebar().nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    ).filter((element) => element.offsetParent !== null);
  }

  logout(): void {
    const finish = () => {
      this.cartStore.reset();
      this.router.navigateByUrl('/');
    };
    // The session is cleared even if the request fails, so we leave the page either way
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
}
