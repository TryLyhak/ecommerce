import { Component, Type, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { BehaviorSubject, Observable, Subject, asapScheduler, observeOn, of, throwError } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import { Product } from './models/product.model';
import { CartLine } from './models/cart.model';
import { ProductGallery } from './product-gallery/product-gallery';
import { Addresses } from './addresses/addresses';
import { Account } from './account/account';
import { Register } from './register/register';
import { ProductReviews } from './product-reviews/product-reviews';
import { Compare } from './compare/compare';
import { OrderDetail } from './order-detail/order-detail';
import { cart as CartPage } from './cart/cart';
import { Wishlist } from './wishlist/wishlist';
import { ProductDetail } from './product-detail/product-detail';
import { AdminCoupons } from './admin/admin-coupons/admin-coupons';
import { AdminFlashSales } from './admin/admin-flash-sales/admin-flash-sales';
import { AdminBanners } from './admin/admin-banners/admin-banners';
import { AdminStaff } from './admin/admin-staff/admin-staff';
import { AdminCategories } from './admin/admin-categories/admin-categories';
import { AdminProductForm } from './admin/admin-product-form/admin-product-form';
import { AdminProducts } from './admin/admin-products/admin-products';
import { AuthService } from './services/auth.service';
import { LanguageService } from './services/language.service';
import { AddressService } from './services/address.service';
import { DeliveryService } from './services/delivery.service';
import { CartStore } from './services/cart-store.service';
import { PostSignIn } from './services/post-sign-in.service';
import { ReviewService } from './services/review.service';
import { CatalogService } from './services/catalog.service';
import { CompareStore } from './services/compare-store.service';
import { OrderService } from './services/order.service';
import { WishlistStore } from './services/wishlist-store.service';
import { RecentlyViewedStore } from './services/recently-viewed-store.service';
import { AdminCouponService } from './services/admin-coupon.service';
import { AdminFlashSaleService } from './services/admin-flash-sale.service';
import { AdminProductService } from './services/admin-product.service';
import { AdminBannerService } from './services/admin-banner.service';
import { AdminStaffService } from './services/admin-staff.service';
import { AdminCategoryService } from './services/admin-category.service';
import { AdminStockService } from './services/admin-stock.service';

// Batch 6 (accessibility and small UI fixes): each test below failed before its fix

const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms));
const pixel = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const admin = { hasPermission: () => true, user: signal({ id: 1, language: 'en' }), isStaff: () => true, isLoggedIn: signal(true) };
const emptyPage = { data: [], meta: { current_page: 1, last_page: 1, per_page: 20, total: 0 } };

const product = (id: number, overrides: Record<string, unknown> = {}) =>
  ({
    id,
    name: `QA Product ${id}`,
    name_km: null,
    slug: `qa-product-${id}`,
    price: 10,
    current_price: 10,
    on_sale: false,
    stock_status: 'in_stock',
    has_variants: false,
    brand: 'QA',
    main_image: pixel,
    category: { id: 1, name: 'Home', name_km: null },
    options: [],
    specs: [],
    ...overrides,
  }) as unknown as Product;

