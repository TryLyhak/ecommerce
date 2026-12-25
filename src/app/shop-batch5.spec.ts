import { ApplicationInitStatus, ApplicationRef, Component, input, output, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  ActivatedRoute,
  ParamMap,
  Router,
  RouterOutlet,
  convertToParamMap,
  provideRouter,
  withInMemoryScrolling,
} from '@angular/router';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { TRANSLOCO_LOADER, TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { BehaviorSubject, Observable, Subject, of, throwError } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import en from '../../public/i18n/en.json';
import km from '../../public/i18n/km.json';
import { Product } from './models/product.model';
import { Navbar } from './navbar/navbar';
import { ProductPage } from './product-page/product-page';
import { ProductCard } from './product-card/product-card';
import { ProductDetail } from './product-detail/product-detail';
import { ProductReviews } from './product-reviews/product-reviews';
import { Countdown } from './countdown/countdown';
import { MiniCart } from './mini-cart/mini-cart';
import { Orders } from './orders/orders';
import { Compare } from './compare/compare';
import { ChatWidget } from './chat-widget/chat-widget';
import { AdminOrders } from './admin/admin-orders/admin-orders';
import { AuthService } from './services/auth.service';
import { CartStore } from './services/cart-store.service';
import { CatalogService } from './services/catalog.service';
import { WishlistStore } from './services/wishlist-store.service';
import { CompareStore } from './services/compare-store.service';
import { RecentlyViewedStore } from './services/recently-viewed-store.service';
import { DeliveryService } from './services/delivery.service';
import { ReviewService } from './services/review.service';
import { OrderService } from './services/order.service';
import { LanguageService } from './services/language.service';
import { ChatService } from './services/chat.service';
import { RealtimeService } from './services/realtime.service';
import { AdminOrderService } from './services/admin-order.service';

// Batch 5 (shop pages): each test below failed before its fix

@Component({ template: '' })
class EmptyPage {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const product = (overrides: Partial<Product> = {}): Product =>
  ({
    id: 3,
    name: 'QA Mug',
    name_km: null,
    slug: 'qa-mug',
    description: null,
    description_km: null,
    brand: null,
    price: 12,
    sale_price: null,
    current_price: 12,
    on_sale: false,
    stock_status: 'in_stock',
    is_featured: false,
    main_image: null,
    ...overrides,
  }) as Product;

const page = (data: Product[]) => ({ data, meta: { total: data.length, last_page: 1, current_page: 1, per_page: 12 } });

describe('BUG-8: the header search', () => {
  const render = async (startUrl: string) => {
    TestBed.configureTestingModule({
      imports: [Navbar, translocoTesting()],
      providers: [
        provideRouter([
          { path: 'checkout', component: EmptyPage },
          { path: 'product-page', component: EmptyPage },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: { user: signal(null), isLoggedIn: () => false, isStaff: () => false, profileLoaded: signal(false) },
        },
      ],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl(startUrl);
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    const box = fixture.nativeElement.querySelector('input[type=search]') as HTMLInputElement;
    const type = (text: string) => {
      box.value = text;
      box.dispatchEvent(new Event('input'));
    };
    return { fixture, router, box, type };
  };

  it('typing on the checkout page stays on checkout; Enter goes to the product list', async () => {
    const { router, type, fixture } = await render('/checkout');

    type('m');
    await wait(400);
    expect(router.url).toBe('/checkout');

    fixture.nativeElement.querySelector('form.header-search').dispatchEvent(new Event('submit'));
    await wait(50);
    expect(router.url).toBe('/product-page?search=m');
  });

  it('on the product list, quick typing waits ~300 ms, then changes the address once without a new Back step', async () => {
    const { router, type } = await render('/product-page');
    const navigate = spyOn(router, 'navigate').and.callThrough();

    type('m');
    type('mu');
    type('mug');
    await wait(100);
    expect(navigate).not.toHaveBeenCalled();
    await wait(350);

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate.calls.mostRecent().args[1]).toEqual(jasmine.objectContaining({ replaceUrl: true }));
    expect(router.url).toBe('/product-page?search=mug');
  });

  it('the product list shows the answer of the newest search (an old answer is dropped)', () => {
    const query = new BehaviorSubject<ParamMap>(convertToParamMap({ search: 'mu' }));
    const answers: Subject<ReturnType<typeof page>>[] = [];
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    } as unknown as MediaQueryList);
    TestBed.configureTestingModule({
      imports: [ProductPage, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { queryParamMap: query } },
        {
          provide: CatalogService,
          useValue: {
            getCategories: () => of([]),
            getBrands: () => of([]),
            getProducts: () => {
              const answer = new Subject<ReturnType<typeof page>>();
              answers.push(answer);
              return answer;
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(ProductPage);
    fixture.detectChanges();
    query.next(convertToParamMap({ search: 'mug' }));

    answers[1].next(page([product({ id: 2, name: 'QA Mug' })]));
    answers[0].next(page([product({ id: 1, name: 'QA Music box' })])); // the old answer comes last

    expect(fixture.componentInstance.products().map((item) => item.id)).toEqual([2]);
  });
});

// The review list is not part of these tests
@Component({ selector: 'app-product-reviews', template: '' })
class FakeReviews {
  readonly product = input.required<Product>();
  readonly showTitle = input(true);
}

describe('BUG-9 and BUG-11: the product page', () => {
  let slug: BehaviorSubject<ParamMap>;
  let getProduct: jasmine.Spy;
  let add: jasmine.Spy;

  const render = (load: (slug: string) => Observable<unknown>, addAnswer: () => Observable<unknown> = () => of(null)) => {
    slug = new BehaviorSubject(convertToParamMap({ slug: 'qa-mug' }));
    getProduct = jasmine.createSpy('getProduct').and.callFake(load);
    add = jasmine.createSpy('add').and.callFake(addAnswer);
    TestBed.configureTestingModule({
      imports: [ProductDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { paramMap: slug } },
        { provide: CatalogService, useValue: { getProduct, compareProducts: () => of({ data: [] }) } },
        { provide: CartStore, useValue: { add, errorMessage: () => 'error' } },
        { provide: WishlistStore, useValue: { has: () => false } },
        { provide: AuthService, useValue: { isLoggedIn: () => false, user: () => null } },
        { provide: RecentlyViewedStore, useValue: { products: signal([]), record: () => undefined, load: () => of([]) } },
        { provide: CompareStore, useValue: { ids: signal([]) } },
        { provide: DeliveryService, useValue: { getZones: () => of([]) } },
      ],
    });
    TestBed.overrideComponent(ProductDetail, { remove: { imports: [ProductReviews] }, add: { imports: [FakeReviews] } });
    spyOn(window, 'scrollTo');
    const fixture = TestBed.createComponent(ProductDetail);
    fixture.detectChanges();
    return fixture;
  };
  const fail = (status: number) => throwError(() => new HttpErrorResponse({ status }));

  it('a server error shows "Try again" (not "not found"), and Try again loads it again', () => {
    let calls = 0;
    const fixture = render(() => (++calls === 1 ? fail(500) : of({ data: product(), related: [] })));
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).not.toContain('Product not found');
    const retry = element.querySelector<HTMLButtonElement>('app-load-error button')!;
    expect(retry.textContent).toContain('Try again');

    retry.click();
    fixture.detectChanges();
    expect(getProduct).toHaveBeenCalledTimes(2);
    expect(element.querySelector('h1')?.textContent).toContain('QA Mug');
  });

  it('a 404 still shows "not found"', () => {
    const fixture = render(() => fail(404));
    expect(fixture.nativeElement.textContent).toContain('Product not found');
    expect(fixture.nativeElement.querySelector('app-load-error')).toBeNull();
  });

  it('a quick click between related products shows the product clicked last', () => {
    const answers: Record<string, Subject<unknown>> = {};
    const fixture = render((asked) => (answers[asked] = new Subject()));
    slug.next(convertToParamMap({ slug: 'qa-cup' }));

    answers['qa-cup'].next({ data: product({ id: 4, name: 'QA Cup', slug: 'qa-cup' }), related: [] });
    answers['qa-mug'].next({ data: product(), related: [] }); // the first product answers last
    fixture.detectChanges();

    expect(fixture.componentInstance.product()?.slug).toBe('qa-cup');
  });

  it('Add to cart is switched off while adding (a double-click adds once)', () => {
    const adding = new Subject<null>();
    const fixture = render(() => of({ data: product(), related: [] }), () => adding);
    const button = () => fixture.nativeElement.querySelector('.add-btn') as HTMLButtonElement;

    button().click();
    fixture.detectChanges();
    button().click();
    fixture.detectChanges();

    expect(add).toHaveBeenCalledTimes(1);
    // Switched off with aria-disabled, so a keyboard user keeps the focus on the button
    expect(button().getAttribute('aria-disabled')).toBe('true');
    expect(button().disabled).toBeFalse();
    adding.next(null);
    adding.complete();
    fixture.detectChanges();
    expect(button().getAttribute('aria-disabled')).toBeNull();
  });
});

describe('BUG-11 and BUG-12: the product card', () => {
  let add: jasmine.Spy;
  const render = (item: Product, addAnswer: () => Observable<unknown> = () => of(null)) => {
    add = jasmine.createSpy('add').and.callFake(addAnswer);
    TestBed.configureTestingModule({
      imports: [ProductCard, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CartStore, useValue: { add, errorMessage: () => 'error' } },
      ],
    });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', item);
    fixture.detectChanges();
    return fixture;
  };

  it('the cart button is switched off while adding (a double-click adds once)', async () => {
    const adding = new Subject<null>();
    const fixture = render(product(), () => adding);
    const button = fixture.nativeElement.querySelector('.card-buy button') as HTMLButtonElement;

    document.body.appendChild(fixture.nativeElement);
    button.focus();
    button.click();
    fixture.detectChanges();
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(add).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).withContext('the focus stays on the button').toBe(button);
    fixture.nativeElement.remove();
  });

  it('tells the page when its flash sale countdown ends', () => {
    const fixture = render(
      product({ flash_sale: { id: 1, name: 'QA sale', name_km: null, ends_at: '2026-12-25T10:00:00Z' } } as Partial<Product>),
    );
    const told: string[] = [];
    fixture.componentInstance.saleEnded.subscribe((endsAt) => told.push(endsAt));

    fixture.debugElement.query(By.directive(Countdown)).componentInstance.ended.emit();

    expect(told).toEqual(['2026-12-25T10:00:00Z']);
  });
});

// The product list with a card that can say "my sale ended"
@Component({ selector: 'app-product-card', template: '<span class="card">{{ product().name }}</span>' })
class SaleCard {
  readonly product = input.required<Product>();
  readonly saleEnded = output<string>();
}

describe('BUG-12: the product list after a flash sale ends', () => {
  it('loads the list again quietly (the cards stay), once per sale end time', () => {
    let asked = 0;
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    } as unknown as MediaQueryList);
    TestBed.configureTestingModule({
      imports: [ProductPage, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { queryParamMap: of(convertToParamMap({})) } },
        {
          provide: CatalogService,
          useValue: {
            getCategories: () => of([]),
            getBrands: () => of([]),
            getProducts: () => {
              asked++;
              return of(page([product()]));
            },
          },
        },
      ],
    });
    TestBed.overrideComponent(ProductPage, { remove: { imports: [ProductCard] }, add: { imports: [SaleCard] } });
    const fixture = TestBed.createComponent(ProductPage);
    fixture.detectChanges();
    expect(asked).toBe(1);

    const card = fixture.debugElement.query(By.directive(SaleCard)).componentInstance as SaleCard;
    const loadingSeen: boolean[] = [];
    const list = fixture.componentInstance;
    const realGet = TestBed.inject(CatalogService).getProducts;
    spyOn(TestBed.inject(CatalogService), 'getProducts').and.callFake((filters) => {
      loadingSeen.push(list.loading()); // no skeleton: the cards (and the focus) stay
      return realGet(filters);
    });

    card.saleEnded.emit('2026-12-25T10:00:00Z');
    card.saleEnded.emit('2026-12-25T10:00:00Z'); // another card of the same sale, or the same card again

    expect(asked).toBe(2);
    expect(loadingSeen).toEqual([false]);
  });
});

