import { Component, computed, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartStore } from '../../services/cart-store.service';

// The friendly names of the roles
const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Administrator',
  store_manager: 'Store Manager',
  product_manager: 'Product Manager',
  order_staff: 'Order Staff',
  customer_support: 'Customer Support',
};

import { LanguageSwitcher } from '../../language-switcher/language-switcher';
import { ThemeToggle } from '../../theme-toggle/theme-toggle';
@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeToggle, LanguageSwitcher],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  readonly auth = inject(AuthService);
  private router = inject(Router);
  private cartStore = inject(CartStore);

  // Every menu item. "ready" is false until its page is built in a later step.
  private menu = [
    {
      label: 'Dashboard',
      path: '/admin',
      icon: 'bi-speedometer2',
      permission: null,
      exact: true,
      ready: true,
    },
    {
      label: 'Orders',
      path: '/admin/orders',
      icon: 'bi-receipt',
      permission: 'orders.view',
      exact: false,
      ready: true,
    },
    {
      label: 'Customers',
      path: '/admin/customers',
      icon: 'bi-people',
      permission: 'customers.view',
      exact: false,
      ready: true,
    },
    {
      label: 'Staff',
      path: '/admin/staff',
      icon: 'bi-person-badge',
      permission: 'staff.manage',
      exact: false,
      ready: true,
    },
    {
      label: 'Audit trail',
      path: '/admin/audit',
      icon: 'bi-journal-text',
      permission: 'audit.view',
      exact: false,
      ready: true,
    },
    {
      label: 'Reviews',
      path: '/admin/reviews',
      icon: 'bi-star',
      permission: 'reviews.moderate',
      exact: false,
      ready: true,
    },
    {
      label: 'Coupons',
      path: '/admin/coupons',
      icon: 'bi-ticket-perforated',
      permission: 'promotions.manage',
      exact: false,
      ready: true,
    },
    {
      label: 'Flash sales',
      path: '/admin/flash-sales',
      icon: 'bi-lightning-charge',
      permission: 'promotions.manage',
      exact: false,
      ready: true,
    },
    {
      label: 'Products',
      path: '/admin/products',
      icon: 'bi-box-seam',
      permission: 'products.view',
      exact: false,
      ready: true,
    },
    {
      label: 'Product options',
      path: '/admin/options',
      icon: 'bi-sliders',
      permission: 'products.update',
      exact: false,
      ready: true,
    },
    {
      label: 'Categories',
      path: '/admin/categories',
      icon: 'bi-diagram-3',
      permission: 'categories.view',
      exact: false,
      ready: true,
    },
    {
      label: 'Delivery fees',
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

  roleLabel = computed(() =>
    this.auth
      .roles()
      .map((role) => ROLE_LABELS[role] ?? role)
      .join(', '),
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