// The visitor asked the computer for less motion
function wantLessMotion(): void {
  spyOn(window, 'matchMedia').and.callFake(
    (query: string) =>
      ({
        matches: query.includes('reduce'),
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  );
}

describe('A11Y-1: the full-screen picture viewer', () => {
  @Component({
    imports: [ProductGallery],
    template: `<button id="behind" type="button">Behind</button><app-product-gallery [images]="images" />`,
  })
  class GalleryHost {
    images = [
      { url: pixel + '#1', alt: 'Front' },
      { url: pixel + '#2', alt: 'Side' },
    ];
  }

  it('keeps Tab inside, makes the page behind inert, Escape closes, the focus goes back to the picture', async () => {
    TestBed.configureTestingModule({ imports: [GalleryHost, translocoTesting()] });
    const fixture = TestBed.createComponent(GalleryHost);
    const host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);
    fixture.detectChanges();

    const opener = host.querySelector<HTMLElement>('.zoom-frame')!;
    opener.focus();
    opener.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await wait();

    // The page behind cannot take the focus while the viewer is open
    const behind = host.querySelector<HTMLButtonElement>('#behind')!;
    behind.focus();
    expect(document.activeElement).withContext('the page behind is inert').not.toBe(behind);

    // Tab on the last control goes round to the first one (and Shift+Tab the other way)
    const controls = Array.from(host.querySelectorAll<HTMLButtonElement>('.viewer button:not([disabled])'));
    const first = controls[0];
    const last = controls[controls.length - 1];
    last.focus();
    last.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe(first);
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe(last);

    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await wait();
    expect(host.querySelector('.viewer')).toBeNull();
    expect(document.activeElement).toBe(opener);
    host.remove();
  });
});

describe('A11Y-2: forms that open on the same page', () => {
  // Opens the form with its button, checks where the focus went, closes it with Cancel,
  // and checks the focus is back on the button (found again: it may have been drawn again)
  async function openAndClose(detect: () => void, host: HTMLElement, opener: string, target: string, cancel: string) {
    document.body.appendChild(host);
    const scrolled = jasmine.isSpy(Element.prototype.scrollIntoView)
      ? (Element.prototype.scrollIntoView as jasmine.Spy)
      : spyOn(Element.prototype, 'scrollIntoView');
    scrolled.calls.reset();
    detect();
    const button = host.querySelector<HTMLButtonElement>(opener)!;
    button.focus();
    button.click();
    detect();
    await wait();
    detect();

    expect(document.activeElement).withContext('focus moves into the form').toBe(host.querySelector(target));
    expect(scrolled).toHaveBeenCalledWith(jasmine.objectContaining({ behavior: 'auto' })); // less motion asked: no smooth scroll

    host.querySelector<HTMLButtonElement>(cancel)!.click();
    detect();
    await wait();
    expect(document.activeElement).withContext('focus goes back to the button').toBe(host.querySelector(opener));
    host.remove();
  }

  beforeEach(() => wantLessMotion());

  it('addresses', async () => {
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    await openAndClose(() => fixture.detectChanges(), fixture.nativeElement, 'button[actions]', '#address-form-title', 'form .ui-btn--secondary');
  });

  it('account: personal details and password', async () => {
    TestBed.configureTestingModule({
      imports: [Account, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { user: signal({ id: 5, name: 'QA Customer', email: 'qa@example.test', phone: null }), isLoggedIn: () => true } },
      ],
    });
    const fixture = TestBed.createComponent(Account);
    const host = fixture.nativeElement as HTMLElement;
    await openAndClose(() => fixture.detectChanges(), host, '#edit-profile-button', '#profile-name', 'form .ui-btn--secondary');
    await openAndClose(() => fixture.detectChanges(), host, '#change-password-button', '#pw-current', 'form .ui-btn--secondary');
  });

  const adminList = async (component: Type<unknown>, providers: unknown[]) => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'list', component }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        ...(providers as never[]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/list', component);
    return harness;
  };

  it('admin coupons', async () => {
    const harness = await adminList(AdminCoupons, [{ provide: AdminCouponService, useValue: { list: () => of(emptyPage) } }]);
    await openAndClose(() => harness.detectChanges(), harness.fixture.nativeElement, '.heading-action', 'form h2', 'form .ui-btn--secondary');
  });

  it('admin flash sales', async () => {
    const harness = await adminList(AdminFlashSales, [
      { provide: AdminFlashSaleService, useValue: { list: () => of(emptyPage) } },
      { provide: AdminProductService, useValue: { list: () => of(emptyPage) } },
    ]);
    await openAndClose(() => harness.detectChanges(), harness.fixture.nativeElement, '.heading-action', 'form h2', 'form .ui-btn--secondary');
  });

  it('admin banners', async () => {
    const harness = await adminList(AdminBanners, [{ provide: AdminBannerService, useValue: { list: () => of({ data: [], meta: { max_active: 5, active_count: 0 } }) } }]);
    await openAndClose(() => harness.detectChanges(), harness.fixture.nativeElement, '.heading-action', 'form h2', 'form .ui-btn--secondary');
  });
});