describe('BUG-10: a half-written review', () => {
  it('stays open when the product object is replaced or the language changes; closes for another product', () => {
    const user = signal<{ id: number; language: string } | null>({ id: 7, language: 'en' });
    TestBed.configureTestingModule({
      imports: [ProductReviews, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { user, isLoggedIn: () => user() !== null } },
        {
          provide: ReviewService,
          useValue: {
            list: () => of({ data: [], summary: { average: 0, count: 0, distribution: {} }, meta: { current_page: 1, last_page: 1 } }),
            mine: () => of({ data: null, has_purchased: true }),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(ProductReviews);
    fixture.componentRef.setInput('product', product());
    fixture.detectChanges();
    const reviews = fixture.componentInstance;
    reviews.openForm();
    reviews.form.controls.comment.setValue('QA half-written review');
    fixture.detectChanges();

    fixture.componentRef.setInput('product', { ...product(), current_price: 10 }); // the same product, new object
    fixture.detectChanges();
    user.set({ id: 7, language: 'km' }); // the language switch saves it on the account
    fixture.detectChanges();
    expect(reviews.formOpen()).toBeTrue();
    expect(reviews.form.controls.comment.value).toBe('QA half-written review');

    fixture.componentRef.setInput('product', product({ id: 4, slug: 'qa-cup' }));
    fixture.detectChanges();
    expect(reviews.formOpen()).toBeFalse();
  });
});

describe('BUG-13: the mini cart', () => {
  it('says "Only 3 in stock." when the cart has more than the stock', () => {
    TestBed.configureTestingModule({
      imports: [MiniCart, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CartStore,
          useValue: {
            lines: signal([
              {
                id: 1,
                product: product(),
                variant: null,
                quantity: 5,
                unit_price: 12,
                line_total: 60,
                issue: 'insufficient_stock',
                available_quantity: 3,
              },
            ]),
            loadError: signal(false),
            loading: signal(false),
            hasIssues: signal(true),
            subtotal: signal(60),
            refresh: () => of(null),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(MiniCart);
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const issue = document.querySelector('.mini-issue')?.textContent ?? '';
    expect(issue).toContain('Only 3 in stock.');
    expect(issue).not.toContain('Out of stock');
    fixture.destroy();
  });
});

describe('BUG-14: the orders lists', () => {
  it('my orders: the page is in the address, so Back from an order shows the same page', async () => {
    const asked: number[] = [];
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'orders', component: Orders }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: OrderService,
          useValue: {
            list: (pageNumber: number) => {
              asked.push(pageNumber);
              return of({ data: [], meta: { current_page: pageNumber, last_page: 5, total: 50 } });
            },
          },
        },
      ],
    });
    spyOn(window, 'scrollTo');
    const harness = await RouterTestingHarness.create();
    const orders = await harness.navigateByUrl('/orders?page=3', Orders);
    expect(asked).toEqual([3]);

    orders.goToPage(4);
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/orders?page=4');
    expect(asked).toEqual([3, 4]);
  });

  it('my orders: Try again after a failed load asks the page in the address (not page 1)', async () => {
    const asked: number[] = [];
    let fail = true;
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'orders', component: Orders }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: OrderService,
          useValue: {
            list: (pageNumber: number) => {
              asked.push(pageNumber);
              return fail
                ? throwError(() => new HttpErrorResponse({ status: 500 }))
                : of({ data: [], meta: { current_page: pageNumber, last_page: 5, total: 50 } });
            },
          },
        },
      ],
    });
    const harness = await RouterTestingHarness.create();
    const orders = await harness.navigateByUrl('/orders?page=3', Orders);
    fail = false;

    orders.retryLoad();

    expect(asked).toEqual([3, 3]);
  });

  it('admin orders: a filter change does not jump the page back to the top', async () => {
    const tall = document.createElement('div');
    tall.style.height = '5000px';
    document.body.appendChild(tall);
    document.documentElement.style.scrollBehavior = 'auto';
    try {
      TestBed.configureTestingModule({
        imports: [translocoTesting()],
        providers: [
          provideRouter([{ path: 'list', component: AdminOrders }], withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
          provideHttpClient(),
          provideHttpClientTesting(),
          { provide: AdminOrderService, useValue: { list: () => of({ data: [], meta: { current_page: 1, last_page: 1, total: 0 } }) } },
        ],
      });
      // A real app start, so the router's scrolling is switched on
      document.body.appendChild(document.createElement('qa-b5-root'));
      let orders: AdminOrders | undefined;
      const realInit = AdminOrders.prototype.ngOnInit;
      spyOn(AdminOrders.prototype, 'ngOnInit').and.callFake(function (this: AdminOrders) {
        orders = this;
        realInit.call(this);
      });
      await TestBed.inject(ApplicationInitStatus).donePromise;
      const root = TestBed.inject(ApplicationRef).bootstrap(B5Root);
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/list');
      await wait(100);
      window.scrollTo({ top: 600, behavior: 'instant' });
      const before = window.scrollY;
      expect(before).toBeGreaterThan(0);

      orders!.setStatus({ target: { value: 'shipped' } } as unknown as Event);
      await wait(200);

      expect(router.url).toBe('/list?status=shipped');
      expect(window.scrollY).toBe(before);
      root.destroy();
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
      tall.remove();
      document.querySelector('qa-b5-root')?.remove();
      document.documentElement.style.scrollBehavior = '';
    }
  });
});

