import { TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { ChatLauncher } from '../services/chat-launcher.service';
import { ChatWidget } from './chat-widget';

describe('ChatWidget (visitor)', () => {
  // beforeDraw: runs after the test module is ready, just before the widget is drawn
  const setup = (beforeDraw?: () => void) => {
    TestBed.configureTestingModule({
      imports: [ChatWidget, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            user: signal(null),
            isLoggedIn: computed(() => false),
            isStaff: computed(() => false),
            profileLoaded: signal(false),
          },
        },
      ],
    });
    beforeDraw?.();
    const fixture = TestBed.createComponent(ChatWidget);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page);
    return { fixture, page };
  };

  afterEach(() => document.body.classList.remove('has-chat-button'));

  it('gives the page room at the bottom for the round button', () => {
    const { page } = setup();

    expect(document.body.classList).toContain('has-chat-button');
    page.remove();
  });

  it('closes with the X button and gives focus back to the chat button', async () => {
    const { fixture, page } = setup();
    page.querySelector<HTMLButtonElement>('.chat-fab')!.click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('.chat-head .ui-icon-btn')!.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.querySelector('.chat-panel')).toBeNull();
    expect(document.activeElement).toBe(page.querySelector('.chat-fab'));
    page.remove();
  });

  it('closes on Escape and gives focus back to the chat button', async () => {
    const { fixture, page } = setup();
    page.querySelector<HTMLButtonElement>('.chat-fab')!.click();
    fixture.detectChanges();
    expect(page.querySelector('.chat-panel')).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(page.querySelector('.chat-panel')).toBeNull();
    expect(document.activeElement).toBe(page.querySelector('.chat-fab'));
    page.remove();
  });

  it('opens once for a page that asks (contact page), and not again when it is drawn again', async () => {
    // The contact page asks before the widget exists (its code is still downloading)
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    let launcher!: ChatLauncher;
    const first = setup(() => {
      launcher = TestBed.inject(ChatLauncher);
      launcher.open(opener);
    });
    expect(first.page.querySelector('.chat-panel')).withContext('opened for the request').not.toBeNull();
    expect(launcher.request()).withContext('the request is used up').toBeNull();

    // Shop -> admin -> shop: the app removes the widget and draws a new one
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await new Promise((resolve) => setTimeout(resolve));
    expect(document.activeElement).withContext('focus back on the page button').toBe(opener);
    first.fixture.destroy();
    first.page.remove();

    const again = TestBed.createComponent(ChatWidget);
    again.detectChanges();
    expect(again.nativeElement.querySelector('.chat-panel')).withContext('stays closed').toBeNull();
    expect(again.nativeElement.querySelector('.chat-fab')).not.toBeNull();
    opener.remove();
  });
});