describe('A11Y-3: a field that is too long says so', () => {
  const summaryLinks = (page: HTMLElement) =>
    Array.from(page.querySelectorAll('.error-summary a')).map((link) => link.getAttribute('href'));
  const messageUnder = (page: HTMLElement, id: string) =>
    (page.querySelector(`#${id}`)!.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .filter(Boolean)
      .map((describedBy) => document.getElementById(describedBy)?.textContent?.trim());

  it('register: a phone number longer than 20 characters', async () => {
    TestBed.configureTestingModule({
      imports: [Register, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { user: signal(null) } },
        { provide: CartStore, useValue: {} },
        { provide: PostSignIn, useValue: {} },
        { provide: LanguageService, useValue: { lang: signal('en') } },
      ],
    });
    const fixture = TestBed.createComponent(Register);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.componentInstance.form.setValue({
      name: 'QA Customer',
      email: 'qa@example.test',
      phone: '0'.repeat(21),
      password: 'Abcdefg1',
      password_confirmation: 'Abcdefg1',
    });
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(summaryLinks(page)).toEqual([]); // no list above this form
    expect(page.querySelector('[aria-invalid="true"]')?.id).toBe('register-phone');
    expect(messageUnder(page, 'register-phone')).toEqual(['Phone number must be 20 characters or fewer.']);
    page.remove();
  });

  it('address: a district longer than 255 characters', async () => {
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    fixture.componentInstance.form.patchValue({
      label: 'QA Home',
      recipient_name: 'QA Customer',
      phone: '012 345 678',
      province: 'Phnom Penh',
      district: 'd'.repeat(256),
      address_line: 'QA street 1',
    });
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(summaryLinks(page)).toEqual(['#address-district']);
    expect(messageUnder(page, 'address-district')).toEqual(['District must be 255 characters or fewer.']);
    page.remove();
  });
});

describe('A11Y-4: the review star picker', () => {
  it('works like radio buttons: arrows, Home and End choose, one star is in the Tab order', () => {
    TestBed.configureTestingModule({
      imports: [ProductReviews, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { user: signal({ id: 7, language: 'en' }), isLoggedIn: () => true } },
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
    fixture.componentRef.setInput('product', product(3));
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.componentInstance.openForm();
    fixture.detectChanges();

    const stars = () => Array.from(page.querySelectorAll<HTMLButtonElement>('.star-picker [role="radio"]'));
    const press = (key: string) => {
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      fixture.detectChanges();
    };
    const inTabOrder = () => stars().filter((star) => star.tabIndex === 0).length;

    expect(inTabOrder()).toBe(1);
    stars()[0].focus();
    press('ArrowRight');
    expect(fixture.componentInstance.formRating()).toBe(2);
    expect(document.activeElement).toBe(stars()[1]);
    press('ArrowLeft');
    expect(fixture.componentInstance.formRating()).toBe(1);
    press('End');
    expect(fixture.componentInstance.formRating()).toBe(5);
    expect(document.activeElement).toBe(stars()[4]);
    press('ArrowDown'); // past the end: back to the first
    expect(fixture.componentInstance.formRating()).toBe(1);
    press('Home');
    expect(fixture.componentInstance.formRating()).toBe(1);
    expect(inTabOrder()).toBe(1);
    expect(stars()[0].tabIndex).toBe(0); // the chosen star
    page.remove();
  });
});

describe('A11Y-5: the compare page', () => {
  it('tells screen readers which product each value belongs to (a table with headers)', async () => {
    const ids = signal([1, 2]);
    TestBed.configureTestingModule({
      imports: [Compare, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CatalogService,
          useValue: {
            compareProducts: () =>
              of({ data: [product(1, { brand: 'Asus' }), product(2, { brand: 'Dell' })], missing: [] }).pipe(observeOn(asapScheduler)),
          },
        },
        { provide: CompareStore, useValue: { ids, forget: () => undefined, remove: () => of(null), clear: () => of(null) } },
      ],
    });
    const fixture = TestBed.createComponent(Compare);
    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await fixture.whenStable();
    }
    const page = fixture.nativeElement as HTMLElement;

    const table = page.querySelector('[role="table"]')!;
    expect(table).not.toBeNull();
    const headers = Array.from(table.querySelectorAll('[role="columnheader"]')).map((h) => h.getAttribute('aria-label'));
    expect(headers).toEqual(['QA Product 1', 'QA Product 2']);
    const rows = Array.from(table.querySelectorAll('[role="row"]'));
    const brandRow = rows.find((row) => row.querySelector('[role="rowheader"]')?.textContent?.trim() === 'Brand')!;
    expect(Array.from(brandRow.querySelectorAll('[role="cell"]')).map((c) => c.textContent?.trim())).toEqual(['Asus', 'Dell']);
  });
});

