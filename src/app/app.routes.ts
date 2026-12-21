import { Routes } from '@angular/router';
import { cart } from './cart/cart';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { ProductPage } from './product-page/product-page';
import { ProductDetail } from './product-detail/product-detail';
import { Login } from './login/login';
import { Register } from './register/register';
import { Addresses } from './addresses/addresses';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { Checkout } from './checkout/checkout';
import { Orders } from './orders/orders';
import { OrderDetail } from './order-detail/order-detail';
import { Account } from './account/account';
import { Wishlist } from './wishlist/wishlist';
import { Compare } from './compare/compare';
import { LoyaltyPage } from './loyalty/loyalty';
import { NotificationsPage } from './notifications-page/notifications-page';
import { NotFound } from './not-found/not-found';
import { ForgotPassword } from './forgot-password/forgot-password';
import { ResetPassword } from './reset-password/reset-password';

// "title" is a translation key: TranslatedTitleStrategy turns it into the tab title
export const routes: Routes = [
  { path: 'cart', component: cart, title: 'titles.cart' },
  { path: '', component: Home, title: 'titles.home' },
  { path: 'contact', component: Contact, title: 'titles.contact' },
  { path: 'product-page', component: ProductPage, title: 'titles.products' },
  { path: 'product/:slug', component: ProductDetail, title: 'titles.product' },
  { path: 'login', component: Login, canActivate: [guestGuard], title: 'titles.login' },
  { path: 'register', component: Register, canActivate: [guestGuard], title: 'titles.register' },
  // Forgot password: ask for a link, then the page the emailed link opens (?token=...&email=...)
  { path: 'forgot-password', component: ForgotPassword, canActivate: [guestGuard], title: 'titles.forgotPassword' },
  { path: 'reset-password', component: ResetPassword, title: 'titles.resetPassword' },
  { path: 'account', component: Account, canActivate: [authGuard], title: 'titles.account' },
  { path: 'account/addresses', component: Addresses, canActivate: [authGuard], title: 'titles.addresses' },
  { path: 'account/loyalty', component: LoyaltyPage, canActivate: [authGuard], title: 'titles.loyalty' },
  {
    path: 'account/notifications',
    component: NotificationsPage,
    canActivate: [authGuard],
    title: 'titles.notifications',
  },
  { path: 'checkout', component: Checkout, canActivate: [authGuard], title: 'titles.checkout' },
  { path: 'orders', component: Orders, canActivate: [authGuard], title: 'titles.orders' },
  { path: 'orders/:id', component: OrderDetail, canActivate: [authGuard], title: 'titles.order' },
  { path: 'wishlist', component: Wishlist, canActivate: [authGuard], title: 'titles.wishlist' },
  { path: 'compare', component: Compare, title: 'titles.compare' }, // guests too
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  // Any other address: the 404 page. It must stay LAST (the router checks the routes in order).
  { path: '**', component: NotFound, title: 'titles.notFound' },
];
