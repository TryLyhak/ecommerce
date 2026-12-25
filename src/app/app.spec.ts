import { Component, computed, signal } from '@angular/core';
import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { of } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import { App } from './app';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { ChatLauncher } from './services/chat-launcher.service';
import { PageLoadError } from './services/page-load-error.service';
import { EmptyState } from './ui/empty-state/empty-state';

// Small stand-ins for the header, footer and chat: this test is only about the app shell
@Component({ selector: 'app-navbar', template: '' })
class NavbarStub {}
@Component({ selector: 'app-footer', template: '' })
class FooterStub {}
@Component({ selector: 'app-chat-widget', template: '<p class="chat-stub">chat</p>' })
class ChatWidgetStub {}
@Component({ selector: 'app-page-stub', template: '' })
class PageStub {}

describe('App shell: the chat loads later (@defer)', () => {
  const render = async (who: 'visitor' | 'customer' | 'staff') => {
    TestBed.configureTestingModule({
      imports: [App, translocoTesting()],
      // Each @defer block waits until the test says which state to show
      deferBlockBehavior: DeferBlockBehavior.Manual,
      providers: [
        provideRouter([
          { path: '', component: PageStub },
          { path: 'admin', component: PageStub },
        ]),
        {
          provide: AuthService,
          useValue: {
            isLoggedIn: computed(() => who !== 'visitor'),
            isStaff: computed(() => who === 'staff'),
            profileLoaded: signal(true),
            loadCurrentUser: () => of(null),
          },
        },
        { provide: CartStore, useValue: { refresh: () => of(null) } },
      ],
    });
    TestBed.overrideComponent(App, {
      set: { imports: [RouterOutlet, TranslocoPipe, NavbarStub, FooterStub, ChatWidgetStub, EmptyState] },
    });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const [chatBlock] = await fixture.getDeferBlocks();
    return { fixture, chatBlock, page: fixture.nativeElement as HTMLElement };
  };

  it('shows the chat once its code has loaded', async () => {
    const { chatBlock, page } = await render('customer');
    expect(page.querySelector('.chat-stub')).toBeNull(); // not part of the first download

    await chatBlock.render(DeferBlockState.Complete);
    expect(page.querySelector('.chat-stub')).not.toBeNull();
  });

  it('says so in the chat corner when the chat could not be downloaded', async () => {
    for (const who of ['visitor', 'customer'] as const) {
      const { chatBlock, page } = await render(who);
      await chatBlock.render(DeferBlockState.Error);

      const note = page.querySelector('.chat-load-error p');
      expect(note?.textContent?.trim()).withContext(who).toBe('The chat could not load. Please refresh the page.');
      expect(note?.getAttribute('role')).withContext(who).toBe('status');
      TestBed.resetTestingModule();
    }
  });

  it('lets the visitor close that note', async () => {
    const { fixture, chatBlock, page } = await render('customer');
    await chatBlock.render(DeferBlockState.Error);

    const main = document.createElement('main'); // the page under the note
    document.body.appendChild(main);
    const close = page.querySelector<HTMLButtonElement>('.chat-load-error button')!;
    expect(close.getAttribute('aria-label')).toBe('Close');
    close.click();
    fixture.detectChanges();
    expect(page.querySelector('.chat-load-error')).toBeNull();
    expect(document.activeElement).toBe(main); // the focus stays on the page
    main.remove();
  });

  it('forgets an open-the-chat request when the admin area opens', async () => {
    await render('customer');
    const launcher = TestBed.inject(ChatLauncher);
    launcher.open(null); // e.g. the contact page asked, but the chat code had not arrived yet

    await TestBed.inject(Router).navigateByUrl('/admin');
    expect(launcher.request()).toBeNull(); // back in the shop, the chat will not open by itself
  });

  it('shows "We couldn\'t open this page" with a focused Try again button, which opens the page again', async () => {
    const { fixture, page } = await render('staff');
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigateByUrl').and.resolveTo(true);

    // The permission guard could not reach the server for /admin
    TestBed.inject(PageLoadError).show('/admin');
    fixture.detectChanges();
    await fixture.whenStable();

    const panel = page.querySelector('.page-load-error')!;
    expect(panel.getAttribute('role')).toBe('alert');
    expect(panel.querySelector('h2')?.textContent?.trim()).toBe("We couldn't open this page");
    const tryAgain = panel.querySelector<HTMLButtonElement>('button')!;
    expect(tryAgain.textContent?.trim()).toBe('Try again');
    expect(document.activeElement).toBe(tryAgain);

    tryAgain.click();
    fixture.detectChanges();
    expect(navigate).toHaveBeenCalledWith('/admin');
    expect(page.querySelector('.page-load-error')).toBeNull();
  });

  it('closes that message when a page opens', async () => {
    const { fixture, page } = await render('customer');
    TestBed.inject(PageLoadError).show('/admin');
    fixture.detectChanges();
    expect(page.querySelector('.page-load-error')).not.toBeNull();

    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    expect(page.querySelector('.page-load-error')).toBeNull();
  });

  it('says nothing to staff (they never get the chat button)', async () => {
    const { chatBlock, page } = await render('staff');
    await chatBlock.render(DeferBlockState.Error);

    expect(page.querySelector('.chat-load-error')).toBeNull();
  });
});