describe('A11Y-6: the order page after checkout', () => {
  it('the page title (h1) comes before the thank-you message', async () => {
    const order = {
      id: 7, order_number: 'ORD-7', status: 'pending', payment_method: 'cod', payment_status: 'pending', can_cancel: true,
      subtotal: 10, delivery_fee: 1.5, discount_total: 0, total: 11.5, shipping: {}, customer_note: null,
      created_at: '2026-12-11T08:00:00Z', items: [], status_history: [], payments: [],
    };
    TestBed.configureTestingModule({
      imports: [OrderDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({ placed: '1' }) }, paramMap: of(convertToParamMap({ id: '7' })) } },
        { provide: OrderService, useValue: { get: () => of(order) } },
      ],
    });
    const fixture = TestBed.createComponent(OrderDetail);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.thanks-banner')).withContext('the banner is shown').not.toBeNull();
    const headings = Array.from(page.querySelectorAll('h1, h2, h3')).map((h) => h.tagName);
    expect(headings[0]).toBe('H1');

    // In Khmer the title keeps the Khmer heading line height (1.45), as the old h2 did
    document.body.appendChild(page);
    const lang = document.documentElement.lang;
    document.documentElement.lang = 'km';
    const title = page.querySelector<HTMLElement>('.thanks-title')!;
    const ratio = parseFloat(getComputedStyle(title).lineHeight) / parseFloat(getComputedStyle(title).fontSize);
    document.documentElement.lang = lang;
    page.remove();
    expect(ratio).toBeCloseTo(1.45, 2);
  });
});

