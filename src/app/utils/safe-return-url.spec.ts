import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { loginUrlTree, safeReturnUrl } from './safe-return-url';

describe('safeReturnUrl (protects ?returnUrl= against open redirects)', () => {
  it('accepts a path inside the shop, with its query and fragment', () => {
    expect(safeReturnUrl('/')).toBe('/');
    expect(safeReturnUrl('/checkout')).toBe('/checkout');
    expect(safeReturnUrl('/product/t-shirt')).toBe('/product/t-shirt');
    expect(safeReturnUrl('/product-page?search=mug&page=2')).toBe('/product-page?search=mug&page=2');
    expect(safeReturnUrl('/product/t-shirt#reviews')).toBe('/product/t-shirt#reviews');
  });

  it('rejects other sites and tricks that browsers read as another site', () => {
    const unsafe = [
      '//evil.com',
      '///evil.com',
      '/\\evil.com',
      '\\\\evil.com',
      'http://evil.com',
      'https://evil.com/checkout',
      'http:/evil.com',
      'javascript:alert(1)',
      'evil.com',
      'checkout', // no leading slash
      ' /checkout', // leading space
      '/%2F%2Fevil.com', // encoded second slash
      '/%5Cevil.com', // encoded backslash
      '/\tevil', // browsers remove tabs and new lines
      '/a\nb',
      '/checkout\\..\\x',
    ];
    for (const value of unsafe) {
      expect(safeReturnUrl(value)).withContext(JSON.stringify(value)).toBeNull();
    }
  });

  it('rejects empty, missing and very long values', () => {
    expect(safeReturnUrl('')).toBeNull();
    expect(safeReturnUrl(null)).toBeNull();
    expect(safeReturnUrl(undefined)).toBeNull();
    expect(safeReturnUrl('/' + 'a'.repeat(2000))).toBeNull();
  });

  it('never sends someone back to a sign-in page (it would loop)', () => {
    expect(safeReturnUrl('/login')).toBeNull();
    expect(safeReturnUrl('/login?returnUrl=%2Fcart')).toBeNull();
    expect(safeReturnUrl('/register')).toBeNull();
    expect(safeReturnUrl('/forgot-password')).toBeNull();
    expect(safeReturnUrl('/reset-password?token=x')).toBeNull();
  });

  describe('loginUrlTree', () => {
    beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

    const url = (returnUrl: string) => {
      const router = TestBed.inject(Router);
      return router.serializeUrl(loginUrlTree(router, returnUrl));
    };

    it('remembers a safe page', () => {
      expect(url('/checkout')).toBe('/login?returnUrl=%2Fcheckout');
    });

    it('drops an unsafe page or the home page', () => {
      expect(url('//evil.com')).toBe('/login');
      expect(url('/')).toBe('/login');
    });
  });
});
