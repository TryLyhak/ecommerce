import { TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { ChatWidget } from './chat-widget';

describe('ChatWidget (visitor)', () => {
  const setup = () => {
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
});
