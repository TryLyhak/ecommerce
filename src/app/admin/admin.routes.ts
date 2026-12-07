import { Routes } from '@angular/router';
import { permissionGuard } from '../guards/permission.guard';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    // Any staff member may enter. Each page added later asks for its own permission.
    canActivate: [permissionGuard()],
    loadComponent: () =>
      import('./admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./admin-home/admin-home').then((m) => m.AdminHome),
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: 'orders',
        canActivate: [permissionGuard('orders.view')],
        loadComponent: () =>
          import('./admin-orders/admin-orders').then((m) => m.AdminOrders),
      },
      {
        path: 'orders/:id',
        canActivate: [permissionGuard('orders.view')],
        loadComponent: () =>
          import('./admin-order-detail/admin-order-detail').then(
            (m) => m.AdminOrderDetail,
          ),
      },
      {
        path: 'customers',
        canActivate: [permissionGuard('customers.view')],
        loadComponent: () =>
          import('./admin-customers/admin-customers').then(
            (m) => m.AdminCustomers,
          ),
      },
      {
        path: 'customers/:id',
        canActivate: [permissionGuard('customers.view')],
        loadComponent: () =>
          import('./admin-customer-detail/admin-customer-detail').then(
            (m) => m.AdminCustomerDetail,
          ),
      },
      {
        path: 'staff',
        canActivate: [permissionGuard('staff.manage')],
        loadComponent: () =>
          import('./admin-staff/admin-staff').then((m) => m.AdminStaff),
      },
      {
        path: 'audit',
        canActivate: [permissionGuard('audit.view')],
        loadComponent: () =>
          import('./admin-audit/admin-audit').then((m) => m.AdminAudit),
      },
      {
        path: 'reviews',
        canActivate: [permissionGuard('reviews.moderate')],
        loadComponent: () =>
          import('./admin-reviews/admin-reviews').then((m) => m.AdminReviews),
      },
      {
        path: 'coupons',
        canActivate: [permissionGuard('promotions.manage')],
        loadComponent: () =>
          import('./admin-coupons/admin-coupons').then((m) => m.AdminCoupons),
      },
      {
        path: 'flash-sales',
        canActivate: [permissionGuard('promotions.manage')],
        loadComponent: () =>
          import('./admin-flash-sales/admin-flash-sales').then(
            (m) => m.AdminFlashSales,
          ),
      },
      {
        path: 'products',
        canActivate: [permissionGuard('products.view')],
        loadComponent: () =>
          import('./admin-products/admin-products').then(
            (m) => m.AdminProducts,
          ),
      },
      {
        path: 'products/new',
        canActivate: [permissionGuard('products.create')],
        loadComponent: () =>
          import('./admin-product-form/admin-product-form').then(
            (m) => m.AdminProductForm,
          ),
      },
      {
        path: 'products/:id/edit',
        canActivate: [permissionGuard('products.update')],
        loadComponent: () =>
          import('./admin-product-form/admin-product-form').then(
            (m) => m.AdminProductForm,
          ),
      },
      {
        path: 'products/:id/variants',
        canActivate: [permissionGuard('products.update')],
        loadComponent: () =>
          import('./admin-product-variants/admin-product-variants').then(
            (m) => m.AdminProductVariants,
          ),
      },
      {
        path: 'options',
        canActivate: [permissionGuard('products.update')],
        loadComponent: () =>
          import('./admin-options/admin-options').then((m) => m.AdminOptions),
      },
      {
        path: 'categories',
        canActivate: [permissionGuard('categories.view')],
        loadComponent: () =>
          import('./admin-categories/admin-categories').then(
            (m) => m.AdminCategories,
          ),
      },
      {
        path: 'delivery',
        canActivate: [permissionGuard('settings.manage')],
        loadComponent: () =>
          import('./admin-delivery/admin-delivery').then(
            (m) => m.AdminDelivery,
          ),
      },
    ],
  },
];
