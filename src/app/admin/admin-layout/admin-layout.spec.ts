import { TestBed } from '@angular/core/testing';
import { Component, computed, input, signal } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { AuthService } from '../../services/auth.service';
import { AdminChatService } from '../../services/admin-chat.service';
import { NotificationBell } from '../../notification-bell/notification-bell';
import { AdminLayout } from './admin-layout';

// The real bell polls the API; this test is about the menu only
@Component({ selector: 'app-notification-bell', template: '' })
class FakeBell {
  readonly listLink = input('');
}

@Component({ template: '' })
class EmptyPage {}

describe('AdminLayout menu drawer (phones)', () => {
  const setup = async () => {
    TestBed.configureTestingModule({
      imports: [AdminLayout, translocoTesting()],
      providers: [
        provideRouter([{ path: 'admin/orders', component: EmptyPage }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            user: signal({ id: 1, name: 'Scott', language: 'en' }),
            roles: signal(['super_admin']),
            isLoggedIn: computed(() => true),
            hasPermission: () => true,
            logout: () => of(null),
          },
        },
        { provide: AdminChatService, useValue: { unreadTotal: signal(0), start: () => {} } },
      ],
    }).overrideComponent(AdminLayout, {
      remove: { imports: [NotificationBell] },
      add: { imports: [FakeBell] },
    });
    const fixture = TestBed.createComponent(AdminLayout);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page); // so focus() really moves focus
    return { fixture, page, layout: fixture.componentInstance };
  };

  afterEach(() => (document.body.style.overflow = ''));

  it('opens from the menu button and says so to screen readers', async () => {
    const { fixture, page, layout } = await setup();
    const button = page.querySelector<HTMLButtonElement>('.menu-toggle')!;

    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeTrue();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelector('.admin-sidebar')!.classList).toContain('open');
    expect(page.querySelector('.drawer-backdrop')).not.toBeNull();
    page.remove();
  });

  it('closes on Escape and gives focus back to the menu button', async () => {
    const { fixture, page, layout } = await setup();
    layout.openMenu();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    expect(document.activeElement).toBe(page.querySelector('.menu-toggle'));
    page.remove();
  });

  it('closes after choosing a page', async () => {
    const { fixture, page, layout } = await setup();
    layout.openMenu();
    fixture.detectChanges();

    await TestBed.inject(Router).navigateByUrl('/admin/orders');
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    page.remove();
  });

  it('closes when the dark layer behind it is tapped', async () => {
    const { fixture, page, layout } = await setup();
    layout.openMenu();
    fixture.detectChanges();

    page.querySelector<HTMLElement>('.drawer-backdrop')!.click();
    fixture.detectChanges();

    expect(layout.menuOpen()).toBeFalse();
    page.remove();
  });
});
