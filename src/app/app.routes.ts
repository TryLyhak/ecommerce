import { InMemoryScrollingOptions, Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

// New pages open at the top; Back / Forward return to where you were;
// a link with a #fragment scrolls to that part of the page (used in main.ts and the route tests)
export const SHOP_SCROLLING: InMemoryScrollingOptions = {
  scrollPositionRestoration: 'enabled',
  anchorScrolling: 'enabled',
};

// "title" is a translation key: TranslatedTitleStrategy turns it into the tab title.
// Only the 404 page comes with the first download. Every other page, the home page too, is "lazy":
// its code downloads the first time someone opens it (loadComponent), which keeps the first download small.
// The addresses, titles and guards are exactly the same as before.
export const routes: Routes = [
  { path: 'cart', loadComponent: () => import('./cart/cart').then((m) => m.cart), title: 'titles.cart' },
  { path: '', loadComponent: () => import('./home/home').then((m) => m.Home), title: 'titles.home' },
  { path: 'contact', loadComponent: () => import('./contact/contact').then((m) => m.Contact), title: 'titles.contact' },
  { path: 'faq', loadComponent: () => import('./help/help').then((m) => m.Help), title: 'help.faq.title', data: { topic: 'faq' } },
  { path: 'returns', loadComponent: () => import('./help/help').then((m) => m.Help), title: 'help.returns.title', data: { topic: 'returns' } },
  { path: 'privacy', loadComponent: () => import('./help/help').then((m) => m.Help), title: 'help.privacy.title', data: { topic: 'privacy' } },
  {
    path: 'product-page',
    loadComponent: () => import('./product-page/product-page').then((m) => m.ProductPage),
    title: 'titles.products',
  },
  {
    path: 'product/:slug',
    loadComponent: () => import('./product-detail/product-detail').then((m) => m.ProductDetail),
    title: 'titles.product',
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then((m) => m.Login),
    canActivate: [guestGuard],
    title: 'titles.login',
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register').then((m) => m.Register),
    canActivate: [guestGuard],
    title: 'titles.register',
  },
  // Forgot password: ask for a link, then the page the emailed link opens (?token=...&email=...)
  {
    path: 'forgot-password',
    loadComponent: () => import('./forgot-password/forgot-password').then((m) => m.ForgotPassword),
    canActivate: [guestGuard],
    title: 'titles.forgotPassword',
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./reset-password/reset-password').then((m) => m.ResetPassword),
    title: 'titles.resetPassword',
  },
  {
    path: 'account',
    loadComponent: () => import('./account/account').then((m) => m.Account),
    canActivate: [authGuard],
    title: 'titles.account',
  },
  {
    path: 'account/addresses',
    loadComponent: () => import('./addresses/addresses').then((m) => m.Addresses),
    canActivate: [authGuard],
    title: 'titles.addresses',
  },
  {
    path: 'account/loyalty',
    loadComponent: () => import('./loyalty/loyalty').then((m) => m.LoyaltyPage),
    canActivate: [authGuard],
    title: 'titles.loyalty',
  },
  {
    path: 'account/notifications',
    loadComponent: () => import('./notifications-page/notifications-page').then((m) => m.NotificationsPage),
    canActivate: [authGuard],
    title: 'titles.notifications',
  },
  {
    path: 'checkout',
    loadComponent: () => import('./checkout/checkout').then((m) => m.Checkout),
    canActivate: [authGuard],
    title: 'titles.checkout',
  },
  {
    path: 'orders',
    loadComponent: () => import('./orders/orders').then((m) => m.Orders),
    canActivate: [authGuard],
    title: 'titles.orders',
  },
  {
    path: 'orders/:id',
    loadComponent: () => import('./order-detail/order-detail').then((m) => m.OrderDetail),
    canActivate: [authGuard],
    title: 'titles.order',
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./wishlist/wishlist').then((m) => m.Wishlist),
    canActivate: [authGuard],
    title: 'titles.wishlist',
  },
  // guests too
  { path: 'compare', loadComponent: () => import('./compare/compare').then((m) => m.Compare), title: 'titles.compare' },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  // Any other address: the 404 page. It must stay LAST (the router checks the routes in order).
  { path: '**', component: NotFound, title: 'titles.notFound' },
];
