import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { guestGuard } from './guest.guard';

describe('guestGuard (login, register, forgot-password)', () => {
  const isLoggedIn = signal(false);

  const runGuard = (query: Record<string, string> = {}) =>
    TestBed.runInInjectionContext(() =>
      guestGuard(
        { queryParamMap: convertToParamMap(query) } as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot,
      ),
    );
  const serialize = (result: unknown) => TestBed.inject(Router).serializeUrl(result as UrlTree);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AuthService, useValue: { isLoggedIn } }],
    });
  });

  it('shows the page to a visitor', () => {
    isLoggedIn.set(false);

    expect(runGuard()).toBeTrue();
  });

  it('sends a signed-in user to the home page', () => {
    isLoggedIn.set(true);

    expect(serialize(runGuard())).toBe('/');
  });

  it('sends a signed-in user to a safe returnUrl, never to another site', () => {
    isLoggedIn.set(true);

    expect(serialize(runGuard({ returnUrl: '/checkout' }))).toBe('/checkout');
    expect(serialize(runGuard({ returnUrl: '//evil.com' }))).toBe('/');
    expect(serialize(runGuard({ returnUrl: 'https://evil.com' }))).toBe('/');
  });
});