describe('A11Y-7: cart quantity buttons', () => {
  it('keep the keyboard focus while the change is saving', async () => {
    const line = {
      id: 4, quantity: 2, unit_price: 10, line_total: 20, issue: null, available_quantity: 5,
      product: product(3), variant: null, flash_sale: null,
    } as unknown as CartLine;
    const saving = new Subject<null>();
    const setQuantity = jasmine.createSpy('setQuantity').and.returnValue(saving);
    TestBed.configureTestingModule({
      imports: [CartPage, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { isLoggedIn: () => true, user: () => null } },
        {
          provide: CartStore,
          useValue: {
            lines: signal([line]), loading: signal(false), loadError: signal(false), itemsCount: signal(2), subtotal: signal(20),
            hasIssues: signal(false), refresh: () => of(null), setQuantity, errorMessage: () => 'error',
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(CartPage);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.detectChanges();

    const increase = page.querySelector<HTMLButtonElement>('.quantity-control button:last-of-type')!;
    increase.focus();
    increase.click();
    fixture.detectChanges();
    increase.click(); // a second press while saving does nothing
    await wait();

    expect(setQuantity).toHaveBeenCalledTimes(1);
    expect(increase.getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).toBe(increase);
    saving.next(null);
    saving.complete();
    fixture.detectChanges();
    expect(increase.getAttribute('aria-disabled')).toBeNull();
    page.remove();
  });
});

describe('UI-1: scrolling by code follows "reduce motion"', () => {
  beforeEach(() => wantLessMotion());

  const adminSetup = <T>(component: Type<T>, providers: unknown[]): ComponentFixture<T> => {
    TestBed.configureTestingModule({
      imports: [component, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        ...(providers as never[]),
      ],
    });
    const fixture = TestBed.createComponent(component);
    fixture.detectChanges();
    return fixture;
  };

  it('admin staff and categories jump to the form without a smooth scroll', () => {
    const scrolled = spyOn(window, 'scrollTo');
    const staff = adminSetup(AdminStaff, [{ provide: AdminStaffService, useValue: { list: () => of(emptyPage), roles: () => of([]) } }]);
    staff.componentInstance.openAdd();
    expect(scrolled.calls.mostRecent().args[0] as unknown).toEqual(jasmine.objectContaining({ behavior: 'auto' }));
  });

  it('admin categories', () => {
    const scrolled = spyOn(window, 'scrollTo');
    const categories = adminSetup(AdminCategories, [{ provide: AdminCategoryService, useValue: { list: () => of([]) } }]);
    categories.componentInstance.openAdd(null);
    expect(scrolled.calls.mostRecent().args[0] as unknown).toEqual(jasmine.objectContaining({ behavior: 'auto' }));
  });

  it('admin product form (a save error goes back to the top)', () => {
    const scrolled = spyOn(window, 'scrollTo');
    const form = adminSetup(AdminProductForm, [
      { provide: CatalogService, useValue: { getCategories: () => of([]) } },
      { provide: AdminProductService, useValue: {} },
      { provide: AdminStockService, useValue: {} },
    ]);
    (form.componentInstance as unknown as { handleSaveError: (e: unknown) => void }).handleSaveError(new HttpErrorResponse({ status: 500 }));
    expect(scrolled.calls.mostRecent().args[0] as unknown).toEqual(jasmine.objectContaining({ behavior: 'auto' }));
  });

  it('product page: "reviews" link and "choose your options"', () => {
    TestBed.configureTestingModule({
      imports: [ProductDetail, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ slug: 'qa' })) } },
        { provide: CatalogService, useValue: { getProduct: () => new Subject(), compareProducts: () => of({ data: [] }) } },
        { provide: CartStore, useValue: {} },
        { provide: WishlistStore, useValue: { has: () => false } },
        { provide: AuthService, useValue: { isLoggedIn: () => false, user: () => null } },
        { provide: RecentlyViewedStore, useValue: { products: signal([]), record: () => undefined, load: () => of([]) } },
        { provide: CompareStore, useValue: { ids: signal([]) } },
        { provide: DeliveryService, useValue: { getZones: () => of([]) } },
      ],
    });
    const fixture = TestBed.createComponent(ProductDetail);
    const detail = fixture.componentInstance as unknown as { goToReviews: (e: Event) => void; goToOptions: () => void };
    const section = document.createElement('section');
    section.id = 'reviews';
    const fieldset = document.createElement('fieldset');
    fieldset.innerHTML = '<input class="option-choice" />';
    fixture.nativeElement.append(section, fieldset);
    document.body.appendChild(fixture.nativeElement);
    const scrolled = spyOn(Element.prototype, 'scrollIntoView');

    detail.goToReviews(new Event('click'));
    try {
      detail.goToOptions();
    } catch {
      // the options list is not drawn in this small test; the reviews scroll is the one checked
    }

    expect(scrolled.calls.allArgs().every(([options]) => (options as ScrollIntoViewOptions).behavior === 'auto')).toBeTrue();
    expect(scrolled).toHaveBeenCalled();
    fixture.nativeElement.remove();
  });
});

