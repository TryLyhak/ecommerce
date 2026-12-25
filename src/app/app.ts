import { Component, DOCUMENT, ElementRef, Injector, afterNextRender, effect, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { TranslocoPipe } from '@jsverse/transloco';
import { ChatWidget } from './chat-widget/chat-widget';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { AuthService } from './services/auth.service';
import { ChatLauncher } from './services/chat-launcher.service';
import { CartStore } from './services/cart-store.service';
import { ThemeService } from './services/theme.service';
import { PageLoadError } from './services/page-load-error.service';
import { EmptyState } from './ui/empty-state/empty-state';
import { markAdminArea } from './utils/admin-area';

@Component({
  selector: 'app-root',
  imports: [Footer, RouterOutlet, Navbar, ChatWidget, TranslocoPipe, EmptyState],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private auth = inject(AuthService);
  private cartStore = inject(CartStore);
  private router = inject(Router);
  // Started with the app, so it follows the device setting even before a toggle is shown
  private theme = inject(ThemeService);
  // A page asked to open the chat (e.g. the contact page): load the chat widget at once if it is not here yet
  protected readonly chatLauncher = inject(ChatLauncher);
  // The "chat could not load" note was closed with its × button
  protected readonly chatNoteClosed = signal(false);
  // A page could not open because the server did not answer: shows "Try again" (see app.html)
  protected readonly pageError = inject(PageLoadError);
  private readonly retryButton = viewChild<ElementRef<HTMLButtonElement>>('retryButton');
  private injector = inject(Injector);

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
      .subscribe((event) => {
        markAdminArea(root, event.urlAfterRedirects);
        // A page opened: the "could not open this page" message is no longer true
        this.pageError.clear();
        // The admin area has no chat: forget a request that no chat widget took
        // (otherwise the chat would open by itself back in the shop)
        if (event.urlAfterRedirects.startsWith('/admin')) {
          this.chatLauncher.clear();
        }
      });
  }

  // When the message appears, put the keyboard focus on its "Try again" button
  private readonly focusRetry = effect(() => {
    if (this.pageError.failedUrl()) {
      afterNextRender(() => this.retryButton()?.nativeElement.focus(), { injector: this.injector });
    }
  });

  // "Try again" on the "could not open this page" message: open the same page again.
  // The message closes meanwhile; if the server still does not answer, the guard shows it again
  // (and screen readers announce it again).
  retryPage(): void {
    const url = this.pageError.failedUrl();
    if (!url) {
      return;
    }
    this.pageError.clear();
    this.router.navigateByUrl(url).then((opened) => {
      // The page opened: the button is gone, so give the focus to the new page
      if (opened) {
        const main = document.querySelector<HTMLElement>('main');
        main?.setAttribute('tabindex', '-1');
        main?.focus();
      }
    });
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

  // The × on the "chat could not load" note: hide it and keep the keyboard focus on the page
  closeChatNote(): void {
    this.chatNoteClosed.set(true);
    const main = document.querySelector<HTMLElement>('main');
    main?.setAttribute('tabindex', '-1');
    main?.focus();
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
