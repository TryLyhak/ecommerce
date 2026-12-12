import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { translocoTesting } from '../../testing/transloco-testing';
import { PostSignIn } from './post-sign-in.service';
import { WishlistStore } from './wishlist-store.service';

describe('PostSignIn (after login or register)', () => {
  let http: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    spyOn(router, 'navigateByUrl').and.resolveTo(true);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.clear();
  });

  it('goes back to a safe returnUrl', () => {
    TestBed.inject(PostSignIn).finish('/product/t-shirt');

    expect(router.navigateByUrl).toHaveBeenCalledWith('/product/t-shirt');
  });

  it('goes home instead of an unsafe or missing returnUrl', () => {
    const postSignIn = TestBed.inject(PostSignIn);

    postSignIn.finish('//evil.com');
    postSignIn.finish(null);

    expect(router.navigateByUrl).toHaveBeenCalledTimes(2);
    expect((router.navigateByUrl as jasmine.Spy).calls.allArgs()).toEqual([['/'], ['/']]);
  });

  it('saves the product a visitor tapped before signing in, once', () => {
    TestBed.inject(WishlistStore).rememberForAfterSignIn(7);

    TestBed.inject(PostSignIn).finish('/product/mug');
    http.expectOne({ method: 'POST', url: `${environment.apiUrl}/wishlist/7` }).flush({});

    expect(TestBed.inject(WishlistStore).has(7)).toBeTrue();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/product/mug');

    // Forgotten afterwards: a second sign-in saves nothing
    TestBed.inject(PostSignIn).finish('/');
    http.expectNone(`${environment.apiUrl}/wishlist/7`);
  });

  it('still goes back when saving the product fails', () => {
    TestBed.inject(WishlistStore).rememberForAfterSignIn(7);

    TestBed.inject(PostSignIn).finish('/cart');
    http
      .expectOne(`${environment.apiUrl}/wishlist/7`)
      .flush({ message: 'No' }, { status: 404, statusText: 'Not Found' });

    expect(router.navigateByUrl).toHaveBeenCalledWith('/cart');
  });
});
