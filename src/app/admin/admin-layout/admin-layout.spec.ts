import { TestBed } from '@angular/core/testing';
import { Component, computed, input, signal } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AuthService } from '../../services/auth.service';
import { AdminChatService } from '../../services/admin-chat.service';
import { NotificationBell } from '../../notification-bell/notification-bell';
import { AdminLayout } from './admin-layout';

// The real bell polls the API; this test is about the menu only
@Component({ selector: 'app-notification-bell', template: '' })
class FakeBell {
  readonly listLink = input('');
}

@Component({ template: '' })
class EmptyPage {}

describe('AdminLayout menu drawer (phones)', () => {
  const setup = async () => {
    TestBed.configureTestingModule({
      imports: [AdminLayout, translocoTesting()],
      providers: [
        provideRouter([{ path: 'admin/orders', component: EmptyPage }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            user: signal({ id: 1, name: 'Scott', language: 'en' }),
            roles: signal(['super_admin']),
            isLoggedIn: computed(() => true),
            hasPermission: () => true,
            logout: () => of(null),
          },
        },
        { provide: AdminChatService, useValue: { unreadTotal: signal(0), start: () => {} } },
      ],
    }).overrideComponent(AdminLayout, {
      remove: { imports: [NotificationBell] },
      add: { imports: [FakeBell] },
    });
    const fixture = TestBed.createComponent(AdminLayout);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page); // so focus() really moves focus
    return { fixture, page, layout: fixture.componentInstance };
  };

  afterEach(() => (document.body.style.overflow = ''));

  it('opens from the menu button and says so to screen readers', async () => {
    const { fixture, page, layout } = await setup();
    const button = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeTrue();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('.admin-sidebar')!.classList).toContain('open');
    expect(page.querySelector('.drawer-backdrop')).not.toBeNull();
    page.remove();
  });

  it('a long menu scrolls by itself: the logo, "Back to shop" and "Log out" always stay in view', async () => {
    const { page } = await setup();
    const sidebar = page.querySelector<HTMLElement>('.admin-sidebar')!;
    const menu = page.querySelector<HTMLElement>('.admin-menu')!;
    sidebar.style.height = '400px'; // a short screen: the full menu does not fit

    // Scroll everything as far down as it goes
    sidebar.scrollTop = 9999;
    menu.scrollTop = 9999;
    const box = sidebar.getBoundingClientRect();
    const brand = page.querySelector('.admin-brand')!.getBoundingClientRect();
    const footer = page.querySelector('.sidebar-footer')!.getBoundingClientRect();

    expect(menu.scrollHeight).withContext('the menu list itself scrolls').toBeGreaterThan(menu.clientHeight);
    expect(sidebar.scrollTop).withContext('the side menu as a whole does not scroll').toBe(0);
    expect(brand.top).withContext('the logo stays at the top').toBeGreaterThanOrEqual(box.top);
    expect(footer.bottom).withContext('the buttons stay at the bottom').toBeLessThanOrEqual(box.bottom + 0.5);
    page.remove();
  });

  it('closes on Escape and gives focus back to the menu button', async () => {
    const { fixture, page, layout } = await setup();
    // The menu button only exists on phones (CSS hides it above 767 px), and a hidden button
    // cannot take the focus. Show it here, so the test proves the same thing in any window size.
    const toggle = page.querySelector<HTMLButtonElement>('.menu-toggle')!;
    toggle.style.display = 'inline-flex';
    expect(toggle.offsetParent).withContext('the button is visible, so it can take the focus').not.toBeNull();
    layout.openMenu();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    expect(document.activeElement).toBe(toggle);
    page.remove();
  });

  it('closes after choosing a page', async () => {
    const { fixture, page, layout } = await setup();
    layout.openMenu();
    fixture.detectChanges();

    await TestBed.inject(Router).navigateByUrl('/admin/orders');
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    page.remove();
  });

  it('closes when the dark layer behind it is tapped', async () => {
    const { fixture, page, layout } = await setup();
    layout.openMenu();
    fixture.detectChanges();

    page.querySelector<HTMLElement>('.drawer-backdrop')!.click();
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    page.remove();
  });
});


