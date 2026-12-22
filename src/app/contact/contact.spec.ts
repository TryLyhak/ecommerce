import { TestBed } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { ChatWidget } from '../chat-widget/chat-widget';
import { AuthService } from '../services/auth.service';
import { Contact } from './contact';

// Part 8b: the contact page shows only real ways to reach us, and its chat button opens the chat widget
describe('Contact page', () => {
  const isStaff = signal(false);
  const loggedIn = signal(false);

  beforeEach(() => {
    isStaff.set(false);
    loggedIn.set(false);
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            user: signal(null),
            isLoggedIn: computed(() => loggedIn()),
            isStaff: computed(() => isStaff()),
            profileLoaded: signal(true),
          },
        },
      ],
    });
  });

  it('has no form, no map and no empty "#" links', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('form')).toBeNull();
    expect(page.querySelector('iframe')).toBeNull();
    expect(page.querySelectorAll('a[href="#"]').length).toBe(0);
    expect(page.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(page.querySelector('a[href^="tel:"]')).not.toBeNull();
  });

  it('"Chat with us" opens the chat for a guest, and closing it gives focus back to that button', async () => {
    const widget = TestBed.createComponent(ChatWidget);
    const contact = TestBed.createComponent(Contact);
    widget.detectChanges();
    contact.detectChanges();
    document.body.append(widget.nativeElement, contact.nativeElement);

    const chatButton = contact.nativeElement.querySelector('button.contact-item') as HTMLButtonElement;
    chatButton.click();
    widget.detectChanges();
    const panel: HTMLElement | null = widget.nativeElement.querySelector('.chat-panel');
    expect(panel).not.toBeNull();
    // A guest is asked to sign in first (the widget's own prompt)
    expect(panel!.querySelector('a[href="/login"]')).not.toBeNull();

    (widget.nativeElement.querySelector('.chat-head .ui-icon-btn') as HTMLButtonElement).click();
    widget.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(widget.nativeElement.querySelector('.chat-panel')).toBeNull();
    expect(document.activeElement).toBe(chatButton);
    widget.nativeElement.remove();
    contact.nativeElement.remove();
    document.body.classList.remove('has-chat-button');
  });

  it('staff do not see the chat button (they answer chats in the admin)', () => {
    loggedIn.set(true);
    isStaff.set(true);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('button.contact-item')).toBeNull();
  });
});
