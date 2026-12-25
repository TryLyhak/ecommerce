import { Component, computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { CanActivateFn, provideRouter, Router, RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Subject, of } from 'rxjs';
import { inject } from '@angular/core';
import { translocoTesting } from '../testing/transloco-testing';
import { App } from './app';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { PageLoadError } from './services/page-load-error.service';
import { EmptyState } from './ui/empty-state/empty-state';
import { BOOT_PATH } from './utils/admin-area';

// Stand-ins: the shop header/footer/chat, and the admin layout
@Component({ selector: 'app-navbar', template: '<p class="navbar-stub">shop header</p>' })
class NavbarStub {}
@Component({ selector: 'app-footer', template: '<p class="footer-stub">shop footer</p>' })
class FooterStub {}
@Component({ selector: 'app-chat-widget', template: '' })
class ChatWidgetStub {}
@Component({ selector: 'app-admin-stub', template: '<p class="admin-stub">admin page</p>' })
class AdminStub {}
@Component({ selector: 'app-shop-stub', template: '<p class="shop-stub">shop page</p>' })
class ShopStub {}

// Reloading the browser on an /admin address: the shop's header, footer and chat never show.
describe('App shell: reloading an admin page', () => {
  let guardAnswer: Subject<boolean>;
  // The admin page's code file: fails to download (offline, or the shop was just updated) until set to true
  let codeDownloads: boolean;

  // Like permissionGuard() after a reload: it waits for the profile; when the server does not
  // answer it shows "We couldn't open this page" and stays
  const adminGuard: CanActivateFn = (_route, state) => {
    const pageError = inject(PageLoadError);
    return new Promise<boolean>((resolve) =>
      guardAnswer.subscribe((ok) => {
        if (!ok) {
          pageError.show(state.url);
        }
        resolve(ok);
      }),
    );
  };

  const start = async (bootPath: string) => {
    guardAnswer = new Subject<boolean>();
    codeDownloads = false;
    TestBed.configureTestingModule({
      imports: [App, translocoTesting()],
      providers: [
        provideRouter([
          { path: '', component: ShopStub },
          { path: 'admin', canActivate: [adminGuard], component: AdminStub },
          { path: 'admin/orders', canActivate: [adminGuard], component: AdminStub },
          {
            path: 'admin/reports',
            loadComponent: () =>
              codeDownloads ? Promise.resolve(AdminStub) : Promise.reject(new TypeError('Failed to fetch dynamically imported module')),
          },
        ]),
        provideLocationMocks(), // a test address bar, not Karma's own
        { provide: BOOT_PATH, useValue: bootPath }, // the address the browser opened
        {
          provide: AuthService,
          useValue: { isLoggedIn: computed(() => true), profileLoaded: signal(false), loadCurrentUser: () => of(null) },
        },
        { provide: CartStore, useValue: { refresh: () => of(null) } },
      ],
    });
    TestBed.overrideComponent(App, {
      set: { imports: [RouterOutlet, TranslocoPipe, NavbarStub, FooterStub, ChatWidgetStub, EmptyState] },
    });
    const fixture = TestBed.createComponent(App);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page); // so the focus can move to "Try again"
    fixture.detectChanges();
    // The first navigation (a failed code download rejects it: caught here, as the real app logs it)
    const opening = TestBed.inject(Router).navigateByUrl(bootPath).catch(() => false);
    await settle(fixture);
    return { fixture, page, opening };
  };

  // Lets the router and the page finish what they can (whenStable() would wait for the guard)
  const settle = async (fixture: { detectChanges: () => void }) => {
    for (let i = 0; i < 3; i++) {
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    }
  };

  const shopChrome = (page: HTMLElement) =>
    ['.navbar-stub', '.footer-stub', 'app-chat-widget'].filter((selector) => page.querySelector(selector));

  afterEach(() => document.querySelectorAll('app-root').forEach((el) => el.remove()));

  it('while the admin is still loading: a neutral loading state, never the shop header or footer', async () => {
    const { page } = await start('/admin');

    expect(shopChrome(page)).toEqual([]);
    const loading = page.querySelector('.admin-boot-loading')!;
    expect(loading).withContext('a loading state').not.toBeNull();
    expect(loading.getAttribute('role')).toBe('status'); // a live region
    expect(loading.querySelector('.visually-hidden')?.textContent?.trim()).toBe('Loading...');
    expect(page.querySelector('.admin-stub')).toBeNull();
  });

  it('when the server does not answer: "We couldn\'t open this page" with an h1 and Try again, in the admin shell', async () => {
    const { fixture, page, opening } = await start('/admin');
    guardAnswer.next(false);
    await opening;
    await settle(fixture);

    expect(shopChrome(page)).toEqual([]);
    expect(page.querySelector('.admin-boot-loading')).toBeNull();
    const panel = page.querySelector('.admin-boot-error')!;
    expect(panel).withContext('the error panel in the admin shell').not.toBeNull();
    expect(panel.querySelector('h1')?.textContent?.trim()).toBe("We couldn't open this page");
    expect(panel.getAttribute('role')).toBe('alert'); // read out at once
    const retry = panel.querySelector<HTMLButtonElement>('button')!;
    expect(retry.textContent?.trim()).toBe('Try again');
    expect(document.activeElement).toBe(retry);

    // Try again: loading again (still no shop layout), then the admin page
    retry.click();
    await settle(fixture);
    expect(shopChrome(page)).toEqual([]);
    expect(page.querySelector('.admin-boot-loading')).not.toBeNull();
    guardAnswer.next(true);
    await settle(fixture);
    expect(page.querySelector('.admin-stub')).not.toBeNull();
    expect(page.querySelector('.admin-boot-loading, .admin-boot-error')).toBeNull();
    expect(shopChrome(page)).toEqual([]);
  });

  it('when the server does not answer: the address bar keeps the admin address (a reload tries the admin again)', async () => {
    const { fixture, page, opening } = await start('/admin/orders');
    guardAnswer.next(false);
    await opening;
    await settle(fixture);

    expect(page.querySelector('.admin-boot-error')).not.toBeNull();
    expect(TestBed.inject(Location).path()).toBe('/admin/orders');
  });

  it('when the admin opens: only the admin page', async () => {
    const { fixture, page, opening } = await start('/admin');
    guardAnswer.next(true);
    await opening;
    await settle(fixture);

    expect(page.querySelector('.admin-stub')).not.toBeNull();
    expect(page.querySelector('.admin-boot-loading, .admin-boot-error')).toBeNull();
    expect(shopChrome(page)).toEqual([]);
  });

  it('when the admin page\'s code cannot download: the same "We couldn\'t open this page", not an endless spinner', async () => {
    const { fixture, page, opening } = await start('/admin/reports');
    await opening;
    await settle(fixture);

    expect(page.querySelector('.admin-boot-loading')).withContext('no endless spinner').toBeNull();
    const panel = page.querySelector('.admin-boot-error')!;
    expect(panel?.querySelector('h1')?.textContent?.trim()).toBe("We couldn't open this page");
    expect(document.activeElement?.textContent?.trim()).toBe('Try again');
    expect(TestBed.inject(Location).path()).toBe('/admin/reports');
    expect(shopChrome(page)).toEqual([]);

    // Back online: Try again opens the admin page
    codeDownloads = true;
    panel.querySelector<HTMLButtonElement>('button')!.click();
    await settle(fixture);
    expect(page.querySelector('.admin-stub')).not.toBeNull();
    expect(page.querySelector('.admin-boot-error')).toBeNull();
  });

  it('"Skip to main content" while the admin loads or failed: moves the focus to that state, not nowhere', async () => {
    const { fixture, page, opening } = await start('/admin');
    const skip = page.querySelector<HTMLAnchorElement>('.skip-link')!;

    // The hidden "Loading" text gets the focus (read out once; no ring around the whole screen)
    skip.click();
    expect(document.activeElement).toBe(page.querySelector('.admin-boot-loading .visually-hidden'));

    guardAnswer.next(false);
    await opening;
    await settle(fixture);
    skip.click();
    expect(document.activeElement).toBe(page.querySelector('.admin-boot-error'));
  });

  it('Try again: the focus goes to the hidden "Loading" text (read out once), not to the page body', async () => {
    const { fixture, page, opening } = await start('/admin');
    guardAnswer.next(false);
    await opening;
    await settle(fixture);

    page.querySelector<HTMLButtonElement>('.admin-boot-error button')!.click();
    await settle(fixture);
    expect(document.activeElement).not.toBe(document.body);
    expect(document.activeElement).toBe(page.querySelector('.admin-boot-loading .visually-hidden'));

    // Still no answer: back to Try again
    guardAnswer.next(false);
    await settle(fixture);
    expect(document.activeElement?.textContent?.trim()).toBe('Try again');
  });

  it('Try again after another page has opened: a code file that still cannot download shows the message again', async () => {
    const { fixture, page } = await start('/'); // a shop page is open
    TestBed.inject(PageLoadError).show('/admin/reports'); // e.g. a guard said the server did not answer
    await settle(fixture);

    page.querySelector<HTMLButtonElement>('.page-load-error button')!.click();
    await settle(fixture);
    expect(page.querySelector('.page-load-error')).withContext('the message is back, not silently gone').not.toBeNull();
  });

  it('a shop page still opens inside the shop header and footer', async () => {
    const { fixture, page } = await start('/');
    fixture.detectChanges();

    expect(page.querySelector('.shop-stub')).not.toBeNull();
    expect(page.querySelector('.navbar-stub')).not.toBeNull();
    expect(page.querySelector('.footer-stub')).not.toBeNull();
    expect(page.querySelector('.admin-boot-loading, .admin-boot-error')).toBeNull();
  });
});
