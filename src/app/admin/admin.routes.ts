import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { TranslocoService, provideTranslocoScope } from '@jsverse/transloco';
import { catchError, of } from 'rxjs';
import { permissionGuard } from '../guards/permission.guard';
import { unsavedChangesGuard } from './unsaved-changes.guard';

// Loads the admin texts (public/i18n/admin/en.json or km.json) before the first admin page shows.
// They live in their own "admin" scope, so customers in the shop never download them.
// In the templates the keys start with "admin.", e.g. 'admin.menu.orders' | transloco
const adminTranslations: ResolveFn<unknown> = () => {
  const transloco = inject(TranslocoService);
  return transloco
    .load(`admin/${transloco.getActiveLang()}`)
    // If the file cannot load, the page still opens (the keys show instead of the text)
    .pipe(catchError(() => of(null)));
};

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    // Any staff member may enter. Each page added later asks for its own permission.
    canActivate: [permissionGuard()],
    providers: [provideTranslocoScope('admin')],
    resolve: { translations: adminTranslations },
    loadComponent: () =>
      import('./admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'admin.titles.dashboard',
        loadComponent: () =>
          import('./admin-home/admin-home').then((m) => m.AdminHome),
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: 'orders',
        title: 'admin.titles.orders',
        canActivate: [permissionGuard('orders.view')],
        loadComponent: () =>
          import('./admin-orders/admin-orders').then((m) => m.AdminOrders),
      },
      {
        path: 'orders/:id',
        title: 'admin.titles.order',
        canActivate: [permissionGuard('orders.view')],
        loadComponent: () =>
          import('./admin-order-detail/admin-order-detail').then(
            (m) => m.AdminOrderDetail,
          ),
      },
      {
        path: 'payments',
        title: 'admin.titles.payments',
        canActivate: [permissionGuard('payments.view')],
        loadComponent: () =>
          import('./admin-payments/admin-payments').then((m) => m.AdminPayments),
      },
      {
        path: 'payments/:id',
        title: 'admin.titles.payment',
        canActivate: [permissionGuard('payments.view')],
        loadComponent: () =>
          import('./admin-payment-detail/admin-payment-detail').then(
            (m) => m.AdminPaymentDetail,
          ),
      },
      {
        path: 'customers',
        title: 'admin.titles.customers',
        canActivate: [permissionGuard('customers.view')],
        loadComponent: () =>
          import('./admin-customers/admin-customers').then(
            (m) => m.AdminCustomers,
          ),
      },
      {
        path: 'customers/:id',
        title: 'admin.titles.customer',
        canActivate: [permissionGuard('customers.view')],
        loadComponent: () =>
          import('./admin-customer-detail/admin-customer-detail').then(
            (m) => m.AdminCustomerDetail,
          ),
      },
      {
        path: 'staff',
        title: 'admin.titles.staff',
        canActivate: [permissionGuard('staff.manage')],
        loadComponent: () =>
          import('./admin-staff/admin-staff').then((m) => m.AdminStaff),
      },
      {
        path: 'stock',
        title: 'admin.titles.stock',
        canActivate: [permissionGuard('inventory.view')],
        loadComponent: () =>
          import('./admin-stock/admin-stock').then((m) => m.AdminStock),
      },
      {
        path: 'reports',
        title: 'admin.titles.reports',
        canActivate: [permissionGuard('reports.view')],
        loadComponent: () =>
          import('./admin-reports/admin-reports').then((m) => m.AdminReports),
      },
      {
        path: 'audit',
        title: 'admin.titles.audit',
        canActivate: [permissionGuard('audit.view')],
        loadComponent: () =>
          import('./admin-audit/admin-audit').then((m) => m.AdminAudit),
      },
      {
        path: 'reviews',
        title: 'admin.titles.reviews',
        canActivate: [permissionGuard('reviews.moderate')],
        loadComponent: () =>
          import('./admin-reviews/admin-reviews').then((m) => m.AdminReviews),
      },
      {
        path: 'coupons',
        title: 'admin.titles.coupons',
        canActivate: [permissionGuard('promotions.manage')],
        loadComponent: () =>
          import('./admin-coupons/admin-coupons').then((m) => m.AdminCoupons),
      },
      {
        path: 'banners',
        title: 'admin.titles.banners',
        canActivate: [permissionGuard('promotions.manage')],
        loadComponent: () =>
          import('./admin-banners/admin-banners').then((m) => m.AdminBanners),
      },
      {
        path: 'flash-sales',
        title: 'admin.titles.flashSales',
        canActivate: [permissionGuard('promotions.manage')],
        loadComponent: () =>
          import('./admin-flash-sales/admin-flash-sales').then(
            (m) => m.AdminFlashSales,
          ),
      },
      {
        path: 'products',
        title: 'admin.titles.products',
        canActivate: [permissionGuard('products.view')],
        loadComponent: () =>
          import('./admin-products/admin-products').then(
            (m) => m.AdminProducts,
          ),
      },
      {
        path: 'products/new',
        title: 'admin.titles.newProduct',
        canActivate: [permissionGuard('products.create')],
        canDeactivate: [unsavedChangesGuard], // unsaved changes: ask before leaving
        loadComponent: () =>
          import('./admin-product-form/admin-product-form').then(
            (m) => m.AdminProductForm,
          ),
      },
      {
        path: 'products/:id/edit',
        title: 'admin.titles.editProduct',
        canActivate: [permissionGuard('products.update')],
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./admin-product-form/admin-product-form').then(
            (m) => m.AdminProductForm,
          ),
      },
      {
        path: 'products/:id/variants',
        title: 'admin.titles.variants',
        canActivate: [permissionGuard('products.update')],
        loadComponent: () =>
          import('./admin-product-variants/admin-product-variants').then(
            (m) => m.AdminProductVariants,
          ),
      },
      {
        path: 'options',
        title: 'admin.titles.options',
        canActivate: [permissionGuard('products.update')],
        loadComponent: () =>
          import('./admin-options/admin-options').then((m) => m.AdminOptions),
      },
      {
        path: 'categories',
        title: 'admin.titles.categories',
        canActivate: [permissionGuard('categories.view')],
        loadComponent: () =>
          import('./admin-categories/admin-categories').then(
            (m) => m.AdminCategories,
          ),
      },
      {
        path: 'delivery',
        title: 'admin.titles.delivery',
        canActivate: [permissionGuard('settings.manage')],
        loadComponent: () =>
          import('./admin-delivery/admin-delivery').then(
            (m) => m.AdminDelivery,
          ),
      },
      // Support chat: ?conversation=12 opens one chat (the bell's links use this)
      {
        path: 'chat',
        title: 'admin.titles.chat',
        canActivate: [permissionGuard('chat.view')],
        loadComponent: () =>
          import('./admin-chat/admin-chat').then((m) => m.AdminChat),
      },
      // Every staff member reads their own notifications (the bell's "View all")
      {
        path: 'notifications',
        title: 'admin.titles.notifications',
        data: { admin: true },
        loadComponent: () =>
          import('../notifications-page/notifications-page').then(
            (m) => m.NotificationsPage,
          ),
      },
      // An admin address that does not exist: back to the dashboard
      { path: '**', redirectTo: '' },
    ],
  },
];
