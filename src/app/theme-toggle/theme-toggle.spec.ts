import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideTranslocoScope } from '@jsverse/transloco';
import { translocoTesting } from '../../testing/transloco-testing';
import { ThemeService } from '../services/theme.service';
import { ThemeToggle } from './theme-toggle';

// The admin area provides the "admin" translation scope, like admin.routes.ts does
@Component({
  selector: 'app-admin-host',
  imports: [ThemeToggle],
  providers: [provideTranslocoScope('admin')],
  template: '<app-theme-toggle />',
})
class AdminHost {}

describe('ThemeToggle', () => {
  it('has a readable label inside the admin area (not the raw key admin.theme.toLight)', async () => {
    TestBed.configureTestingModule({ imports: [AdminHost, translocoTesting()] });
    const theme = TestBed.inject(ThemeService);
    theme.theme.set('dark');

    const fixture = TestBed.createComponent(AdminHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');

    theme.theme.set('light');
    fixture.detectChanges();
    expect(button.getAttribute('aria-label')).not.toContain('theme.');
    expect(button.getAttribute('aria-label')).toBe('Switch to dark mode');
  });
});
