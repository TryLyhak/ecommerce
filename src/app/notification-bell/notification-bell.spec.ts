import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { translocoTesting } from '../../testing/transloco-testing';
import { NotificationService } from '../services/notification.service';
import { NotificationBell } from './notification-bell';

describe('NotificationBell keyboard', () => {
  const setup = () => {
    TestBed.configureTestingModule({
      imports: [NotificationBell, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: NotificationService,
          useValue: {
            latest: signal([]),
            unreadCount: signal(2),
            refresh: () => {},
            markAllRead: () => of(null),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(NotificationBell);
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page); // focus() only works on elements in the page
    fixture.detectChanges();
    const bell = page.querySelector<HTMLButtonElement>('.bell-button')!;
    const escape = () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      fixture.detectChanges();
    };
    return { fixture, page, bell, escape };
  };

  it('Escape closes the panel and puts the focus back on the bell', () => {
    const { fixture, page, bell, escape } = setup();
    bell.click();
    fixture.detectChanges();
    expect(bell.getAttribute('aria-expanded')).toBe('true');

    page.querySelector<HTMLButtonElement>('.bell-panel button')!.focus();
    escape();

    expect(bell.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(bell);
    page.remove();
  });

  it('Escape does not take the focus when the bell is closed', () => {
    const { page, escape } = setup();
    const other = document.createElement('input');
    document.body.appendChild(other);
    other.focus();

    escape();

    expect(document.activeElement).toBe(other);
    other.remove();
    page.remove();
  });
});