@Component({ selector: 'qa-b5-root', imports: [RouterOutlet], template: '<router-outlet />' })
class B5Root {}

describe('BUG-18: a failed language download', () => {
  let saved: string | null;
  beforeEach(() => (saved = localStorage.getItem('scott-lang')));
  afterEach(() => (saved === null ? localStorage.removeItem('scott-lang') : localStorage.setItem('scott-lang', saved)));

  it('shows English but keeps the Khmer choice saved', async () => {
    localStorage.setItem('scott-lang', 'km');
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        { provide: AuthService, useValue: { user: signal(null) } },
        // The Khmer file does not arrive
        { provide: TRANSLOCO_LOADER, useValue: { getTranslation: (lang: string) => (lang === 'km' ? throwError(() => new Error('offline')) : of(en)) } },
      ],
    });
    const language = TestBed.inject(LanguageService);

    await language.init();

    expect(language.lang()).toBe('en');
    expect(localStorage.getItem('scott-lang')).toBe('km');
  });
});

describe('BUG-19: the profile request fails right after signing in', () => {
  let savedToken: string | null;
  beforeEach(() => {
    savedToken = localStorage.getItem('scott_auth_token');
    localStorage.removeItem('scott_auth_token');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  });
  afterEach(() => {
    if (savedToken === null) {
      localStorage.removeItem('scott_auth_token');
    } else {
      localStorage.setItem('scott_auth_token', savedToken);
    }
  });

  const signIn = () => {
    const auth = TestBed.inject(AuthService);
    const http = TestBed.inject(HttpTestingController);
    const result = { ok: false, error: null as unknown };
    auth.login({ email: 'qa@example.test', password: 'x' }).subscribe({
      next: () => (result.ok = true),
      error: (err) => (result.error = err),
    });
    http.expectOne((request) => request.url.endsWith('/auth/login')).flush({ token: 'qa-test-token' });
    return { auth, http, result };
  };
  const me = { user: { id: 9, name: 'QA', email: 'qa@example.test', language: 'en' }, roles: [], permissions: [] };

  it('asks for the profile once more, and signs in when that works', () => {
    const { auth, http, result } = signIn();
    http.expectOne((request) => request.url.endsWith('/auth/me')).flush('down', { status: 500, statusText: 'Error' });
    http.expectOne((request) => request.url.endsWith('/auth/me')).flush(me);

    expect(result.ok).toBeTrue();
    expect(auth.isLoggedIn()).toBeTrue();
  });

  it('if it fails again: not signed in (the token is removed), so the error is true', () => {
    const { auth, http, result } = signIn();
    http.expectOne((request) => request.url.endsWith('/auth/me')).flush('down', { status: 500, statusText: 'Error' });
    http.expectOne((request) => request.url.endsWith('/auth/me')).flush('down', { status: 500, statusText: 'Error' });

    expect(result.error).not.toBeNull();
    expect(auth.isLoggedIn()).toBeFalse();
    expect(localStorage.getItem('scott_auth_token')).toBeNull();
  });
});

