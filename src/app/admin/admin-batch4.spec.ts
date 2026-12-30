import { ApplicationInitStatus, ApplicationRef, Component, Type, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterOutlet, provideRouter, withInMemoryScrolling } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, Subject, of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { translocoTesting } from '../../testing/transloco-testing';
import { AuthService } from '../services/auth.service';
import { LanguageService } from '../services/language.service';
import { CatalogService } from '../services/catalog.service';
import { AdminProductService } from '../services/admin-product.service';
import { AdminCustomerService } from '../services/admin-customer.service';
import { AdminStaffService } from '../services/admin-staff.service';
import { AdminReviewService } from '../services/admin-review.service';
import { AdminAuditService } from '../services/admin-audit.service';
import { AdminCouponService } from '../services/admin-coupon.service';
import { AdminFlashSaleService } from '../services/admin-flash-sale.service';
import { AdminCategoryService } from '../services/admin-category.service';
import { AdminStockService } from '../services/admin-stock.service';
import { AdminProducts } from './admin-products/admin-products';
import { AdminCustomers } from './admin-customers/admin-customers';
import { AdminStaff } from './admin-staff/admin-staff';
import { AdminReviews } from './admin-reviews/admin-reviews';
import { AdminAudit } from './admin-audit/admin-audit';
import { AdminCoupons } from './admin-coupons/admin-coupons';
import { AdminFlashSales } from './admin-flash-sales/admin-flash-sales';
import { AdminCategories } from './admin-categories/admin-categories';
import { AdminProductForm } from './admin-product-form/admin-product-form';
import { AdminProductSpecs } from './admin-product-specs/admin-product-specs';
import { unsavedChangesGuard } from './unsaved-changes.guard';

// Batch 4 (admin): proof tests, written before the fixes

const emptyPage = (page = 1) => ({ data: [], meta: { current_page: page, last_page: 5, per_page: 20, total: 90 } });
const signedIn = signal(true);
const admin = { hasPermission: () => true, user: signal({ id: 1, language: 'en' }), isStaff: () => true, isLoggedIn: signedIn };

@Component({ template: '<h1>Somewhere else</h1>' })
class OtherPage {}

// Opens a component at /list?... with the real router, and records each list request
async function openList<T>(component: Type<T>, url: string, serviceToken: unknown, extra: Record<string, unknown> = {}, more: unknown[] = []) {
  const calls: Record<string, unknown>[] = [];
  TestBed.configureTestingModule({
    imports: [translocoTesting()],
    providers: [
      provideRouter([
        { path: 'list', component },
        { path: 'other', component: OtherPage },
      ]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: AuthService, useValue: admin },
      { provide: LanguageService, useValue: { lang: signal('en') } },
      {
        provide: serviceToken,
        useValue: {
          list: (filters: Record<string, unknown>) => {
            calls.push(filters);
            return of({ ...emptyPage(Number(filters['page'] ?? 1)), counts: { pending: 0, approved: 0, hidden: 0 } });
          },
          roles: () => of([]),
          ...extra,
        },
      },
      ...(more as never[]),
    ],
  });
  const harness = await RouterTestingHarness.create();
  const page = await harness.navigateByUrl(url, component);
  harness.detectChanges();
  return { harness, page, calls, router: TestBed.inject(Router) };
}

const changeEvent = (value: string) => ({ target: { value, checked: value === 'on' } }) as unknown as Event;

// A tiny app root with a page outlet, for the scrolling test
@Component({ selector: 'qa-scroll-root', imports: [RouterOutlet], template: '<router-outlet />' })
class ScrollRoot {}

