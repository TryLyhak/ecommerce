import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { Observable, firstValueFrom, isObservable, of, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { permissionGuard } from './permission.guard';

// A small fake AuthService: signals for the state, and a loadCurrentUser() we can control
function fakeAuth() {
  const permissions = signal<string[]>([]);
  return {
    isLoggedIn: signal(true),
    profileLoaded: signal(true),
    permissions,
    isStaff: () => permissions().length > 0,
    hasPermission: (name: string) => permissions().includes(name),
    loadCurrentUser: jasmine.createSpy('loadCurrentUser').and.returnValue(of({})),
  };
}

describe('permissionGuard', () => {
  let auth: ReturnType<typeof fakeAuth>;

  const runGuard = (permission?: string) =>
    TestBed.runInInjectionContext(() =>
      permissionGuard(permission)({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );

  // The guard may answer at once or after asking the API: wait for the final answer
  const resultOf = async (permission?: string) => {
    const result = runGuard(permission);
    return isObservable(result) ? firstValueFrom(result as Observable<unknown>) : result;
  };

  const urlOf = (result: unknown) => TestBed.inject(Router).serializeUrl(result as UrlTree);

  beforeEach(() => {
    auth = fakeAuth();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AuthService, useValue: auth }],
    });
  });

  it('sends a signed-out visitor to the login page', async () => {
    auth.isLoggedIn.set(false);

    expect(urlOf(await resultOf('orders.view'))).toBe('/login');
  });

  it('lets in staff who hold the permission', async () => {
    auth.permissions.set(['orders.view', 'products.view']);

    expect(await resultOf('orders.view')).toBeTrue();
  });

  it('sends staff without that permission back to the shop', async () => {
    auth.permissions.set(['products.view']);

    expect(urlOf(await resultOf('orders.view'))).toBe('/');
  });

  it('without a permission name, lets in any staff member but not a customer', async () => {
    auth.permissions.set(['chat.view']);
    expect(await resultOf()).toBeTrue();

    auth.permissions.set([]); // a customer has no permissions
    expect(urlOf(await resultOf())).toBe('/');
  });

  it('after a page reload, first loads the profile, then decides', async () => {
    auth.profileLoaded.set(false);
    auth.loadCurrentUser.and.callFake(() => {
      auth.permissions.set(['orders.view']); // the permissions arrive with the profile
      auth.profileLoaded.set(true);
      return of({});
    });

    expect(await resultOf('orders.view')).toBeTrue();
    expect(auth.loadCurrentUser).toHaveBeenCalledTimes(1);
  });

  it('sends the user to the login page when the profile cannot be loaded', async () => {
    auth.profileLoaded.set(false);
    auth.loadCurrentUser.and.returnValue(throwError(() => new Error('401')));

    expect(urlOf(await resultOf('orders.view'))).toBe('/login');
  });
});