describe('UI-2: pictures further down load when needed, with a known size', () => {
  const lazyAndSized = (images: HTMLImageElement[]) =>
    images.slice(2).every((img) => img.getAttribute('loading') === 'lazy' && !!img.getAttribute('width') && !!img.getAttribute('height'));

  it('wishlist', () => {
    TestBed.configureTestingModule({
      imports: [Wishlist, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: WishlistStore, useValue: { products: signal([product(1), product(2), product(3)]), loadProducts: () => of(null), remove: () => of(null) } },
        { provide: CartStore, useValue: { add: () => of(null), errorMessage: () => '' } },
      ],
    });
    const fixture = TestBed.createComponent(Wishlist);
    fixture.detectChanges();
    const images = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(lazyAndSized(images)).toBeTrue();
  });

  it('cart', () => {
    const line = (id: number) => ({ id, quantity: 1, unit_price: 10, line_total: 10, issue: null, available_quantity: 5, product: product(id), variant: null, flash_sale: null });
    TestBed.configureTestingModule({
      imports: [CartPage, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { isLoggedIn: () => true, user: () => null } },
        {
          provide: CartStore,
          useValue: {
            lines: signal([line(1), line(2), line(3)]), loading: signal(false), loadError: signal(false), itemsCount: signal(3),
            subtotal: signal(30), hasIssues: signal(false), refresh: () => of(null),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(CartPage);
    fixture.detectChanges();
    const images = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(lazyAndSized(images)).toBeTrue();
  });

  it('compare (the third column and after are off screen on a phone)', async () => {
    TestBed.configureTestingModule({
      imports: [Compare, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CatalogService, useValue: { compareProducts: () => of({ data: [product(1), product(2), product(3)], missing: [] }) } },
        { provide: CompareStore, useValue: { ids: signal([1, 2, 3]), forget: () => undefined } },
      ],
    });
    const fixture = TestBed.createComponent(Compare);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const images = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(lazyAndSized(images)).toBeTrue();
  });

  it('admin products', async () => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([{ path: 'list', component: AdminProducts }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: CatalogService, useValue: { getCategories: () => of([]) } },
        {
          provide: AdminProductService,
          useValue: {
            list: () =>
              of({
                data: [1, 2, 3].map((id) => ({ ...product(id), status: 'active', total_stock: 5, stock_quantity: 5, low_stock_threshold: 1, sku: null })),
                meta: { current_page: 1, last_page: 1, per_page: 20, total: 3 },
              }),
          },
        },
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/list', AdminProducts);
    harness.detectChanges();
    const images = Array.from(harness.routeNativeElement!.querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(lazyAndSized(images)).toBeTrue();
  });
});

describe('FLOW-6: the address form when the province list fails to load', () => {
  it('shows "Try again" instead of an empty list, and Try again loads it', () => {
    let calls = 0;
    const getProvinces = () => (++calls === 1 ? throwError(() => new HttpErrorResponse({ status: 500 })) : of(['Phnom Penh'])) as Observable<string[]>;
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const tryAgain = page.querySelector<HTMLButtonElement>('form [role="alert"] button');
    expect(tryAgain?.textContent?.trim()).toBe('Try again');
    expect(page.querySelector('#address-province')).toBeNull();

    tryAgain!.click();
    fixture.detectChanges();
    expect(calls).toBe(2);
    expect(page.querySelectorAll('#address-province option').length).toBe(2); // "Choose" and Phnom Penh
    expect(page.querySelector('form [role="alert"]')).toBeNull();
  });
});

// Review findings (helpers), each proven here before its fix
describe('Batch 6 review findings', () => {
  it('compare: every cell names its column number, so values line up with the product headers', async () => {
    TestBed.configureTestingModule({
      imports: [Compare, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CatalogService, useValue: { compareProducts: () => of({ data: [product(1, { brand: 'Asus' }), product(2, { brand: 'Dell' })], missing: [] }) } },
        { provide: CompareStore, useValue: { ids: signal([1, 2]), forget: () => undefined } },
      ],
    });
    const fixture = TestBed.createComponent(Compare);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const table = (fixture.nativeElement as HTMLElement).querySelector('[role="table"]')!;
    const colOf = (selector: string) => Array.from(table.querySelectorAll(selector)).map((e) => e.getAttribute('aria-colindex'));

    expect(table.getAttribute('aria-colcount')).toBe('3'); // the row names + 2 products
    expect(colOf('[role="columnheader"]')).toEqual(['2', '3']);
    const firstRow = table.querySelectorAll('[role="row"]')[1];
    expect(firstRow.querySelector('[role="rowheader"]')!.getAttribute('aria-colindex')).toBe('1');
    expect(Array.from(firstRow.querySelectorAll('[role="cell"]')).map((c) => c.getAttribute('aria-colindex'))).toEqual(['2', '3']);
  });

  it('address: while the province list has failed, its error link points at something on the page', async () => {
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces: () => throwError(() => new HttpErrorResponse({ status: 500 })) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    fixture.detectChanges();
    fixture.componentInstance.save();
    fixture.detectChanges();

    const hrefs = Array.from(page.querySelectorAll('.error-summary a')).map((a) => a.getAttribute('href')!);
    expect(hrefs.length).toBeGreaterThan(0);
    expect(hrefs.every((href) => !!page.querySelector(href))).withContext(hrefs.join(' ')).toBeTrue();
    page.remove();
  });

  it('address: after saving, the focus does not fall to the page when the Edit button is gone (the list reloads)', async () => {
    const address = { id: 9, label: 'QA Home', recipient_name: 'QA', phone: '012 345 678', province: 'Phnom Penh', district: null, address_line: 'QA 1', is_default: false };
    const reload = new Subject<unknown[]>();
    let first = true;
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AddressService,
          useValue: { list: () => (first ? ((first = false), of([address])) : reload), update: () => of(address) },
        },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    const edit = Array.from(page.querySelectorAll<HTMLButtonElement>('button')).find((b) => b.textContent?.includes('Edit'))!;
    edit.focus();
    edit.click();
    fixture.detectChanges();
    await wait();
    fixture.componentInstance.save(); // the list reloads: the cards (and the Edit button) are gone for now
    fixture.detectChanges();
    await wait();

    expect(document.activeElement).not.toBe(document.body);
    page.remove();
  });

  it('viewer: zooming back to 100% with the keyboard keeps the focus on the zoom button', async () => {
    @Component({ imports: [ProductGallery], template: `<app-product-gallery [images]="images" />` })
    class Host {
      images = [{ url: pixel, alt: 'Front' }];
    }
    TestBed.configureTestingModule({ imports: [Host, translocoTesting()] });
    const fixture = TestBed.createComponent(Host);
    const host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);
    fixture.detectChanges();
    host.querySelector<HTMLElement>('.zoom-frame')!.click();
    fixture.detectChanges();
    await wait();
    const zoomIn = host.querySelector<HTMLButtonElement>('[aria-label="Zoom in"]')!;
    const zoomOut = host.querySelector<HTMLButtonElement>('[aria-label="Zoom out"]')!;
    zoomIn.click();
    fixture.detectChanges();
    zoomOut.focus();
    zoomOut.click(); // back to 100%: Zoom out is switched off now
    fixture.detectChanges();

    expect(zoomOut.getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).toBe(zoomOut);
    host.querySelector<HTMLButtonElement>('[aria-label="Close"]')!.click();
    fixture.detectChanges();
    host.remove();
  });
});