describe('BUG-15: admin lists keep their filters and page in the address', () => {
  it('a filter change does not jump the page back to the top (the app scrolls to the top on page changes)', async () => {
    const tall = document.createElement('div');
    tall.style.height = '5000px';
    document.body.appendChild(tall);
    document.documentElement.style.scrollBehavior = 'auto'; // no smooth scrolling: see each jump at once
    try {
      TestBed.configureTestingModule({
        imports: [translocoTesting()],
        providers: [
          // The same scrolling setting as the real app (app.routes.ts)
          provideRouter([{ path: 'list', component: AdminCoupons }], withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
          { provide: AuthService, useValue: admin },
          { provide: LanguageService, useValue: { lang: signal('en') } },
          { provide: AdminCouponService, useValue: { list: () => of(emptyPage(1)) } },
        ],
      });
      // A real app start (like main.ts), so the router's scrolling is switched on
      const host = document.createElement('qa-scroll-root');
      document.body.appendChild(host);
      let page: AdminCoupons | undefined;
      const realInit = AdminCoupons.prototype.ngOnInit;
      spyOn(AdminCoupons.prototype, 'ngOnInit').and.callFake(function (this: AdminCoupons) {
        page = this; // keep the page the router created
        realInit.call(this);
      });
      await TestBed.inject(ApplicationInitStatus).donePromise; // wait for the app start-up work
      const root = TestBed.inject(ApplicationRef).bootstrap(ScrollRoot);
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/list');
      await new Promise((resolve) => setTimeout(resolve, 100));
      window.scrollTo({ top: 600, behavior: 'instant' });
      const before = window.scrollY;
      expect(before).toBeGreaterThan(0);

      page!.onStatusChange(changeEvent('active'));
      await new Promise((resolve) => setTimeout(resolve, 200)); // the router scrolls a moment after the change

      expect(router.url).toBe('/list?status=active');
      expect(window.scrollY).toBe(before);
      root.destroy();
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
      tall.remove();
      document.querySelector('qa-scroll-root')?.remove();
      document.documentElement.style.scrollBehavior = '';
    }
  });

  it('products', async () => {
    const { page, calls, router, harness } = await openList(
      AdminProducts,
      '/list?search=mug&status=active&category_id=3&low_stock=1&sort=name&page=2',
      AdminProductService,
      {},
      [{ provide: CatalogService, useValue: { getCategories: () => of([]) } }],
    );
    // calls[0]: the first request (the fake pages are empty, so the list then steps back a page)
    expect(calls[0]).toEqual(jasmine.objectContaining({ search: 'mug', status: 'active', category_id: '3', low_stock: 1, sort: 'name', page: 2 }));

    page.setStatusFilter(changeEvent('draft'));
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=mug&status=draft&category_id=3&low_stock=1&sort=name');
  });

  it('products: an old link to page 999 goes straight to the last page (not one page at a time)', async () => {
    const pages: number[] = [];
    await openList(AdminProducts, '/list?page=999', AdminProductService, {
      list: (filters: Record<string, unknown>) => {
        const page = Number(filters['page']);
        pages.push(page);
        // 3 pages of products: pages after 3 are empty
        return of({ data: page <= 3 ? [{ id: page }] : [], meta: { current_page: page, last_page: 3, per_page: 20, total: 45 } });
      },
    }, [{ provide: CatalogService, useValue: { getCategories: () => of([]) } }]);

    expect(pages).toEqual([999, 3]);
  });

  it('customers', async () => {
    const { page, calls, router, harness } = await openList(AdminCustomers, '/list?search=dara&is_active=0&sort=name&page=3', AdminCustomerService);
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ search: 'dara', is_active: '0', sort: 'name', page: 3 }));

    page.goToPage(4);
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=dara&is_active=0&sort=name&page=4');
  });

  it('staff', async () => {
    const { page, calls, router, harness } = await openList(AdminStaff, '/list?search=sok&role=manager&is_active=1&page=2', AdminStaffService);
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ search: 'sok', role: 'manager', is_active: '1', page: 2 }));

    page.setActiveFilter(changeEvent(''));
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=sok&role=manager');
  });

  it('reviews (Pending stays the default tab)', async () => {
    const { page, calls, router, harness } = await openList(AdminReviews, '/list?status=hidden&search=late&page=2', AdminReviewService);
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ status: 'hidden', search: 'late', page: 2 }));

    page.onTab('pending');
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=late');
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ status: 'pending', page: 1 }));
  });

  it('audit log', async () => {
    const { page, calls, router, harness } = await openList(
      AdminAudit,
      '/list?search=refund&area=order&action=order.status_changed&user_id=4&date_from=2026-12-01&date_to=2026-12-10&page=2',
      AdminAuditService,
      {},
      [{ provide: AdminStaffService, useValue: { list: () => of(emptyPage()) } }],
    );
    expect(calls.at(-1)).toEqual(
      jasmine.objectContaining({ search: 'refund', area: 'order', action: 'order.status_changed', user_id: '4', date_from: '2026-12-01', date_to: '2026-12-10', page: 2 }),
    );

    // Choosing another area still clears the action (the same rule as before)
    page.setArea(changeEvent('coupon'));
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=refund&area=coupon&user_id=4&date_from=2026-12-01&date_to=2026-12-10');
  });

  it('coupons', async () => {
    const { page, calls, router, harness } = await openList(AdminCoupons, '/list?search=SAVE&status=inactive&page=2', AdminCouponService);
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ search: 'SAVE', status: 'inactive', page: 2 }));

    page.onStatusChange(changeEvent('active'));
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=SAVE&status=active');
  });

  it('flash sales', async () => {
    const { page, calls, router, harness } = await openList(
      AdminFlashSales,
      '/list?search=12&status=live&page=2',
      AdminFlashSaleService,
      {},
      [{ provide: AdminProductService, useValue: { list: () => of(emptyPage()) } }],
    );
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ search: '12', status: 'live', page: 2 }));

    page.goToPage(3);
    await harness.fixture.whenStable();
    expect(router.url).toBe('/list?search=12&status=live&page=3');
  });

  it('pressing Search again with the same text still loads the list again (e.g. after an error)', async () => {
    const { page, calls, harness } = await openList(AdminCustomers, '/list?search=dara', AdminCustomerService);
    const before = calls.length;

    page.applySearch('dara'); // the address does not change
    await harness.fixture.whenStable();

    expect(calls.length).toBe(before + 1);
  });

  it('ignores values the list does not know (someone edited the address)', async () => {
    const { calls } = await openList(AdminCoupons, '/list?status=everything&page=-4', AdminCouponService);
    expect(calls.at(-1)).toEqual(jasmine.objectContaining({ status: '', page: 1 }));
  });
});

