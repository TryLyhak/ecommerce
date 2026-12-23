import { Component, DOCUMENT, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { TranslocoPipe } from '@jsverse/transloco';
import { ChatWidget } from './chat-widget/chat-widget';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { ThemeService } from './services/theme.service';
import { markAdminArea } from './utils/admin-area';

@Component({
  selector: 'app-root',
  imports: [Footer, RouterOutlet, Navbar, ChatWidget, TranslocoPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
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

  constructor() {
    // The admin area: <html class="admin-area"> (the shop's tokens with a soft grey page, see styles.css).
    // index.html sets it on the first load; this keeps it right when you move between shop and admin.
    const root = inject(DOCUMENT).documentElement;
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => markAdminArea(root, event.urlAfterRedirects));
  }

  ngOnInit(): void {
    // After a page reload we still have the token, but not the user's details.
    // If the token is no longer valid, the interceptor clears the session by itself.
    if (this.auth.isLoggedIn()) {
      this.auth.loadCurrentUser().subscribe({ error: () => {} });
    }

    // The cart loads from the API when signed in, or from the browser for visitors
    this.cartStore.refresh().subscribe();
  }

  // The "Skip to main content" link: moves the keyboard focus past the navigation.
  // A plain href="#..." would not work here: with <base href="/"> it would open the home page.
  skipToContent(event: Event): void {
    event.preventDefault();

    // The page's own <main> (the admin layout has one too). A page without one: the page itself.
    const target =
      document.querySelector<HTMLElement>('main') ??
      document.querySelector<HTMLElement>('router-outlet + *');
    if (!target) {
      return;
    }

    target.setAttribute('tabindex', '-1'); // lets the browser focus an element that is not a link or field
    target.focus();
  }
}
