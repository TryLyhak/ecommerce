import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { ChatWidget } from './chat-widget/chat-widget';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [Footer, RouterOutlet, Navbar, ChatWidget],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'ng_web';
  private auth = inject(AuthService);
  private cartStore = inject(CartStore);
  private router = inject(Router);
  // Started with the app, so it follows the device setting even before a toggle is shown
  private theme = inject(ThemeService);

  // True while the address starts with /admin: the admin area has its own layout
  readonly isAdminArea = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.startsWith('/admin')),
    ),
    { initialValue: this.router.url.startsWith('/admin') },
  );

  ngOnInit(): void {
    // One-time cleanup of data saved by the old FakeStore version of the shop
    localStorage.removeItem('myCart');
    localStorage.removeItem('products');

    // After a page reload we still have the token, but not the user's details.
    // If the token is no longer valid, the interceptor clears the session by itself.
    if (this.auth.isLoggedIn()) {
      this.auth.loadCurrentUser().subscribe({ error: () => {} });
    }

    // The cart loads from the API when signed in, or from the browser for visitors
    this.cartStore.refresh().subscribe();
  }
}