describe('BUG-16: an old search answer never replaces the newer list', () => {
  const lists = [
    ['coupons', AdminCoupons, AdminCouponService],
    ['flash sales', AdminFlashSales, AdminFlashSaleService],
  ] as const;

  for (const [name, component, token] of lists) {
    it(name, async () => {
      const answers: Subject<unknown>[] = [];
      TestBed.configureTestingModule({
        imports: [component, translocoTesting()],
        providers: [
          provideRouter([]),
          provideHttpClient(),
          provideHttpClientTesting(),
          { provide: AuthService, useValue: admin },
          { provide: LanguageService, useValue: { lang: signal('en') } },
          { provide: AdminProductService, useValue: { list: () => of(emptyPage()) } },
          {
            provide: token,
            useValue: {
              list: () => {
                const answer = new Subject<unknown>();
                answers.push(answer);
                return answer;
              },
            },
          },
        ],
      });
      const fixture = TestBed.createComponent(component as Type<{ load(): void; errorMessage: () => string }>);
      fixture.detectChanges();
      const list = fixture.componentInstance as unknown as { load(): void; coupons?: () => unknown[]; sales?: () => unknown[] };

      // Two searches: the newer answer comes first, then the old one
      list.load();
      list.load();
      const newest = answers.at(-1)!;
      const older = answers.at(-2)!;
      newest.next({ data: [{ id: 2, code: 'NEW', name: 'New' }], meta: { current_page: 1, last_page: 1, total: 1 } });
      newest.complete();
      older.next({ data: [{ id: 1, code: 'OLD', name: 'Old' }], meta: { current_page: 1, last_page: 1, total: 1 } });
      older.complete();

      const rows = (list.coupons ?? list.sales)!() as { id: number }[];
      expect(rows.map((row) => row.id)).toEqual([2]);
    });
  }
});