describe('BUG-20: text typed while a chat message is sending (visitor chat)', () => {
  it('keeps the new text; the sent text alone is cleared', () => {
    const sending = new Subject<unknown>();
    TestBed.configureTestingModule({
      imports: [ChatWidget, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: { user: signal(null), isLoggedIn: () => false, isStaff: () => false, profileLoaded: signal(false) },
        },
        { provide: ChatService, useValue: { send: () => sending } },
        {
          provide: RealtimeService,
          useValue: { enabled: false, live: signal(false), connected$: new Subject<void>(), listen: () => {}, stopListening: () => {} },
        },
      ],
    });
    const fixture = TestBed.createComponent(ChatWidget);
    fixture.detectChanges();
    const chat = fixture.componentInstance;

    chat.draft.set('Hello');
    chat.send();
    chat.draft.set('Hello, is the QA mug in stock?'); // typed while sending
    sending.next({
      data: { id: 1, conversation_id: 5, sender_role: 'customer', body: 'Hello', created_at: '2026-12-25T10:00:00Z' },
      conversation: { id: 5, status: 'open' },
    });
    sending.complete();

    expect(chat.draft()).toBe('Hello, is the QA mug in stock?');
  });
});

describe('I18N-2: compare page row labels', () => {
  it('turn Khmer when the Khmer file arrives after the switch', async () => {
    const khmerFile = new Subject<typeof km>();
    const lang = signal<'en' | 'km'>('en');
    TestBed.configureTestingModule({
      imports: [
        Compare,
        // Like the app (main.ts): texts are drawn again when the language changes
        TranslocoTestingModule.forRoot({
          langs: { en },
          translocoConfig: { availableLangs: ['en', 'km'], defaultLang: 'en', reRenderOnLangChange: true },
          preloadLangs: true,
        }),
      ],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TRANSLOCO_LOADER, useValue: { getTranslation: (asked: string) => (asked === 'km' ? khmerFile : of(en)) } },
        { provide: LanguageService, useValue: { lang } },
        { provide: CompareStore, useValue: { ids: signal([1]), remove: () => of(null), forget: () => undefined } },
        {
          provide: CatalogService,
          useValue: { compareProducts: () => of({ data: [product({ brand: 'Nova', category: { id: 1, name: 'Mugs', name_km: null } } as Partial<Product>)] }) },
        },
      ],
    });
    const fixture = TestBed.createComponent(Compare);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const labels = () => [...fixture.nativeElement.querySelectorAll('.row-label')].map((label: Element) => label.textContent!.trim());
    expect(labels()).toContain('Brand');

    // The switch happens first; the Khmer file arrives a moment later
    TestBed.inject(TranslocoService).setActiveLang('km');
    lang.set('km');
    fixture.detectChanges();
    khmerFile.next(km);
    khmerFile.complete();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(labels()).toContain(km.compare.rows.brand);
    expect(labels()).not.toContain('Brand');
  });
});
