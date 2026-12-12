import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  const isLoggedIn = signal(false);

  // Runs the guard the way the router does, for the page at this address
  const runGuard = (url = '/checkout') =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url } as RouterStateSnapshot),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AuthService, useValue: { isLoggedIn } }],
    });
  });

  it('sends a signed-out visitor to the login page, remembering where they wanted to go', () => {
    isLoggedIn.set(false);

    const result = runGuard('/orders/12');

    expect(result instanceof UrlTree).toBeTrue();
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/login?returnUrl=%2Forders%2F12');
  });

  it('lets a signed-in user through', () => {
    isLoggedIn.set(true);

    expect(runGuard()).toBeTrue();
  });
});