describe('ADM-3: flash sale form loads only the sale being edited', () => {
  const sale = (id: number) =>
    ({ id, name: `Sale ${id}`, name_km: null, description: null, starts_at: '2026-12-20T00:00:00Z', ends_at: '2026-12-21T00:00:00Z', is_active: true, status: 'scheduled', products_count: 1 }) as never;
  const withProduct = (id: number, productId: number) => ({
    ...(sale(id) as object),
    products: [{ product_id: productId, name: `Product ${productId}`, name_km: null, price: 10, has_variants: false, discount_type: 'percent', discount_value: 10 }],
  });

  let gets: { id: number; answer: Subject<unknown> }[];
  let saves: number;

  const render = () => {
    gets = [];
    saves = 0;
    TestBed.configureTestingModule({
      imports: [AdminFlashSales, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AdminProductService, useValue: { list: () => of(emptyPage()) } },
        {
          provide: AdminFlashSaleService,
          useValue: {
            list: () => of({ data: [sale(1), sale(2)], meta: { current_page: 1, last_page: 1, total: 2 } }),
            get: (id: number) => {
              const answer = new Subject<unknown>();
              gets.push({ id, answer });
              return answer;
            },
            update: () => {
              saves++;
              return of(sale(1));
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminFlashSales);
    fixture.detectChanges();
    return fixture;
  };

  it('Edit on sale A then quickly on sale B shows only the products of B', () => {
    const fixture = render();
    const page = fixture.componentInstance;
    page.openForm(sale(1));
    page.openForm(sale(2));
    gets[1].answer.next(withProduct(2, 22));
    gets[1].answer.complete();
    gets[0].answer.next(withProduct(1, 11)); // the late answer for sale A
    gets[0].answer.complete();

    expect(page.lines.getRawValue().map((line) => line.product_id)).toEqual([22]);
  });

  it('Edit on a slow sale, then "New flash sale": the new form can be saved (not stuck on loading)', () => {
    const fixture = render();
    const page = fixture.componentInstance;
    page.openForm(sale(1)); // still loading
    page.openForm(); // a new sale
    gets[0].answer.next(withProduct(1, 11));
    gets[0].answer.complete();
    fixture.detectChanges();

    expect(page.formLoading()).toBeFalse();
    expect(page.lines.length).toBe(0);
  });

  it('QA BUG-02: 100% off is refused before it is sent (the product would be free); 99% is sent', () => {
    const fixture = render();
    const page = fixture.componentInstance;
    page.openForm(sale(1));
    gets[0].answer.next(withProduct(1, 11));
    gets[0].answer.complete();

    page.lines.at(0).controls.discount_value.setValue(100);
    page.save();
    expect(saves).toBe(0);
    expect(page.formError()).toContain('Product 11: a percent discount must be less than 100.');

    page.lines.at(0).controls.discount_value.setValue(99);
    page.save();
    expect(saves).toBe(1);
  });

  it('after a failed load, Save is switched off (it would remove the products of the sale)', () => {
    const fixture = render();
    const page = fixture.componentInstance;
    page.openForm(sale(1));
    gets[0].answer.error(new HttpErrorResponse({ status: 500 }));
    fixture.detectChanges();

    const saveButton = (fixture.nativeElement as HTMLElement).querySelector('form button[type="submit"]') as HTMLButtonElement;
    expect(saveButton.disabled).toBeTrue();
    page.save();
    expect(saves).toBe(0);
  });
});

describe('BUG-17: reopening a form starts clean (no "required" messages before Save)', () => {
  const visibleErrors = (element: HTMLElement) => element.querySelectorAll('.field-error, [id$="-error"]:not(:empty)').length;

  it('staff', () => {
    TestBed.configureTestingModule({
      imports: [AdminStaff, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AdminStaffService, useValue: { list: () => of(emptyPage()), roles: () => of([]) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminStaff);
    fixture.detectChanges();
    const page = fixture.componentInstance;

    page.openAdd();
    page.save(); // empty: shows the messages
    page.closeForm();
    page.openAdd();
    fixture.detectChanges();

    expect(page.submitted()).toBeFalse();
    expect(page.errorFor('name')).toBe('');
  });

  it('categories', () => {
    TestBed.configureTestingModule({
      imports: [AdminCategories, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: AdminCategoryService, useValue: { list: () => of([]) } },
      ],
    });
    const fixture = TestBed.createComponent(AdminCategories);
    fixture.detectChanges();
    const page = fixture.componentInstance;

    page.openAdd(null);
    page.save();
    page.closeForm();
    page.openAdd(null);
    fixture.detectChanges();

    expect(page.submitted()).toBeFalse();
    expect(visibleErrors(fixture.nativeElement)).toBe(0);
  });
});

describe('FLOW-5: leaving the product form with unsaved changes asks first', () => {
  const product = {
    id: 7, name: 'QA Mug', name_km: null, slug: 'qa-mug', category_id: 1, category: { id: 1, name: 'Home' }, brand: null, sku: null,
    description: null, description_km: null, price: 10, sale_price: null, stock_quantity: 5, total_stock: 5, low_stock_threshold: 5,
    is_featured: false, status: 'draft', images: [], has_variants: false,
  };

  type Save = (input: Record<string, unknown>) => Observable<unknown>;
  const open = async (url = '/edit/7', from = '', save: Save = (input) => of({ ...product, ...input })) => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([
          { path: 'edit/:id', component: AdminProductForm, canDeactivate: [unsavedChangesGuard] },
          { path: 'other', component: OtherPage },
          { path: 'admin/products', component: OtherPage },
          { path: 'admin/products/new', component: AdminProductForm, canDeactivate: [unsavedChangesGuard] },
          { path: 'admin/products/:id/edit', component: AdminProductForm, canDeactivate: [unsavedChangesGuard] },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: admin },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: CatalogService, useValue: { getCategories: () => of([{ id: 1, name: 'Home', children: [] }]) } },
        { provide: AdminStockService, useValue: {} },
        {
          provide: AdminProductService,
          useValue: {
            get: () => of(product),
            getSpecs: () => of([]),
            update: (_id: number, input: Record<string, unknown>): Observable<unknown> => save(input),
            create: (input: Record<string, unknown>): Observable<unknown> => save(input),
          },
        },
      ],
    });
    const harness = await RouterTestingHarness.create();
    if (from) {
      await harness.navigateByUrl(from);
    }
    const form = await harness.navigateByUrl(url, AdminProductForm);
    harness.detectChanges();
    return { harness, form, router: TestBed.inject(Router) };
  };

  // The question pop-up (not a toast left by another test): its buttons, once it is on screen
  const dialogButtons = async () => {
    const question = () => document.querySelector('.swal2-modal:not(.swal2-hide)');
    for (let i = 0; i < 60 && question()?.querySelector('.swal2-title')?.textContent !== 'Leave without saving?'; i++) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    const popup = question();
    return {
      title: popup?.querySelector('.swal2-title')?.textContent ?? '',
      confirm: popup?.querySelector('.swal2-confirm') as HTMLButtonElement | null,
      cancel: popup?.querySelector('.swal2-cancel') as HTMLButtonElement | null,
    };
  };

  afterEach(() => {
    Swal.close();
    signedIn.set(true);
  });

  it('no question when nothing changed', async () => {
    const { router } = await open();
    expect(await router.navigateByUrl('/other')).toBeTrue();
  });

  it('a change: asks, Cancel (focused first) keeps the page and the change', async () => {
    const { form, router } = await open();
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();

    const leaving = router.navigateByUrl('/other');
    const dialog = await dialogButtons();
    expect(dialog.title).toBe('Leave without saving?');
    expect(document.activeElement).toBe(dialog.cancel);
    dialog.cancel!.click();

    expect(await leaving).toBeFalse();
    expect(router.url).toBe('/edit/7');
    expect(form.form.controls.name.value).toBe('QA Mug changed');
  });

  it('a change: "Leave without saving" leaves', async () => {
    const { form, router } = await open();
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();

    const leaving = router.navigateByUrl('/other');
    (await dialogButtons()).confirm!.click();

    expect(await leaving).toBeTrue();
    expect(router.url).toBe('/other');
  });

  it('no question once the staff member is signed out (sign out, or the session expired)', async () => {
    const { form, router } = await open();
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();
    signedIn.set(false);

    expect(await router.navigateByUrl('/other')).toBeTrue();
  });

  it('no question after a successful save', async () => {
    const { form, router } = await open();
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();
    form.save();

    // No question: the navigation finishes by itself (a question would wait for a click)
    expect(await router.navigateByUrl('/other')).toBeTrue();
  });

  // ---- After saving, the page goes back to the products list ----

  it('"Save changes" goes back to the list, with its filters and page', async () => {
    const { harness, form, router } = await open('/edit/7', '/admin/products?status=draft&page=2');
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();
    form.save();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/admin/products?status=draft&page=2');
  });

  it('opened from another page: goes to the plain list', async () => {
    const { harness, form, router } = await open('/edit/7', '/other');
    form.save();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/admin/products');
  });

  it('"Create product" goes back to the list too', async () => {
    const { harness, form, router } = await open('/admin/products/new', '/admin/products?page=3');
    form.form.patchValue({ name: 'New mug', category_id: 1, price: 5 });
    form.form.markAsDirty();
    form.save();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/admin/products?page=3');
  });

  it('a save that fails stays on the page and keeps what was typed', async () => {
    const { harness, form, router } = await open('/edit/7', '', () => throwError(() => new HttpErrorResponse({ status: 500 })));
    form.form.controls.name.setValue('QA Mug changed');
    form.form.markAsDirty();
    form.save();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/edit/7');
    expect(form.form.controls.name.value).toBe('QA Mug changed');
    expect(form.formError()).not.toBe('');
  });

  it('left while it was saving: does not pull the staff member back', async () => {
    const answer = new Subject<unknown>();
    const { harness, form, router } = await open('/edit/7', '', () => answer);
    form.save();
    await router.navigateByUrl('/other');
    answer.next(product);
    await harness.fixture.whenStable();
    expect(router.url).toBe('/other');
  });

  it('specifications that are not saved yet: asks before leaving, "Keep editing" keeps them', async () => {
    const { harness, form, router } = await open();
    const specs = harness.routeDebugElement!.query(By.directive(AdminProductSpecs)).componentInstance as AdminProductSpecs;
    specs.addRow();
    specs.rows.at(0).controls['name'].setValue('Color');
    specs.rows.markAsDirty();
    form.save();

    const dialog = await dialogButtons();
    expect(dialog.title).toBe('Leave without saving?');
    // The "Product updated" message must not replace the question
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(document.querySelector('.swal2-toast')).toBeNull();
    dialog.cancel!.click();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/edit/7');
    expect(specs.rows.at(0).controls['name'].value).toBe('Color');
  });

  // The Enter key presses the FIRST submit button of a form: it must be the normal one
  const createButtons = (harness: RouterTestingHarness) => {
    const buttons = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLButtonElement>('form.admin-form button'));
    const create = buttons.find((button) => button.type === 'submit')!;
    const withPictures = buttons.find((button) => button.textContent!.trim() === 'Create and add pictures')!;
    expect(create.textContent!.trim()).toBe('Create product');
    return { create, withPictures };
  };

  it('"Create and add pictures" opens the edit page at the pictures; saving there goes back to the list', async () => {
    const { harness, form, router } = await open('/admin/products/new', '/admin/products?page=3');
    document.body.appendChild(harness.fixture.nativeElement);
    form.form.patchValue({ name: 'New mug', category_id: 1, price: 5 });
    form.form.markAsDirty();
    createButtons(harness).withPictures.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/admin/products/7/edit');
    expect(document.activeElement?.textContent?.trim()).toBe('Add pictures');

    const editPage = harness.routeDebugElement!.componentInstance as AdminProductForm;
    editPage.save();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/admin/products?page=3');
    harness.fixture.nativeElement.remove();
  });

  it('after a refused "Create and add pictures", the normal button goes to the list', async () => {
    let refuse = true;
    const { harness, router, form } = await open('/admin/products/new', '', (input) =>
      refuse ? throwError(() => new HttpErrorResponse({ status: 500 })) : of({ ...product, ...input }));
    form.form.patchValue({ name: 'New mug', category_id: 1, price: 5 });
    const { create, withPictures } = createButtons(harness);
    withPictures.click();
    harness.detectChanges();
    refuse = false;
    create.click();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/admin/products');
  });
});