// Part 9: the grouped menu shows exactly the pages each role's permissions allow (as before).
// The permission lists are copied from the API's RolePermissionSeeder.
describe('AdminLayout menu per role', () => {
  const ROLE_PERMISSIONS: Record<string, string[]> = {
    store_manager: [
      'products.view', 'products.create', 'products.update', 'products.delete',
      'categories.view', 'categories.create', 'categories.update', 'categories.delete',
      'inventory.view', 'inventory.update', 'inventory.adjust',
      'orders.view', 'orders.update_status', 'orders.cancel', 'customers.view', 'loyalty.adjust',
      'payments.view', 'payments.verify', 'payments.refund', 'promotions.manage',
      'reports.view', 'reports.export', 'reviews.moderate', 'chat.view', 'chat.reply',
    ],
    product_manager: [
      'products.view', 'products.create', 'products.update', 'products.delete',
      'categories.view', 'categories.create', 'categories.update', 'categories.delete',
      'inventory.view', 'inventory.update', 'inventory.adjust',
    ],
    order_staff: ['orders.view', 'orders.update_status', 'orders.cancel', 'payments.view'],
    customer_support: ['chat.view', 'chat.reply', 'orders.view', 'customers.view', 'reviews.moderate'],
  };

  const setup = (role: string, permissions: string[] | 'all') => {
    TestBed.configureTestingModule({
      imports: [AdminLayout, translocoTesting()],
      providers: [
        provideRouter([{ path: 'admin/orders', component: EmptyPage, title: 'admin.titles.orders' }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            user: signal({ id: 1, name: 'QA', language: 'en' }),
            roles: signal([role]),
            isLoggedIn: computed(() => true),
            hasPermission: (name: string) => permissions === 'all' || permissions.includes(name),
            logout: () => of(null),
          },
        },
        { provide: AdminChatService, useValue: { unreadTotal: signal(0), start: () => {} } },
      ],
    }).overrideComponent(AdminLayout, {
      remove: { imports: [NotificationBell] },
      add: { imports: [FakeBell] },
    });
    const fixture = TestBed.createComponent(AdminLayout);
    fixture.detectChanges();
    return fixture;
  };

  // The menu links in order, and the group names shown
  const menuOf = (page: HTMLElement) => ({
    links: Array.from(page.querySelectorAll('.admin-menu a.menu-link')).map((link) => link.getAttribute('href')),
    groups: Array.from(page.querySelectorAll('.menu-group-title')).map((title) => title.id.replace('menu-group-', '')),
  });

  it('super admin: every page, in 7 groups', () => {
    const { links, groups } = menuOf(setup('super_admin', 'all').nativeElement);

    expect(links).toEqual([
      '/admin',
      '/admin/orders', '/admin/payments', '/admin/coupons', '/admin/flash-sales', '/admin/banners',
      '/admin/products', '/admin/options', '/admin/categories', '/admin/stock', '/admin/reviews',
      '/admin/customers', '/admin/staff',
      '/admin/delivery',
      '/admin/reports', '/admin/audit',
      '/admin/chat',
    ]);
    expect(groups).toEqual(['sales', 'catalog', 'people', 'settings', 'insights', 'support']);
  });

  it('store manager (qa.manager): no staff, audit or delivery', () => {
    const { links } = menuOf(setup('store_manager', ROLE_PERMISSIONS['store_manager']).nativeElement);

    expect(links).toEqual([
      '/admin',
      '/admin/orders', '/admin/payments', '/admin/coupons', '/admin/flash-sales', '/admin/banners',
      '/admin/products', '/admin/options', '/admin/categories', '/admin/stock', '/admin/reviews',
      '/admin/customers',
      '/admin/reports',
      '/admin/chat',
    ]);
  });

  it('product manager (qa.product): catalog only, and no empty group names', () => {
    const { links, groups } = menuOf(setup('product_manager', ROLE_PERMISSIONS['product_manager']).nativeElement);

    expect(links).toEqual(['/admin', '/admin/products', '/admin/options', '/admin/categories', '/admin/stock']);
    expect(groups).toEqual(['catalog']);
  });

  it('order staff (qa.orders): orders and payments', () => {
    const { links, groups } = menuOf(setup('order_staff', ROLE_PERMISSIONS['order_staff']).nativeElement);

    expect(links).toEqual(['/admin', '/admin/orders', '/admin/payments']);
    expect(groups).toEqual(['sales']);
  });

  it('customer support (qa.support): orders, reviews, customers and chat', () => {
    const { links, groups } = menuOf(setup('customer_support', ROLE_PERMISSIONS['customer_support']).nativeElement);

    expect(links).toEqual(['/admin', '/admin/orders', '/admin/reviews', '/admin/customers', '/admin/chat']);
    expect(groups).toEqual(['sales', 'catalog', 'people', 'support']);
  });

  it('each group list is named by its group, and the page title is not repeated in the top bar', async () => {
    const fixture = setup('order_staff', ROLE_PERMISSIONS['order_staff']);
    const page: HTMLElement = fixture.nativeElement;
    const list = page.querySelector('#menu-group-sales + .menu-list');
    expect(list?.getAttribute('aria-labelledby')).toBe('menu-group-sales');

    await TestBed.inject(Router).navigateByUrl('/admin/orders');
    fixture.detectChanges();
    // Each page shows its title once, in its own h1
    expect(page.querySelector('.admin-topbar .topbar-title')).toBeNull();
    expect(page.querySelector('a.menu-link[href="/admin/orders"]')?.getAttribute('aria-current')).toBe('page');
  });
});
