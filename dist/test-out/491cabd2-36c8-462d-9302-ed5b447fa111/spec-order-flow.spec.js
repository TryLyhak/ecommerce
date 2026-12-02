import {
  CatalogService,
  init_catalog_service
} from "./chunk-23YBCQAR.js";
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-LKI2KIQF.js";
import {
  TestBed,
  init_testing,
  init_testing2,
  provideLocationMocks
} from "./chunk-YOAEZQTC.js";
import {
  CartStore,
  init_cart_store_service
} from "./chunk-RTEPISTF.js";
import {
  init_toast,
  require_sweetalert2_all,
  showToast
} from "./chunk-A2JB6WHQ.js";
import {
  AuthService,
  init_auth_service
} from "./chunk-WBYCJBR7.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
  init_order_model
} from "./chunk-GGB23XMG.js";
import {
  apiErrorMessage,
  apiErrorMessages,
  init_api_error
} from "./chunk-EVNE7OCY.js";
import {
  ActivatedRoute,
  NoPreloading,
  ROUTER_CONFIGURATION,
  ROUTER_PROVIDERS,
  ROUTES,
  Router,
  RouterLink,
  RouterModule,
  RouterOutlet,
  afterNextNavigation,
  init_router,
  init_router2,
  init_router_module,
  provideRouter,
  withPreloading
} from "./chunk-B46AYEFA.js";
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  environment,
  init_environment,
  init_http
} from "./chunk-CJNXAFKA.js";
import "./chunk-PO3EUTTP.js";
import {
  Component,
  CurrencyPipe,
  DatePipe,
  DestroyRef,
  EMPTY,
  FactoryTarget,
  Injectable,
  Input,
  Location,
  NgModule,
  Observable,
  Pipe,
  ViewChild,
  __decorate,
  assertInInjectionContext,
  catchError,
  computed,
  core_exports,
  exhaustMap,
  filter,
  finalize,
  forkJoin,
  init_common,
  init_core,
  init_esm,
  init_operators,
  init_root_effect_scheduler,
  init_tslib_es6,
  inject,
  input,
  interval,
  map,
  of,
  signal,
  takeUntil,
  ɵɵngDeclareClassMetadata,
  ɵɵngDeclareComponent,
  ɵɵngDeclareFactory,
  ɵɵngDeclareInjectable,
  ɵɵngDeclareInjector,
  ɵɵngDeclareNgModule
} from "./chunk-MNWI47MZ.js";
import {
  __async,
  __commonJS,
  __esm,
  __objRest,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-FWMZPJRE.js";

// node_modules/@angular/router/fesm2022/testing.mjs
var RouterTestingModule, RootFixtureService, RootCmp, RouterTestingHarness;
var init_testing3 = __esm({
  "node_modules/@angular/router/fesm2022/testing.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_testing();
    init_router2();
    init_router_module();
    init_testing2();
    RouterTestingModule = class _RouterTestingModule {
      static withRoutes(routes2, config) {
        return {
          ngModule: _RouterTestingModule,
          providers: [
            { provide: ROUTES, multi: true, useValue: routes2 },
            { provide: ROUTER_CONFIGURATION, useValue: config ? config : {} }
          ]
        };
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: _RouterTestingModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.1.2", ngImport: core_exports, type: _RouterTestingModule, exports: [RouterModule] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: _RouterTestingModule, providers: [
        ROUTER_PROVIDERS,
        provideLocationMocks(),
        withPreloading(NoPreloading).\u0275providers,
        { provide: ROUTES, multi: true, useValue: [] }
      ], imports: [RouterModule] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: RouterTestingModule, decorators: [{
      type: NgModule,
      args: [{
        exports: [RouterModule],
        providers: [
          ROUTER_PROVIDERS,
          provideLocationMocks(),
          withPreloading(NoPreloading).\u0275providers,
          { provide: ROUTES, multi: true, useValue: [] }
        ]
      }]
    }] });
    RootFixtureService = class _RootFixtureService {
      fixture;
      harness;
      createHarness() {
        if (this.harness) {
          throw new Error("Only one harness should be created per test.");
        }
        this.harness = new RouterTestingHarness(this.getRootFixture());
        return this.harness;
      }
      getRootFixture() {
        if (this.fixture !== void 0) {
          return this.fixture;
        }
        this.fixture = TestBed.createComponent(RootCmp);
        this.fixture.detectChanges();
        return this.fixture;
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: _RootFixtureService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: _RootFixtureService, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: RootFixtureService, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
    RootCmp = class _RootCmp {
      outlet;
      routerOutletData = signal(void 0, ...ngDevMode ? [{ debugName: "routerOutletData" }] : []);
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: _RootCmp, deps: [], target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.1.2", type: _RootCmp, isStandalone: true, selector: "ng-component", viewQueries: [{ propertyName: "outlet", first: true, predicate: RouterOutlet, descendants: true }], ngImport: core_exports, template: '<router-outlet [routerOutletData]="routerOutletData()"></router-outlet>', isInline: true, dependencies: [{ kind: "directive", type: RouterOutlet, selector: "router-outlet", inputs: ["name", "routerOutletData"], outputs: ["activate", "deactivate", "attach", "detach"], exportAs: ["outlet"] }] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.1.2", ngImport: core_exports, type: RootCmp, decorators: [{
      type: Component,
      args: [{
        template: '<router-outlet [routerOutletData]="routerOutletData()"></router-outlet>',
        imports: [RouterOutlet]
      }]
    }], propDecorators: { outlet: [{
      type: ViewChild,
      args: [RouterOutlet]
    }] } });
    RouterTestingHarness = class {
      /**
       * Creates a `RouterTestingHarness` instance.
       *
       * The `RouterTestingHarness` also creates its own root component with a `RouterOutlet` for the
       * purposes of rendering route components.
       *
       * Throws an error if an instance has already been created.
       * Use of this harness also requires `destroyAfterEach: true` in the `ModuleTeardownOptions`
       *
       * @param initialUrl The target of navigation to trigger before returning the harness.
       */
      static create(initialUrl) {
        return __async(this, null, function* () {
          const harness = TestBed.inject(RootFixtureService).createHarness();
          if (initialUrl !== void 0) {
            yield harness.navigateByUrl(initialUrl);
          }
          return harness;
        });
      }
      /**
       * Fixture of the root component of the RouterTestingHarness
       */
      fixture;
      /** @internal */
      constructor(fixture) {
        this.fixture = fixture;
      }
      /** Instructs the root fixture to run change detection. */
      detectChanges() {
        this.fixture.detectChanges();
      }
      /** The `DebugElement` of the `RouterOutlet` component. `null` if the outlet is not activated. */
      get routeDebugElement() {
        const outlet = this.fixture.componentInstance.outlet;
        if (!outlet || !outlet.isActivated) {
          return null;
        }
        return this.fixture.debugElement.query((v) => v.componentInstance === outlet.component);
      }
      /** The native element of the `RouterOutlet` component. `null` if the outlet is not activated. */
      get routeNativeElement() {
        return this.routeDebugElement?.nativeElement ?? null;
      }
      navigateByUrl(url, requiredRoutedComponentType) {
        return __async(this, null, function* () {
          const router = TestBed.inject(Router);
          let resolveFn;
          const redirectTrackingPromise = new Promise((resolve) => {
            resolveFn = resolve;
          });
          afterNextNavigation(TestBed.inject(Router), resolveFn);
          yield router.navigateByUrl(url);
          yield redirectTrackingPromise;
          this.fixture.detectChanges();
          const outlet = this.fixture.componentInstance.outlet;
          if (outlet && outlet.isActivated && outlet.activatedRoute.component) {
            const activatedComponent = outlet.component;
            if (requiredRoutedComponentType !== void 0 && !(activatedComponent instanceof requiredRoutedComponentType)) {
              throw new Error(`Unexpected routed component type. Expected ${requiredRoutedComponentType.name} but got ${activatedComponent.constructor.name}`);
            }
            return activatedComponent;
          } else {
            if (requiredRoutedComponentType !== void 0) {
              throw new Error(`Unexpected routed component type. Expected ${requiredRoutedComponentType.name} but the navigation did not activate any component.`);
            }
            return null;
          }
        });
      }
    };
  }
});

// angular:jit:template:src\app\cart\cart.html
var cart_default;
var init_cart = __esm({
  "angular:jit:template:src\\app\\cart\\cart.html"() {
    cart_default = `<main class="cart-page container py-4 py-lg-5">\r
  <div class="cart-heading">\r
    <div>\r
      <p class="eyebrow">Your selection</p>\r
      <h1>Shopping cart</h1>\r
      <p class="cart-subtitle">Review your items before checking out.</p>\r
    </div>\r
    <a routerLink="/product-page" class="continue-link">\r
      Continue shopping <i class="bi bi-arrow-up-right"></i>\r
    </a>\r
  </div>\r
\r
  @if (store.loading()) {\r
    <div class="cart-loading" role="status" aria-label="Loading your cart" aria-busy="true">\r
      <section class="cart-loading-items">\r
        @for (row of loadingRows; track row) {\r
          <div class="cart-loading-row" aria-hidden="true">\r
            <span class="skeleton-media"></span>\r
            <div class="cart-loading-copy">\r
              <span class="skeleton-line skeleton-line--title"></span>\r
              <span class="skeleton-line skeleton-line--copy"></span>\r
            </div>\r
            <span class="skeleton-line skeleton-line--price"></span>\r
          </div>\r
        }\r
      </section>\r
      <aside class="cart-loading-summary" aria-hidden="true">\r
        <span class="skeleton-line skeleton-line--title"></span>\r
        <span class="skeleton-line"></span>\r
        <span class="skeleton-line"></span>\r
        <span class="skeleton-line skeleton-line--button"></span>\r
      </aside>\r
    </div>\r
  } @else if (store.lines().length > 0) {\r
    <div class="cart-layout">\r
      <section class="items-panel">\r
        <div class="items-toolbar">\r
          <span class="select-control">{{ store.itemsCount() }} item(s) in your cart</span>\r
          <button type="button" class="clear-link" (click)="clearCart()" [disabled]="busy()">\r
            Clear cart\r
          </button>\r
        </div>\r
\r
        @for (line of store.lines(); track line.id) {\r
          <article class="cart-item" [class.has-issue]="line.issue">\r
            <a [routerLink]="['/product', line.product.slug]" class="item-image-link">\r
              @if (line.product.main_image) {\r
                <img [src]="line.product.main_image" [alt]="line.product.name" class="item-image" />\r
              } @else {\r
                <div class="item-image item-image-empty"><i class="bi bi-image"></i></div>\r
              }\r
            </a>\r
\r
            <div class="item-details">\r
              @if (line.product.brand) {\r
                <span class="item-category">{{ line.product.brand }}</span>\r
              }\r
              <h2>{{ line.product.name }}</h2>\r
              <p>{{ line.unit_price | currency }} each</p>\r
\r
              @switch (line.issue) {\r
                @case ('out_of_stock') {\r
                  <p class="item-issue">Out of stock. Remove it to check out.</p>\r
                }\r
                @case ('unavailable') {\r
                  <p class="item-issue">No longer available. Remove it to check out.</p>\r
                }\r
                @case ('insufficient_stock') {\r
                  <p class="item-issue">\r
                    Only {{ line.available_quantity }} in stock.\r
                    <button\r
                      type="button"\r
                      class="issue-button"\r
                      (click)="changeQuantity(line, line.available_quantity ?? 1)"\r
                      [disabled]="busy()"\r
                    >\r
                      Set to {{ line.available_quantity }}\r
                    </button>\r
                  </p>\r
                }\r
              }\r
            </div>\r
\r
            <div class="quantity-control">\r
              <button\r
                type="button"\r
                (click)="changeQuantity(line, line.quantity - 1)"\r
                [disabled]="busy() || line.quantity <= 1"\r
                aria-label="Decrease quantity"\r
              >\u2212</button>\r
              <span>{{ line.quantity }}</span>\r
              <button\r
                type="button"\r
                (click)="changeQuantity(line, line.quantity + 1)"\r
                [disabled]="busy() || line.quantity >= maxFor(line)"\r
                aria-label="Increase quantity"\r
              >+</button>\r
            </div>\r
\r
            <strong class="item-total">{{ line.line_total | currency }}</strong>\r
\r
            <button\r
              type="button"\r
              class="remove-button"\r
              (click)="removeItem(line)"\r
              [disabled]="busy()"\r
              aria-label="Remove item"\r
            >\r
              <i class="bi bi-trash3"></i>\r
            </button>\r
          </article>\r
        }\r
      </section>\r
\r
      <aside class="summary-panel">\r
        <p class="eyebrow">Order summary</p>\r
        <h2>Ready when you are.</h2>\r
\r
        <div class="summary-row">\r
          <span>Items</span>\r
          <strong>{{ store.itemsCount() }}</strong>\r
        </div>\r
        <div class="summary-total">\r
          <span>Subtotal</span>\r
          <strong>{{ store.subtotal() | currency }}</strong>\r
        </div>\r
        <div class="summary-row muted">\r
          <span>Delivery</span>\r
          <span>Calculated at checkout</span>\r
        </div>\r
\r
        @if (store.hasIssues()) {\r
          <p class="item-issue">Items with a warning are not included in the subtotal.</p>\r
        }\r
        @if (!auth.isLoggedIn()) {\r
          <p class="guest-note">Sign in to save your cart to your account. Prices are confirmed at checkout.</p>\r
        }\r
\r
        <button type="button" class="checkout-button" (click)="checkout()" [disabled]="busy()">\r
          Checkout <i class="bi bi-arrow-right"></i>\r
        </button>\r
        <p class="secure-note"><i class="bi bi-shield-check"></i> Safe and secure payment</p>\r
      </aside>\r
    </div>\r
  } @else {\r
    <section class="empty-cart">\r
      <div class="empty-icon"><i class="bi bi-bag"></i></div>\r
      <h2>Your cart is waiting.</h2>\r
      <p>Discover something beautiful and it will appear here.</p>\r
      <a routerLink="/product-page" class="checkout-button">\r
        Explore products <i class="bi bi-arrow-up-right"></i>\r
      </a>\r
    </section>\r
  }\r
</main>`;
  }
});

// angular:jit:style:src\app\cart\cart.css
var cart_default2;
var init_cart2 = __esm({
  "angular:jit:style:src\\app\\cart\\cart.css"() {
    cart_default2 = "/* src/app/cart/cart.css */\n.cart-page {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.cart-heading {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 2rem;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1,\nh2 {\n  font-family: var(--font-display);\n}\nh1 {\n  font-size: clamp(2.2rem, 5vw, 3.5rem);\n  margin: 0;\n}\n.cart-subtitle {\n  color: var(--muted);\n  margin: 0.45rem 0 0;\n}\n.continue-link,\n.clear-link {\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.continue-link i {\n  color: var(--accent);\n  margin-left: 0.3rem;\n}\n.cart-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 0.8fr);\n}\n.items-panel,\n.summary-panel,\n.empty-cart {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n}\n.items-toolbar {\n  align-items: center;\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  justify-content: space-between;\n  padding: 1.1rem 1.25rem;\n}\n.select-control {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.65rem;\n}\n.select-control input,\n.item-check {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.clear-link {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.cart-item {\n  align-items: center;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 20px 82px minmax(120px, 1fr) auto auto 24px;\n  padding: 1.2rem 1.25rem;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n.cart-item + .cart-item {\n  border-top: 1px solid var(--line);\n}\n.cart-item:hover {\n  background: #fffaf7;\n}\n.item-image {\n  background: #f3f0e9;\n  border-radius: var(--radius-control);\n  display: block;\n  height: 82px;\n  object-fit: contain;\n  padding: 0.5rem;\n  width: 82px;\n}\n.item-image-link {\n  display: block;\n  height: 82px;\n  width: 82px;\n}\n.item-category {\n  color: var(--accent);\n  font-size: 0.63rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.item-details h2 {\n  font-family: var(--font-body);\n  font-size: 0.92rem;\n  font-weight: 700;\n  margin: 0.3rem 0;\n}\n.item-details p {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0;\n}\n.quantity-control {\n  align-items: center;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  display: flex;\n  gap: 0.7rem;\n  padding: 0.25rem 0.4rem;\n}\n.quantity-control button {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  font-size: 1rem;\n  line-height: 1;\n  padding: 0.2rem;\n}\n.quantity-control button:hover {\n  color: var(--accent);\n}\n.quantity-control span {\n  font-size: 0.8rem;\n  font-weight: 700;\n  min-width: 14px;\n  text-align: center;\n}\n.item-total {\n  font-size: 0.88rem;\n  white-space: nowrap;\n}\n.remove-button {\n  background: none;\n  border: 0;\n  color: #a4a9b2;\n  cursor: pointer;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.remove-button:hover {\n  color: var(--accent);\n  transform: scale(1.12);\n}\n.summary-panel {\n  padding: 1.5rem;\n  position: sticky;\n  top: 100px;\n}\n.summary-panel h2 {\n  font-size: 1.65rem;\n  margin: 0.3rem 0 1.5rem;\n}\n.summary-row,\n.summary-total {\n  align-items: center;\n  display: flex;\n  font-size: 0.83rem;\n  justify-content: space-between;\n  padding: 0.65rem 0;\n}\n.summary-row.muted {\n  color: var(--muted);\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1rem;\n  margin-top: 0.6rem;\n  padding: 1rem 0;\n}\n.summary-total strong {\n  color: var(--accent);\n  font-size: 1.35rem;\n}\n.checkout-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 9px;\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.9rem 1rem;\n  text-decoration: none;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n  width: 100%;\n}\n.checkout-button:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  color: white;\n  transform: translateY(-2px);\n}\n.checkout-button i {\n  margin-left: 0.5rem;\n}\n.secure-note {\n  color: var(--muted);\n  font-size: 0.7rem;\n  margin: 0.9rem 0 0;\n  text-align: center;\n}\n.secure-note i {\n  color: #4a9b70;\n  margin-right: 0.3rem;\n}\n.empty-cart {\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-icon {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.5rem;\n  height: 62px;\n  justify-content: center;\n  margin: 0 auto 1.2rem;\n  width: 62px;\n}\n.empty-cart h2 {\n  font-size: 1.7rem;\n}\n.empty-cart p {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin-bottom: 1.5rem;\n}\n.empty-cart .checkout-button {\n  display: inline-flex;\n  width: auto;\n}\n@media (max-width: 991px) {\n  .cart-layout {\n    grid-template-columns: 1fr;\n  }\n  .summary-panel {\n    position: static;\n  }\n}\n@media (max-width: 767px) {\n  .cart-heading {\n    align-items: start;\n    flex-direction: column;\n    gap: 1rem;\n  }\n  .cart-item {\n    grid-template-columns: 20px 64px minmax(0, 1fr) 24px;\n  }\n  .item-image {\n    height: 64px;\n    width: 64px;\n  }\n  .item-image-link {\n    height: 64px;\n    width: 64px;\n  }\n  .quantity-control {\n    grid-column: 3;\n    justify-self: start;\n  }\n  .item-total {\n    grid-column: 3;\n    grid-row: 2;\n  }\n  .remove-button {\n    grid-column: 4;\n    grid-row: 1;\n  }\n}\n.cart-item {\n  grid-template-columns: 82px minmax(120px, 1fr) auto auto 24px;\n}\n@media (max-width: 767px) {\n  .cart-item {\n    grid-template-columns: 64px minmax(0, 1fr) 24px;\n  }\n}\n.item-image-empty {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.item-issue {\n  color: #c0392b;\n  font-size: 0.76rem;\n  font-weight: 700;\n  margin: 0.4rem 0 0;\n}\n.cart-item.has-issue {\n  background: #fff6f4;\n}\n.issue-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 6px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.7rem;\n  font-weight: 700;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n}\n.guest-note {\n  color: var(--muted);\n  font-size: 0.78rem;\n  margin: 0.75rem 0 0;\n}\n.quantity-control button:disabled,\n.remove-button:disabled,\n.clear-link:disabled,\n.checkout-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n/*# sourceMappingURL=cart.css.map */\n";
  }
});

// src/app/cart/cart.ts
var import_sweetalert2, cart;
var init_cart3 = __esm({
  "src/app/cart/cart.ts"() {
    "use strict";
    init_tslib_es6();
    init_cart();
    init_cart2();
    init_core();
    init_common();
    init_router();
    init_esm();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_auth_service();
    init_cart_store_service();
    init_toast();
    cart = class cart2 {
      store = inject(CartStore);
      auth = inject(AuthService);
      router = inject(Router);
      loadingRows = [0, 1, 2];
      // True while a request is running, so buttons cannot be double-clicked
      busy = signal(false);
      ngOnInit() {
        this.store.refresh().subscribe();
      }
      // The most the customer can have of this line (stock or the limit of 20)
      maxFor(line) {
        return Math.min(line.available_quantity ?? CartStore.MAX_PER_ITEM, CartStore.MAX_PER_ITEM);
      }
      changeQuantity(line, quantity) {
        if (quantity < 1) {
          return;
        }
        this.run(this.store.setQuantity(line.id, quantity));
      }
      removeItem(line) {
        import_sweetalert2.default.fire({
          title: "Remove this item?",
          text: line.product.name,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, remove it"
        }).then((result) => {
          if (result.isConfirmed) {
            this.run(this.store.remove(line.id), "Item removed");
          }
        });
      }
      clearCart() {
        import_sweetalert2.default.fire({
          title: "Clear your cart?",
          text: "All items will be removed.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#e76f51",
          confirmButtonText: "Clear cart"
        }).then((result) => {
          if (result.isConfirmed) {
            this.run(this.store.clear(), "Cart emptied");
          }
        });
      }
      checkout() {
        if (this.store.lines().length === 0) {
          return;
        }
        if (this.store.hasIssues()) {
          import_sweetalert2.default.fire({
            icon: "warning",
            title: "Fix your cart first",
            text: "Remove or reduce the items marked with a warning before checking out."
          });
          return;
        }
        if (!this.auth.isLoggedIn()) {
          this.router.navigateByUrl("/login");
          return;
        }
        this.router.navigateByUrl("/checkout");
      }
      // Runs a cart request, blocks the buttons meanwhile and shows errors from the API
      run(request, successMessage) {
        this.busy.set(true);
        request.pipe(finalize(() => this.busy.set(false))).subscribe({
          next: () => {
            if (successMessage) {
              showToast("success", successMessage);
            }
          },
          error: (err) => showToast("error", this.store.errorMessage(err))
        });
      }
    };
    cart = __decorate([
      Component({
        selector: "app-cart",
        standalone: true,
        imports: [CurrencyPipe, RouterLink],
        template: cart_default,
        styles: [cart_default2]
      })
    ], cart);
  }
});

// angular:jit:template:src\app\home\home.html
var home_default;
var init_home = __esm({
  "angular:jit:template:src\\app\\home\\home.html"() {
    home_default = `<main class="home-page container py-4 py-lg-5">\r
  <app-slider></app-slider>\r
\r
  <div class="section-heading">\r
    <div>\r
      <p class="eyebrow">Curated for you</p>\r
      <h1>Find something <em>beautiful.</em></h1>\r
    </div>\r
    <a routerLink="/product-page" class="view-all">View all products <i class="bi bi-arrow-up-right"></i></a>\r
  </div>\r
\r
  @if (loading()) {\r
    <div class="product-grid skeleton-grid" role="status" aria-label="Loading products" aria-busy="true">\r
      @for (card of skeletonCards; track $index) {\r
        <div class="skeleton-card" aria-hidden="true">\r
          <span class="skeleton-media"></span>\r
          <div class="skeleton-content">\r
            <span class="skeleton-line skeleton-line--title"></span>\r
            <span class="skeleton-line skeleton-line--price"></span>\r
            <span class="skeleton-line skeleton-line--copy"></span>\r
            <span class="skeleton-line skeleton-line--button"></span>\r
          </div>\r
        </div>\r
      }\r
    </div>\r
  } @else if (errorMessage()) {\r
    <section class="home-state" role="alert">\r
      <i class="bi bi-cloud-slash" aria-hidden="true"></i>\r
      <h2>We couldn't load the products</h2>\r
      <p>{{ errorMessage() }}</p>\r
      <button type="button" class="state-button" (click)="loadProducts()" [disabled]="loading()">\r
        Try again\r
      </button>\r
    </section>\r
  } @else {\r
    @if (products().length) {\r
      <div class="product-grid">\r
        @for (item of products(); track item.id) {\r
          <app-product-card [product]="item"></app-product-card>\r
        }\r
      </div>\r
    } @else {\r
      <section class="home-state">\r
        <i class="bi bi-bag" aria-hidden="true"></i>\r
        <h2>New finds are on the way</h2>\r
        <p>There are no products to show right now. Browse the full collection soon.</p>\r
        <a routerLink="/product-page" class="state-button">Browse products</a>\r
      </section>\r
    }\r
  }\r
  </main>\r
`;
  }
});

// angular:jit:style:src\app\home\home.css
var home_default2;
var init_home2 = __esm({
  "angular:jit:style:src\\app\\home\\home.css"() {
    home_default2 = "/* src/app/home/home.css */\n.home-page {\n  max-width: 1240px;\n  animation: soft-fade 0.7s ease-out both;\n}\n.section-heading {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin: 3.5rem 0 1.5rem;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1 {\n  font-family: var(--font-display);\n  font-size: clamp(2rem, 4vw, 3rem);\n  margin: 0;\n}\nh1 em {\n  color: var(--accent);\n  font-style: normal;\n}\n.view-all {\n  color: var(--ink);\n  font-size: 0.88rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.view-all i {\n  color: var(--accent);\n  margin-left: 0.35rem;\n  transition: transform 0.2s ease;\n}\n.view-all:hover {\n  color: var(--accent);\n}\n.view-all:hover i {\n  transform: translate(3px, -3px);\n}\n.product-grid {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n.product-grid app-product-card {\n  animation: soft-rise 0.55s ease-out both;\n}\n.product-grid app-product-card:nth-child(2) {\n  animation-delay: 0.08s;\n}\n.product-grid app-product-card:nth-child(3) {\n  animation-delay: 0.16s;\n}\n.product-grid app-product-card:nth-child(4) {\n  animation-delay: 0.24s;\n}\n.home-state {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2.5rem 1.5rem;\n  text-align: center;\n}\n.home-state > i {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.4rem;\n  height: 3.5rem;\n  justify-content: center;\n  margin-bottom: 1rem;\n  width: 3.5rem;\n}\n.home-state h2 {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.home-state p {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0 0 1.25rem;\n}\n.state-button {\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.7rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, border-color 0.2s ease;\n}\n.state-button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.state-button:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n@media (max-width: 991px) {\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 575px) {\n  .section-heading {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.8rem;\n  }\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 380px) {\n  .product-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.css.map */\n";
  }
});

// angular:jit:template:src\app\slider\slider.html
var slider_default;
var init_slider = __esm({
  "angular:jit:template:src\\app\\slider\\slider.html"() {
    slider_default = '<div id="shopHero" class="carousel slide shop-hero">\r\n  <div class="carousel-indicators">\r\n    <button\r\n      type="button"\r\n      data-bs-target="#shopHero"\r\n      data-bs-slide-to="0"\r\n      class="active"\r\n      aria-current="true"\r\n      aria-label="Show first promotion"\r\n    ></button>\r\n    <button\r\n      type="button"\r\n      data-bs-target="#shopHero"\r\n      data-bs-slide-to="1"\r\n      aria-label="Show second promotion"\r\n    ></button>\r\n  </div>\r\n  <div class="carousel-inner">\r\n    <div class="carousel-item active">\r\n      <img src="/pic1.avif" class="d-block w-100" alt="Summer sale promotion" />\r\n      <div class="carousel-caption">\r\n        <p class="hero-kicker">The seasonal edit</p>\r\n        <p>Thoughtful finds for everyday living, curated just for you.</p>\r\n        <a routerLink="/product-page" class="hero-cta">\r\n          Shop the sale <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n    <div class="carousel-item">\r\n      <img src="/pic2.jpg" class="d-block w-100" alt="Featured products from the new collection" />\r\n      <div class="carousel-caption">\r\n        <p class="hero-kicker">Thoughtful by design</p>\r\n        <h5>Made to be <em>loved.</em></h5>\r\n        <p>Discover pieces that bring a little more joy to your routine.</p>\r\n        <a routerLink="/product-page" class="hero-cta">\r\n          Explore products <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n  </div>\r\n  <button\r\n    class="carousel-control-prev"\r\n    type="button"\r\n    data-bs-target="#shopHero"\r\n    data-bs-slide="prev"\r\n    aria-label="Previous promotion"\r\n  >\r\n    <span class="carousel-control-prev-icon" aria-hidden="true"></span>\r\n    <span class="visually-hidden">Previous</span>\r\n  </button>\r\n  <button\r\n    class="carousel-control-next"\r\n    type="button"\r\n    data-bs-target="#shopHero"\r\n    data-bs-slide="next"\r\n    aria-label="Next promotion"\r\n  >\r\n    <span class="carousel-control-next-icon" aria-hidden="true"></span>\r\n    <span class="visually-hidden">Next</span>\r\n  </button>\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\slider\slider.css
var slider_default2;
var init_slider2 = __esm({
  "angular:jit:style:src\\app\\slider\\slider.css"() {
    slider_default2 = "/* src/app/slider/slider.css */\n.shop-hero {\n  border-radius: var(--radius-panel);\n  overflow: hidden;\n  animation: soft-rise 0.75s 0.08s ease-out both;\n}\n.shop-hero .carousel-item {\n  height: clamp(360px, 42vw, 520px);\n}\n.shop-hero img {\n  height: 100%;\n  object-fit: cover;\n  filter: brightness(0.7);\n  transition: transform 1.2s ease;\n}\n.shop-hero .carousel-item.active img {\n  transform: scale(1.03);\n}\n.shop-hero .carousel-caption {\n  bottom: 16%;\n  left: clamp(1.5rem, 9%, 6rem);\n  max-width: min(520px, calc(100% - 3rem));\n  right: auto;\n  text-align: left;\n  text-shadow: 0 2px 18px rgb(0 0 0 / 0.35);\n}\n.shop-hero h5 {\n  font-family: var(--font-display);\n  font-size: clamp(2.4rem, 5vw, 4.5rem);\n  line-height: 1.02;\n  margin-bottom: 0.75rem;\n}\n.shop-hero h5 em {\n  color: #ffc6b8;\n  font-style: normal;\n}\n.shop-hero p:not(.hero-kicker) {\n  font-size: 1rem;\n  max-width: 360px;\n  margin-bottom: 1.25rem;\n}\n.hero-kicker {\n  color: #ffc6b8;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n}\n.hero-cta {\n  align-items: center;\n  background: white;\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  gap: 0.5rem;\n  padding: 0.8rem 1rem;\n  text-decoration: none;\n  text-shadow: none;\n  transition:\n    background 0.2s ease,\n    color 0.2s ease,\n    transform 0.2s ease;\n}\n.hero-cta:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-2px);\n}\n@media (max-width: 767px) {\n  .shop-hero .carousel-item {\n    height: 380px;\n  }\n  .shop-hero img {\n    object-position: center;\n  }\n  .shop-hero .carousel-caption {\n    bottom: 14%;\n    left: 1.5rem;\n    max-width: calc(100% - 3rem);\n  }\n  .shop-hero h5 {\n    font-size: clamp(2rem, 8vw, 3rem);\n  }\n  .shop-hero p:not(.hero-kicker) {\n    font-size: 0.9rem;\n    max-width: 300px;\n  }\n}\n/*# sourceMappingURL=slider.css.map */\n";
  }
});

// src/app/slider/slider.ts
var Slider;
var init_slider3 = __esm({
  "src/app/slider/slider.ts"() {
    "use strict";
    init_tslib_es6();
    init_slider();
    init_slider2();
    init_core();
    init_router();
    Slider = class Slider2 {
    };
    Slider = __decorate([
      Component({
        selector: "app-slider",
        imports: [RouterLink],
        template: slider_default,
        styles: [slider_default2]
      })
    ], Slider);
  }
});

// angular:jit:template:src\app\product-card\product-card.html
var product_card_default;
var init_product_card = __esm({
  "angular:jit:template:src\\app\\product-card\\product-card.html"() {
    product_card_default = `<div class="product-card">\r
  <div class="card h-100">\r
\r
    @if (product().category) {\r
      <div class="category-badge">\r
        {{ product().category?.name }}\r
      </div>\r
    }\r
\r
    <a\r
      [routerLink]="['/product', product().slug]"\r
      class="product-image-link"\r
    >\r
      @if (product().main_image) {\r
        <img\r
          [src]="product().main_image"\r
          class="card-img-top pro-img"\r
          [alt]="product().name"\r
        />\r
      } @else {\r
        <div class="no-image">\r
          <span>No image available</span>\r
        </div>\r
      }\r
    </a>\r
\r
    <div class="card-body">\r
\r
      <h5 class="card-title product-title">\r
        {{ product().name }}\r
      </h5>\r
\r
      <div class="price-row">\r
        <span class="price">\r
          {{ product().current_price | currency }}\r
        </span>\r
\r
        @if (product().on_sale) {\r
          <span class="old-price">\r
            {{ product().price | currency }}\r
          </span>\r
        }\r
      </div>\r
\r
      <div class="price-khr">\r
        {{ product().current_price | toKHR }}\r
      </div>\r
\r
      <p class="product-description">\r
        {{ product().description }}\r
      </p>\r
\r
      @if (product().stock_status === 'out_of_stock') {\r
        <button class="add-button" disabled>\r
          Out of stock\r
        </button>\r
      } @else {\r
        <button class="add-button" (click)="addToCart()">\r
          <span>Add to cart</span>\r
          <i class="bi bi-arrow-right"></i>\r
        </button>\r
      }\r
\r
    </div>\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\product-card\product-card.css
var product_card_default2;
var init_product_card2 = __esm({
  "angular:jit:style:src\\app\\product-card\\product-card.css"() {
    product_card_default2 = "/* src/app/product-card/product-card.css */\n.product-card {\n  height: 100%;\n}\n.product-card .card {\n  height: 100%;\n  border: 1px solid #e5e5e5;\n  border-radius: var(--radius-card);\n  overflow: hidden;\n  background: #ffffff;\n  position: relative;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.product-card .card:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);\n}\n.product-image-link {\n  aspect-ratio: 4 / 3;\n  display: block;\n  background: #f7f7f5;\n  overflow: hidden;\n  text-decoration: none;\n}\n.pro-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(12px, 4%, 22px);\n  transition: transform 0.3s ease;\n}\n.product-card .card:hover .pro-img {\n  transform: scale(1.04);\n}\n.no-image {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #f4f1eb;\n  color: #8b8b8b;\n  font-size: 0.9rem;\n}\n.category-badge {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 2;\n  background: #222222;\n  color: #ffffff;\n  padding: 5px 10px;\n  font-size: 0.75rem;\n  border-radius: 20px;\n}\n.product-card .card-body {\n  display: flex;\n  flex-direction: column;\n  padding: 18px;\n  flex: 1;\n}\n.product-title {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #222;\n  margin-bottom: 12px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.price-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.price {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: #222;\n}\n.old-price {\n  color: #999;\n  font-size: 0.9rem;\n  text-decoration: line-through;\n}\n.price-khr {\n  font-size: 0.9rem;\n  color: #777;\n  margin-bottom: 12px;\n}\n.product-description {\n  font-size: 0.9rem;\n  color: #666;\n  line-height: 1.5;\n  margin-bottom: 18px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.add-button {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #222;\n  color: #fff;\n  font-size: 0.9rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  margin-top: auto;\n}\n.add-button:hover:not(:disabled) {\n  background: #444;\n  transform: translateX(2px);\n}\n.add-button:disabled {\n  background: #d1d5db;\n  color: #6b7280;\n  cursor: not-allowed;\n  box-shadow: none;\n  transform: none;\n}\n@media (max-width: 576px) {\n  .product-card .card-body {\n    padding: 14px;\n  }\n  .product-title {\n    font-size: 1rem;\n  }\n  .price {\n    font-size: 1rem;\n  }\n}\n/*# sourceMappingURL=product-card.css.map */\n";
  }
});

// src/app/custom-pipe/to-khr-pipe.ts
var toKHRPipe;
var init_to_khr_pipe = __esm({
  "src/app/custom-pipe/to-khr-pipe.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    toKHRPipe = class toKHRPipe2 {
      transform(amount) {
        if (!amount)
          return "\u17DB0";
        let res = amount * 4100;
        let roundedKHR = Math.round(res / 100) * 100;
        let formatted = roundedKHR.toLocaleString() + " \u17DB";
        return formatted;
      }
    };
    toKHRPipe = __decorate([
      Pipe({
        name: "toKHR"
      })
    ], toKHRPipe);
  }
});

// src/app/product-card/product-card.ts
var ProductCard;
var init_product_card3 = __esm({
  "src/app/product-card/product-card.ts"() {
    "use strict";
    init_tslib_es6();
    init_product_card();
    init_product_card2();
    init_core();
    init_common();
    init_router();
    init_to_khr_pipe();
    init_cart_store_service();
    init_toast();
    init_core();
    ProductCard = class ProductCard2 {
      product = input.required();
      cart = inject(CartStore);
      addToCart() {
        this.cart.add(this.product()).subscribe({
          next: () => showToast("success", "Added to cart"),
          error: (err) => showToast("error", this.cart.errorMessage(err))
        });
      }
      static propDecorators = {
        product: [{ type: Input, args: [{ isSignal: true, alias: "product", required: true, transform: void 0 }] }]
      };
    };
    ProductCard = __decorate([
      Component({
        selector: "app-product-card",
        standalone: true,
        imports: [CurrencyPipe, toKHRPipe, RouterLink],
        template: product_card_default,
        styles: [product_card_default2]
      })
    ], ProductCard);
  }
});

// src/app/home/home.ts
var Home;
var init_home3 = __esm({
  "src/app/home/home.ts"() {
    "use strict";
    init_tslib_es6();
    init_home();
    init_home2();
    init_core();
    init_router();
    init_slider3();
    init_product_card3();
    init_catalog_service();
    Home = class Home2 {
      catalog = inject(CatalogService);
      skeletonCards = Array.from({ length: 4 });
      // Signals: the template re-renders automatically when they change
      products = signal([]);
      loading = signal(true);
      errorMessage = signal("");
      ngOnInit() {
        this.loadProducts();
      }
      loadProducts() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.catalog.getProducts({ per_page: 8, sort: "newest" }).subscribe({
          next: (response) => {
            this.products.set(response.data);
            this.loading.set(false);
          },
          error: (err) => {
            console.error("Error loading products:", err);
            this.errorMessage.set("Check your connection and try again.");
            this.loading.set(false);
          }
        });
      }
    };
    Home = __decorate([
      Component({
        selector: "app-home",
        imports: [Slider, ProductCard, RouterModule],
        template: home_default,
        styles: [home_default2]
      })
    ], Home);
  }
});

// angular:jit:template:src\app\contact\contact.html
var contact_default;
var init_contact = __esm({
  "angular:jit:template:src\\app\\contact\\contact.html"() {
    contact_default = '<main class="contact-page container py-4 py-lg-5">\r\n  <header class="contact-hero">\r\n    <p class="eyebrow">We would love to hear from you</p>\r\n    <h1>Let\u2019s start a <em>conversation.</em></h1>\r\n    <p class="hero-copy">\r\n      Have a question about an order, a product, or just want to say hello?\r\n      Our team is here to help.\r\n    </p>\r\n  </header>\r\n\r\n  <div class="contact-layout">\r\n    <section class="info-card">\r\n      <div class="info-card-top">\r\n        <p class="eyebrow">Get in touch</p>\r\n        <h2>We\u2019re here for you.</h2>\r\n        <p>Drop us a line and we\u2019ll get back to you within one business day.</p>\r\n      </div>\r\n\r\n      <div class="contact-list">\r\n        <a href="https://maps.google.com/?q=Phnom+Penh" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-geo-alt"></i></span>\r\n          <span><small>Visit us</small><strong>Khan Kombul, Phnom Penh</strong></span>\r\n        </a>\r\n        <a href="tel:+85512345678" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-telephone"></i></span>\r\n          <span><small>Call us</small><strong>+855 612 420 10</strong></span>\r\n        </a>\r\n        <a href="mailto:trylyhak061@gmail.com" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-envelope"></i></span>\r\n          <span><small>Email us</small><strong>trylyhak061@gmail.com</strong></span>\r\n        </a>\r\n      </div>\r\n\r\n      <div class="social-links">\r\n        <span>Follow along</span>\r\n        <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>\r\n        <a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>\r\n        <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>\r\n      </div>\r\n    </section>\r\n\r\n    <section class="form-card">\r\n      <div class="form-heading">\r\n        <p class="eyebrow">Send a message</p>\r\n        <h2>Tell us what\u2019s on your mind.</h2>\r\n      </div>\r\n      <form (submit)="$event.preventDefault()">\r\n        <div class="form-row">\r\n          <div class="field">\r\n            <label for="name">Your name</label>\r\n            <input type="text" id="name" placeholder="Jane Smith" required />\r\n          </div>\r\n          <div class="field">\r\n            <label for="email">Email address</label>\r\n            <input type="email" id="email" placeholder="jane@example.com" required />\r\n          </div>\r\n        </div>\r\n        <div class="field">\r\n          <label for="message">Message</label>\r\n          <textarea id="message" rows="5" placeholder="How can we help?" required></textarea>\r\n        </div>\r\n        <button type="submit" class="send-button">\r\n          Send message <i class="bi bi-arrow-up-right"></i>\r\n        </button>\r\n      </form>\r\n    </section>\r\n  </div>\r\n\r\n  <section class="map-container">\r\n    <div class="map-heading">\r\n      <p class="eyebrow">Find us</p>\r\n      <h2>Come say hello.</h2>\r\n    </div>\r\n    <iframe\r\n      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.476123022045!2d104.92310327481727!3d11.570327288640342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514d5d3e2c13%3A0xd35b548b8a9f5d7a!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1675862345678!5m2!1sen!2skh"\r\n      width="100%"\r\n      height="350"\r\n      style="border: 0"\r\n      title="Map showing our Phnom Penh location"\r\n      allowfullscreen=""\r\n      loading="lazy"\r\n    >\r\n    </iframe>\r\n  </section>\r\n</main>\r\n';
  }
});

// angular:jit:style:src\app\contact\contact.css
var contact_default2;
var init_contact2 = __esm({
  "angular:jit:style:src\\app\\contact\\contact.css"() {
    contact_default2 = "/* src/app/contact/contact.css */\n.contact-page {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.contact-hero {\n  margin: 1rem auto 3rem;\n  max-width: 680px;\n  text-align: center;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.55rem;\n  text-transform: uppercase;\n}\nh1,\nh2 {\n  font-family: var(--font-display);\n}\nh1 {\n  font-size: clamp(2.4rem, 5vw, 4rem);\n  line-height: 1.05;\n  margin: 0;\n}\nh1 em {\n  color: var(--accent);\n  font-style: normal;\n}\n.hero-copy {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.7;\n  margin: 1rem auto 0;\n  max-width: 510px;\n}\n.contact-layout {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: 0.85fr 1.15fr;\n}\n.info-card,\n.form-card,\n.map-container {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 10px 28px rgb(23 32 51 / 0.05);\n}\n.info-card {\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.info-card .eyebrow {\n  color: #ffc6b8;\n}\n.info-card h2,\n.form-card h2,\n.map-heading h2 {\n  font-size: clamp(1.6rem, 3vw, 2.2rem);\n  margin: 0;\n}\n.info-card-top > p:last-child {\n  color: #aab2c0;\n  font-size: 0.82rem;\n  line-height: 1.6;\n  margin: 0.8rem 0 1.8rem;\n}\n.contact-list {\n  display: grid;\n  gap: 0.9rem;\n}\n.contact-item {\n  align-items: center;\n  color: white;\n  display: flex;\n  gap: 0.8rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.contact-item:hover {\n  color: #ffc6b8;\n  transform: translateX(4px);\n}\n.contact-icon {\n  align-items: center;\n  background: #2a354a;\n  border-radius: 10px;\n  color: #ffc6b8;\n  display: flex;\n  height: 38px;\n  justify-content: center;\n  width: 38px;\n}\n.contact-item span:last-child {\n  display: grid;\n  gap: 0.15rem;\n}\n.contact-item small {\n  color: #aab2c0;\n  font-size: 0.68rem;\n}\n.contact-item strong {\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.social-links {\n  align-items: center;\n  border-top: 1px solid #344057;\n  display: flex;\n  gap: 0.8rem;\n  margin-top: auto;\n  padding-top: 1.5rem;\n}\n.social-links span {\n  color: #aab2c0;\n  font-size: 0.7rem;\n  margin-right: auto;\n}\n.social-links a {\n  color: #aab2c0;\n  font-size: 1rem;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.social-links a:hover {\n  color: #ffc6b8;\n  transform: translateY(-2px);\n}\n.form-card {\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.form-heading {\n  margin-bottom: 1.8rem;\n}\n.form-row {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 1fr 1fr;\n}\n.field {\n  display: grid;\n  gap: 0.45rem;\n  margin-bottom: 1.1rem;\n}\n.field label {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.field input,\n.field textarea {\n  background: #faf9f6;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  outline: 0;\n  padding: 0.8rem 0.9rem;\n  resize: vertical;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.field input:focus,\n.field textarea:focus {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.field input::placeholder,\n.field textarea::placeholder {\n  color: #a0a5ae;\n}\n.send-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.85rem 1.1rem;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.send-button:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  transform: translateY(-2px);\n}\n.send-button i {\n  margin-left: 0.4rem;\n}\n.map-container {\n  margin-top: 1.25rem;\n  overflow: hidden;\n  padding: 1.5rem;\n}\n.map-heading {\n  margin-bottom: 1.2rem;\n}\n.map-container iframe {\n  border-radius: 12px;\n  display: block;\n  filter: saturate(0.75);\n}\n@media (max-width: 767px) {\n  .contact-layout,\n  .form-row {\n    grid-template-columns: 1fr;\n  }\n  .info-card {\n    min-height: 430px;\n  }\n  .map-container {\n    padding: 1rem;\n  }\n}\n/*# sourceMappingURL=contact.css.map */\n";
  }
});

// src/app/contact/contact.ts
var Contact;
var init_contact3 = __esm({
  "src/app/contact/contact.ts"() {
    "use strict";
    init_tslib_es6();
    init_contact();
    init_contact2();
    init_core();
    Contact = class Contact2 {
    };
    Contact = __decorate([
      Component({
        selector: "app-contact",
        imports: [],
        template: contact_default,
        styles: [contact_default2]
      })
    ], Contact);
  }
});

// angular:jit:template:src\app\product-page\product-page.html
var product_page_default;
var init_product_page = __esm({
  "angular:jit:template:src\\app\\product-page\\product-page.html"() {
    product_page_default = `<main class="products-page container py-4 py-lg-5">\r
\r
  <!-- Page heading -->\r
  <div class="products-heading">\r
    <div class="heading-content">\r
      <p class="eyebrow">SCOTT. STORE / COLLECTION</p>\r
\r
      <h1>{{ searchTerm() ? 'Search results' : 'Discover products' }}</h1>\r
\r
      @if (searchTerm()) {\r
        <p class="results-copy">\r
          Results for <strong>"{{ searchTerm() }}"</strong>\r
        </p>\r
      } @else {\r
        <p class="results-copy">\r
          Discover products selected for your everyday lifestyle.\r
        </p>\r
      }\r
    </div>\r
\r
    <div class="result-count">\r
      <span>{{ total() }}</span> products\r
    </div>\r
  </div>\r
\r
  <!-- Filters -->\r
  <section class="filter-panel">\r
\r
    <div class="filter-panel-heading">\r
      <div class="filter-title">\r
        <i class="bi bi-sliders"></i>\r
        <span>Filters & sorting</span>\r
      </div>\r
    </div>\r
\r
    <div class="filters-bar">\r
\r
      <!-- Category -->\r
      <label class="filter-control category-control">\r
        <span class="filter-label">Category</span>\r
\r
        <select (change)="onCategoryChange($event)">\r
          <option value="" [selected]="selectedCategory() === ''">\r
            All categories\r
          </option>\r
\r
          @for (category of categories(); track category.id) {\r
            <option\r
              [value]="category.slug"\r
              [selected]="selectedCategory() === category.slug"\r
            >\r
              {{ category.name }}\r
            </option>\r
\r
            @for (child of category.children ?? []; track child.id) {\r
              <option\r
                [value]="child.slug"\r
                [selected]="selectedCategory() === child.slug"\r
              >\r
                \u2014 {{ child.name }}\r
              </option>\r
            }\r
          }\r
        </select>\r
      </label>\r
\r
      <!-- Price range -->\r
      <div class="price-filter">\r
        <label class="filter-control">\r
          <span class="filter-label">Min price</span>\r
\r
          <div class="price-input-wrapper">\r
            <span>$</span>\r
            <input\r
              #minBox\r
              type="number"\r
              min="0"\r
              placeholder="0"\r
              [value]="minPrice()"\r
              (keyup.enter)="applyPrice(minBox.value, maxBox.value)"\r
            />\r
          </div>\r
        </label>\r
\r
        <label class="filter-control">\r
          <span class="filter-label">Max price</span>\r
\r
          <div class="price-input-wrapper">\r
            <span>$</span>\r
            <input\r
              #maxBox\r
              type="number"\r
              min="0"\r
              placeholder="Any"\r
              [value]="maxPrice()"\r
              (keyup.enter)="applyPrice(minBox.value, maxBox.value)"\r
            />\r
          </div>\r
        </label>\r
\r
        <button\r
          type="button"\r
          class="apply-price"\r
          (click)="applyPrice(minBox.value, maxBox.value)"\r
        >\r
          Apply\r
        </button>\r
      </div>\r
\r
      <!-- Sort -->\r
      <label class="filter-control sort-control">\r
        <span class="filter-label">Sort by</span>\r
\r
        <select (change)="onSortChange($event)">\r
          <option\r
            value="newest"\r
            [selected]="selectedSort() === 'newest'"\r
          >\r
            Newest\r
          </option>\r
\r
          <option\r
            value="price_asc"\r
            [selected]="selectedSort() === 'price_asc'"\r
          >\r
            Price: Low to high\r
          </option>\r
\r
          <option\r
            value="price_desc"\r
            [selected]="selectedSort() === 'price_desc'"\r
          >\r
            Price: High to low\r
          </option>\r
        </select>\r
      </label>\r
\r
      <!-- Clear -->\r
      @if (\r
        selectedCategory() ||\r
        selectedSort() !== 'newest' ||\r
        minPrice() ||\r
        maxPrice()\r
      ) {\r
        <button\r
          type="button"\r
          class="clear-filters"\r
          (click)="clearFilters()"\r
        >\r
          <i class="bi bi-arrow-counterclockwise"></i>\r
          Reset\r
        </button>\r
      }\r
\r
    </div>\r
  </section>\r
\r
  <!-- Price error -->\r
  @if (priceError()) {\r
    <div class="filter-error">\r
      <i class="bi bi-exclamation-circle"></i>\r
      {{ priceError() }}\r
    </div>\r
  }\r
\r
  <!-- Products -->\r
  <section class="products-content">\r
\r
    @if (loading()) {\r
      <div class="product-grid skeleton-grid" role="status" aria-label="Loading products" aria-busy="true">\r
        @for (card of skeletonCards; track $index) {\r
          <div class="skeleton-card" aria-hidden="true">\r
            <span class="skeleton-media"></span>\r
            <div class="skeleton-content">\r
              <span class="skeleton-line skeleton-line--title"></span>\r
              <span class="skeleton-line skeleton-line--price"></span>\r
              <span class="skeleton-line skeleton-line--copy"></span>\r
              <span class="skeleton-line skeleton-line--button"></span>\r
            </div>\r
          </div>\r
        }\r
      </div>\r
    }\r
    @else if (errorMessage()) {\r
      <div class="products-message error-message">\r
        <i class="bi bi-exclamation-circle"></i>\r
        <h3>Something went wrong</h3>\r
        <p>{{ errorMessage() }}</p>\r
      </div>\r
    }\r
\r
    @else if (products().length) {\r
\r
      <!-- Results toolbar -->\r
      <div class="products-toolbar">\r
        <span>\r
          Showing <strong>{{ products().length }}</strong> products\r
        </span>\r
      </div>\r
\r
      <div class="product-grid">\r
        @for (item of products(); track item.id) {\r
          <app-product-card [product]="item"></app-product-card>\r
        }\r
      </div>\r
\r
      <!-- Pagination -->\r
      @if (lastPage() > 1) {\r
        <nav class="pagination-bar" aria-label="Product pagination">\r
\r
          <button\r
            (click)="goToPage(currentPage() - 1)"\r
            [disabled]="currentPage() === 1"\r
          >\r
            <i class="bi bi-chevron-left"></i>\r
            <span>Previous</span>\r
          </button>\r
\r
          <div class="page-indicator">\r
            <span class="current-page">{{ currentPage() }}</span>\r
            <span class="page-divider">/</span>\r
            <span>{{ lastPage() }}</span>\r
          </div>\r
\r
          <button\r
            (click)="goToPage(currentPage() + 1)"\r
            [disabled]="currentPage() === lastPage()"\r
          >\r
            <span>Next</span>\r
            <i class="bi bi-chevron-right"></i>\r
          </button>\r
\r
        </nav>\r
      }\r
    }\r
\r
    @else {\r
      <!-- Empty state -->\r
      <section class="no-results">\r
        <div class="empty-search-icon">\r
          <i class="bi bi-search"></i>\r
        </div>\r
\r
        <h2>No products found</h2>\r
\r
        <p>\r
          We couldn't find anything matching your search or filters.\r
          Try changing your search or filter criteria.\r
        </p>\r
\r
        <button\r
          type="button"\r
          class="clear-results"\r
          (click)="clearFilters()"\r
        >\r
          <i class="bi bi-arrow-counterclockwise"></i>\r
          Clear filters\r
        </button>\r
      </section>\r
    }\r
\r
  </section>\r
</main>`;
  }
});

// angular:jit:style:src\app\product-page\product-page.css
var product_page_default2;
var init_product_page2 = __esm({
  "angular:jit:style:src\\app\\product-page\\product-page.css"() {
    product_page_default2 = "/* src/app/product-page/product-page.css */\n.products-page {\n  padding-bottom: 50px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.products-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 28px;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.heading-content {\n  min-width: 0;\n}\n.eyebrow {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  margin-bottom: 8px;\n}\n.products-heading h1 {\n  color: var(--ink);\n  font-size: clamp(1.65rem, 3vw, 2.2rem);\n  font-weight: 700;\n  letter-spacing: -0.04em;\n  margin: 0;\n}\n.results-copy {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin: 8px 0 0;\n}\n.results-copy strong {\n  color: var(--ink);\n  font-weight: 600;\n}\n.result-count {\n  flex-shrink: 0;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  padding: 8px 14px;\n}\n.result-count span {\n  color: var(--ink);\n  font-weight: 700;\n}\n.filter-panel {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  padding: 16px 18px;\n  margin-bottom: 24px;\n}\n.filter-panel-heading {\n  margin-bottom: 14px;\n}\n.filter-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 650;\n}\n.filter-title i {\n  color: var(--muted);\n  font-size: 0.9rem;\n}\n.filters-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 14px;\n}\n.filter-control {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.filter-label {\n  color: var(--muted);\n  font-size: 0.66rem;\n  font-weight: 650;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n.filters-bar select {\n  height: 40px;\n  min-width: 165px;\n  padding: 0 32px 0 12px;\n  background-color: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.8rem;\n  cursor: pointer;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-bar select:focus {\n  border-color: var(--accent);\n}\n.category-control select {\n  min-width: 190px;\n}\n.sort-control select {\n  min-width: 175px;\n}\n.price-filter {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n}\n.price-filter .filter-control {\n  gap: 6px;\n}\n.price-input-wrapper {\n  height: 40px;\n  width: 115px;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 0 10px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  transition: border-color 0.2s ease;\n}\n.price-input-wrapper:focus-within {\n  border-color: var(--accent);\n}\n.price-input-wrapper > span {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.price-input-wrapper input {\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  background: transparent;\n  border: 0;\n  outline: none;\n  color: var(--ink);\n  font-size: 0.8rem;\n}\n.price-input-wrapper input::-webkit-inner-spin-button,\n.price-input-wrapper input::-webkit-outer-spin-button {\n  appearance: none;\n  margin: 0;\n}\n.price-input-wrapper input[type=number] {\n  appearance: textfield;\n}\n.apply-price {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.apply-price:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.clear-filters {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 12px;\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.clear-filters:hover {\n  color: var(--ink);\n  border-color: var(--ink);\n}\n.filter-error {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #c0392b;\n  font-size: 0.8rem;\n  padding: 10px 12px;\n  margin: -8px 0 20px;\n  background: rgba(192, 57, 43, 0.06);\n  border: 1px solid rgba(192, 57, 43, 0.15);\n  border-radius: 8px;\n}\n.products-toolbar {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin-bottom: 14px;\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.products-toolbar strong {\n  color: var(--ink);\n}\n.product-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.pagination-bar {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 18px;\n  margin-top: 38px;\n}\n.pagination-bar button {\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 0 15px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.pagination-bar button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.pagination-bar button:disabled {\n  background: var(--surface);\n  border-color: var(--line);\n  color: var(--muted);\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.page-indicator {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.current-page {\n  color: var(--ink);\n  font-weight: 700;\n}\n.page-divider {\n  opacity: 0.5;\n}\n.products-loading {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.products-loading .spinner-border {\n  width: 28px;\n  height: 28px;\n  color: var(--ink);\n}\n.products-message {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.error-message > i {\n  font-size: 1.8rem;\n  margin-bottom: 12px;\n  color: #c0392b;\n}\n.error-message h3 {\n  font-size: 1.1rem;\n  color: var(--ink);\n}\n.error-message p {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.no-results {\n  min-height: 320px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 30px 20px;\n}\n.empty-search-icon {\n  width: 64px;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 18px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 50%;\n  color: var(--muted);\n  font-size: 1.35rem;\n}\n.no-results h2 {\n  color: var(--ink);\n  font-size: 1.25rem;\n  font-weight: 650;\n  margin-bottom: 8px;\n}\n.no-results p {\n  max-width: 380px;\n  color: var(--muted);\n  font-size: 0.85rem;\n  line-height: 1.6;\n  margin-bottom: 20px;\n}\n.clear-results {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s ease;\n}\n.clear-results:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n@media (max-width: 1199px) {\n  .product-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n  .filters-bar {\n    gap: 12px;\n  }\n  .category-control select {\n    min-width: 165px;\n  }\n  .sort-control select {\n    min-width: 155px;\n  }\n}\n@media (max-width: 991px) {\n  .product-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 15px;\n  }\n  .filters-bar {\n    align-items: flex-end;\n  }\n  .filter-panel {\n    padding: 15px;\n  }\n  .filters-bar select {\n    min-width: 145px;\n  }\n  .price-input-wrapper {\n    width: 100px;\n  }\n}\n@media (max-width: 767px) {\n  .products-heading {\n    align-items: flex-start;\n    margin-bottom: 20px;\n  }\n  .products-heading h1 {\n    font-size: 1.65rem;\n  }\n  .result-count {\n    font-size: 0.72rem;\n    padding: 7px 10px;\n  }\n  .filter-panel {\n    padding: 14px;\n    margin-bottom: 20px;\n  }\n  .filters-bar {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 12px;\n  }\n  .category-control,\n  .sort-control {\n    width: 100%;\n  }\n  .filters-bar select {\n    width: 100%;\n    min-width: 0;\n  }\n  .price-filter {\n    grid-column: 1 / -1;\n    display: grid;\n    grid-template-columns: 1fr 1fr auto;\n    gap: 8px;\n  }\n  .price-filter .filter-control {\n    width: 100%;\n  }\n  .price-input-wrapper {\n    width: 100%;\n  }\n  .apply-price {\n    align-self: flex-end;\n    padding: 0 12px;\n  }\n  .clear-filters {\n    grid-column: 1 / -1;\n    justify-content: center;\n    width: 100%;\n  }\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .pagination-bar {\n    gap: 10px;\n    margin-top: 28px;\n  }\n  .pagination-bar button {\n    padding: 0 12px;\n  }\n}\n@media (max-width: 380px) {\n  .products-heading {\n    flex-direction: column;\n    gap: 12px;\n  }\n  .filters-bar {\n    grid-template-columns: 1fr;\n  }\n  .price-filter {\n    grid-column: auto;\n    grid-template-columns: 1fr 1fr;\n  }\n  .apply-price {\n    grid-column: 1 / -1;\n    width: 100%;\n  }\n  .clear-filters {\n    grid-column: auto;\n  }\n  .product-grid {\n    gap: 10px;\n  }\n}\n/*# sourceMappingURL=product-page.css.map */\n";
  }
});

// src/app/product-page/product-page.ts
var ProductPage;
var init_product_page3 = __esm({
  "src/app/product-page/product-page.ts"() {
    "use strict";
    init_tslib_es6();
    init_product_page();
    init_product_page2();
    init_core();
    init_router();
    init_product_card3();
    init_catalog_service();
    ProductPage = class ProductPage2 {
      catalog = inject(CatalogService);
      route = inject(ActivatedRoute);
      router = inject(Router);
      skeletonCards = Array.from({ length: 8 });
      // Signals: the template updates automatically when they change
      products = signal([]);
      categories = signal([]);
      searchTerm = signal("");
      selectedCategory = signal("");
      // category slug, '' = all
      selectedSort = signal("newest");
      minPrice = signal("");
      maxPrice = signal("");
      priceError = signal("");
      total = signal(0);
      currentPage = signal(1);
      lastPage = signal(1);
      loading = signal(true);
      errorMessage = signal("");
      ngOnInit() {
        this.catalog.getCategories().subscribe({
          next: (categories) => this.categories.set(categories),
          error: (err) => console.error("Error loading categories:", err)
        });
        this.route.queryParamMap.subscribe((params) => {
          this.searchTerm.set(params.get("search")?.trim() ?? "");
          this.selectedCategory.set(params.get("category") ?? "");
          this.minPrice.set(params.get("min_price") ?? "");
          this.maxPrice.set(params.get("max_price") ?? "");
          const sort = params.get("sort");
          this.selectedSort.set(sort === "price_asc" || sort === "price_desc" ? sort : "newest");
          this.currentPage.set(1);
          this.loadProducts();
        });
      }
      loadProducts() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.catalog.getProducts({
          search: this.searchTerm(),
          category: this.selectedCategory(),
          sort: this.selectedSort(),
          min_price: this.minPrice() ? Number(this.minPrice()) : void 0,
          max_price: this.maxPrice() ? Number(this.maxPrice()) : void 0,
          page: this.currentPage(),
          per_page: 12
        }).subscribe({
          next: (response) => {
            this.products.set(response.data);
            this.total.set(response.meta.total);
            this.lastPage.set(response.meta.last_page);
            this.loading.set(false);
          },
          error: (err) => {
            console.error("Error loading products:", err);
            this.errorMessage.set("Could not load products. Please try again later.");
            this.loading.set(false);
          }
        });
      }
      // Called by the category dropdown
      onCategoryChange(event) {
        const slug = event.target.value;
        this.updateFilters({ category: slug || null });
      }
      // Called by the sort dropdown
      onSortChange(event) {
        const sort = event.target.value;
        this.updateFilters({ sort: sort === "newest" ? null : sort });
      }
      // "Clear filters" keeps the search word but removes category and sort
      clearFilters() {
        this.priceError.set("");
        this.updateFilters({
          category: null,
          sort: null,
          min_price: null,
          max_price: null
        });
      }
      // Called by the Apply button (or the Enter key) in the price boxes
      applyPrice(minValue, maxValue) {
        const min = minValue.trim();
        const max = maxValue.trim();
        const isInvalid = (value) => value !== "" && (isNaN(Number(value)) || Number(value) < 0);
        if (isInvalid(min) || isInvalid(max)) {
          this.priceError.set("Please enter a valid price (0 or more).");
          return;
        }
        if (min !== "" && max !== "" && Number(min) > Number(max)) {
          this.priceError.set("The minimum price cannot be higher than the maximum price.");
          return;
        }
        this.priceError.set("");
        this.updateFilters({ min_price: min || null, max_price: max || null });
      }
      // Changes only the given parts of the address. A null value removes that part.
      updateFilters(changes) {
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: changes,
          queryParamsHandling: "merge"
        });
      }
      // Used by the Previous / Next buttons
      goToPage(page) {
        if (page < 1 || page > this.lastPage()) {
          return;
        }
        this.currentPage.set(page);
        this.loadProducts();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    ProductPage = __decorate([
      Component({
        selector: "app-product-page",
        imports: [ProductCard, RouterLink],
        template: product_page_default,
        styles: [product_page_default2]
      })
    ], ProductPage);
  }
});

// angular:jit:template:src\app\product-detail\product-detail.html
var product_detail_default;
var init_product_detail = __esm({
  "angular:jit:template:src\\app\\product-detail\\product-detail.html"() {
    product_detail_default = `@if (product(); as item) {\r
  <main class="detail-page container py-4 py-lg-5">\r
    <a routerLink="/product-page" class="back-link">\r
      <i class="bi bi-arrow-left"></i> Back to products\r
    </a>\r
\r
    <section class="detail-card">\r
      <div class="product-visual">\r
        @if (item.category) {\r
          <span class="category-badge">{{ item.category.name }}</span>\r
        }\r
        @if (item.on_sale) {\r
          <span class="sale-badge">On sale</span>\r
        }\r
        @if (item.main_image) {\r
          <img [src]="item.main_image" [alt]="item.name" class="product-image" />\r
        } @else {\r
          <div class="no-image">No image yet</div>\r
        }\r
        <div class="image-glow"></div>\r
      </div>\r
\r
      <div class="product-info">\r
        <p class="eyebrow">{{ item.brand || 'Scott. collection' }}</p>\r
        <h1>{{ item.name }}</h1>\r
\r
        <div class="price-block">\r
          <span class="price">{{ item.current_price | currency }}</span>\r
          @if (item.on_sale) {\r
            <span class="old-price">{{ item.price | currency }}</span>\r
          }\r
          <span class="price-khr">{{ item.current_price | toKHR }}</span>\r
        </div>\r
\r
        <p class="description">{{ item.description }}</p>\r
\r
        <div\r
          class="purchase-note"\r
          [class.in-stock]="item.stock_status === 'in_stock'"\r
          [class.low-stock]="item.stock_status === 'low_stock'"\r
          [class.out-stock]="item.stock_status === 'out_of_stock'"\r
        >\r
          <i class="stock-icon bi bi-box-seam"></i>\r
          <span>\r
            @switch (item.stock_status) {\r
              @case ('in_stock') {\r
                <strong>In stock</strong><br />Packed with care from Phnom Penh\r
              }\r
              @case ('low_stock') {\r
                <strong>Only a few left</strong><br />Order soon before it sells out\r
              }\r
              @default {\r
                <strong>Out of stock</strong><br />This item is not available right now\r
              }\r
            }\r
          </span>\r
        </div>\r
\r
        @if (item.stock_status === 'out_of_stock') {\r
          <button class="add-button" disabled>Out of stock</button>\r
        } @else {\r
          <button class="add-button" (click)="addProductToCart()">\r
            Add to cart <i class="bi bi-bag-plus"></i>\r
          </button>\r
        }\r
        <p class="secure-note"><i class="bi bi-shield-check"></i> Secure checkout \xB7 Easy returns</p>\r
      </div>\r
    </section>\r
\r
    @if (related().length) {\r
      <section class="related-section">\r
        <h2>You may also like</h2>\r
        <div class="related-grid">\r
          @for (relatedItem of related(); track relatedItem.id) {\r
            <app-product-card [product]="relatedItem"></app-product-card>\r
          }\r
        </div>\r
      </section>\r
    }\r
  </main>\r
} @else if (notFound()) {\r
  <main class="detail-page container py-5 text-center">\r
    <h2>Product not found</h2>\r
    <p>This product does not exist or is no longer available.</p>\r
    <a routerLink="/product-page" class="back-link">View all products</a>\r
  </main>\r
} @else {\r
  <main class="detail-page container py-5">\r
    <div class="loading-card">\r
      <div class="loading-image"></div>\r
      <div class="loading-lines">\r
        <span></span><span></span><span></span>\r
      </div>\r
    </div>\r
  </main>\r
}`;
  }
});

// angular:jit:style:src\app\product-detail\product-detail.css
var product_detail_default2;
var init_product_detail2 = __esm({
  "angular:jit:style:src\\app\\product-detail\\product-detail.css"() {
    product_detail_default2 = "/* src/app/product-detail/product-detail.css */\n.detail-page {\n  padding-bottom: 60px;\n  color: var(--ink);\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 24px;\n  color: var(--muted);\n  text-decoration: none;\n  font-size: 0.9rem;\n  transition: color 0.2s ease;\n}\n.back-link:hover {\n  color: var(--ink);\n}\n.detail-card {\n  display: grid;\n  grid-template-columns: 1.05fr 0.95fr;\n  gap: 0;\n  margin-inline: auto;\n  max-width: 1080px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-feature);\n  overflow: hidden;\n}\n.product-visual {\n  align-self: start;\n  aspect-ratio: 1 / 1;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  overflow: hidden;\n}\n.product-image {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(20px, 5vw, 48px);\n  display: block;\n  transition: transform 0.4s ease;\n}\n.product-visual:hover .product-image {\n  transform: scale(1.04);\n}\n.no-image {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  color: var(--muted);\n  background: var(--color-surface-subtle);\n}\n.no-image i {\n  font-size: 2.5rem;\n  opacity: 0.5;\n}\n.no-image span {\n  font-size: 0.9rem;\n}\n.category-badge {\n  position: absolute;\n  top: 22px;\n  left: 22px;\n  z-index: 3;\n  padding: 8px 14px;\n  background: rgb(255 255 255 / 0.9);\n  color: var(--ink);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 500;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.sale-badge {\n  position: absolute;\n  top: 22px;\n  right: 22px;\n  z-index: 3;\n  padding: 7px 12px;\n  background: var(--accent);\n  color: white;\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.image-caption {\n  position: absolute;\n  bottom: 22px;\n  left: 22px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.image-caption i {\n  color: var(--accent);\n}\n.product-info {\n  display: flex;\n  flex-direction: column;\n  padding: 36px;\n}\n.product-heading {\n  margin-bottom: 25px;\n}\n.eyebrow {\n  margin-bottom: 12px;\n  color: var(--muted);\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n}\n.product-info h1 {\n  font-family: var(--font-display);\n  font-size: clamp(1.7rem, 2.5vw, 2.5rem);\n  font-weight: 650;\n  line-height: 1.25;\n  margin-bottom: 12px;\n  letter-spacing: -0.8px;\n}\n.product-subtitle {\n  margin: 0;\n  color: var(--muted, #888);\n  font-size: 0.95rem;\n}\n.price-block {\n  margin-bottom: 24px;\n}\n.price-main {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.price {\n  font-size: 1.85rem;\n  font-weight: 700;\n  color: var(--ink);\n}\n.old-price {\n  color: var(--muted);\n  font-size: 1rem;\n  text-decoration: line-through;\n}\n.price-khr {\n  display: block;\n  margin-top: 5px;\n  color: var(--muted);\n  font-size: 0.95rem;\n}\n.info-divider {\n  width: 100%;\n  height: 1px;\n  background: var(--line);\n  margin-bottom: 24px;\n}\n.description-section {\n  margin-bottom: 24px;\n}\n.description-section h6 {\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.description {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.8;\n  margin: 0;\n}\n.purchase-note {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  margin-bottom: 24px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--color-surface-subtle);\n}\n.stock-icon {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: var(--color-surface-subtle);\n  color: var(--ink);\n  font-size: 1.1rem;\n}\n.stock-text {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.stock-text strong {\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.stock-text span {\n  font-size: 0.8rem;\n  color: var(--muted);\n}\n.purchase-note.in-stock .stock-icon {\n  background: #e8f5ec;\n  color: var(--color-success);\n}\n.purchase-note.low-stock .stock-icon {\n  background: #fff3df;\n  color: var(--color-warning);\n}\n.purchase-note.out-stock .stock-icon {\n  background: #f1e8e8;\n  color: var(--color-danger);\n}\n.add-button {\n  width: 100%;\n  min-height: 54px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 14px 20px;\n  background: var(--ink);\n  color: #fff;\n  border: 1px solid var(--ink);\n  border-radius: 10px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.25s ease;\n}\n.add-button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);\n}\n.add-button i {\n  font-size: 1.1rem;\n}\n.add-button:disabled {\n  background: var(--muted);\n  border-color: var(--muted);\n  color: #fff;\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.service-benefits {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 18px;\n  margin-top: 22px;\n}\n.benefit {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.75rem;\n}\n.benefit i {\n  font-size: 0.95rem;\n}\n.related-section {\n  margin-top: 70px;\n}\n.related-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 25px;\n}\n.related-heading .eyebrow {\n  margin-bottom: 8px;\n}\n.related-heading h2 {\n  font-size: 1.8rem;\n  font-weight: 650;\n  letter-spacing: -0.5px;\n  margin: 0;\n}\n.view-all-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  text-decoration: none;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: gap 0.2s ease;\n}\n.view-all-link:hover {\n  gap: 12px;\n}\n.related-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.empty-state {\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.empty-icon {\n  width: 75px;\n  height: 75px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  margin-bottom: 20px;\n}\n.empty-icon i {\n  font-size: 1.8rem;\n  color: var(--muted);\n}\n.empty-state h2 {\n  font-size: 1.6rem;\n  margin-bottom: 10px;\n}\n.empty-state p {\n  color: var(--muted);\n  margin-bottom: 22px;\n}\n.empty-button {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 18px;\n  background: #222;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n  transition: background 0.2s ease;\n}\n.empty-button:hover {\n  background: #444;\n}\n.loading-card {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n  padding: 25px;\n  border: 1px solid var(--line);\n  border-radius: 20px;\n}\n.loading-image,\n.loading-lines span {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e7e7e7 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: skeleton-loading 1.5s infinite;\n  border-radius: 10px;\n}\n.loading-image {\n  min-height: 400px;\n}\n.loading-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 30px 0;\n}\n.loading-lines span {\n  height: 18px;\n  width: 100%;\n}\n.loading-lines span:first-child {\n  height: 35px;\n  width: 70%;\n}\n.loading-lines span:last-child {\n  width: 45%;\n}\n@keyframes skeleton-loading {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (max-width: 991px) {\n  .detail-card {\n    grid-template-columns: 1fr 1fr;\n  }\n  .product-info {\n    padding: 30px;\n  }\n  .related-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n@media (max-width: 767px) {\n  .detail-card {\n    grid-template-columns: 1fr;\n    border-radius: 14px;\n  }\n  .product-image {\n    padding: 25px;\n  }\n  .product-info {\n    padding: 25px 20px;\n  }\n  .product-info h1 {\n    font-size: 1.7rem;\n  }\n  .price {\n    font-size: 1.6rem;\n  }\n  .service-benefits {\n    gap: 12px;\n  }\n  .related-section {\n    margin-top: 45px;\n  }\n  .related-heading h2 {\n    font-size: 1.5rem;\n  }\n  .related-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 14px;\n  }\n  .loading-card {\n    grid-template-columns: 1fr;\n  }\n  .loading-image {\n    min-height: 300px;\n  }\n}\n@media (max-width: 400px) {\n  .related-grid {\n    grid-template-columns: 1fr;\n  }\n  .related-heading {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=product-detail.css.map */\n";
  }
});

// src/app/product-detail/product-detail.ts
var ProductDetail;
var init_product_detail3 = __esm({
  "src/app/product-detail/product-detail.ts"() {
    "use strict";
    init_tslib_es6();
    init_product_detail();
    init_product_detail2();
    init_core();
    init_router();
    init_common();
    init_to_khr_pipe();
    init_cart_store_service();
    init_toast();
    init_catalog_service();
    init_product_card3();
    ProductDetail = class ProductDetail2 {
      route = inject(ActivatedRoute);
      catalog = inject(CatalogService);
      cart = inject(CartStore);
      // Signals: the template updates automatically when they change
      product = signal(null);
      related = signal([]);
      loading = signal(true);
      notFound = signal(false);
      ngOnInit() {
        this.route.paramMap.subscribe((params) => {
          const slug = params.get("slug");
          if (slug) {
            this.loadProduct(slug);
          }
        });
      }
      loadProduct(slug) {
        this.loading.set(true);
        this.notFound.set(false);
        this.catalog.getProduct(slug).subscribe({
          next: (response) => {
            this.product.set(response.data);
            this.related.set(response.related);
            this.loading.set(false);
            window.scrollTo({ top: 0 });
          },
          error: () => {
            this.product.set(null);
            this.notFound.set(true);
            this.loading.set(false);
          }
        });
      }
      addProductToCart() {
        const product = this.product();
        if (!product) {
          return;
        }
        this.cart.add(product).subscribe({
          next: () => showToast("success", "Added to cart"),
          error: (err) => showToast("error", this.cart.errorMessage(err))
        });
      }
    };
    ProductDetail = __decorate([
      Component({
        selector: "app-product-detail",
        standalone: true,
        imports: [CurrencyPipe, toKHRPipe, RouterLink, ProductCard],
        template: product_detail_default,
        styles: [product_detail_default2]
      })
    ], ProductDetail);
  }
});

// angular:jit:template:src\app\login\login.html
var login_default;
var init_login = __esm({
  "angular:jit:template:src\\app\\login\\login.html"() {
    login_default = `<main class="auth-page container py-4 py-lg-5">\r
  <section class="auth-card">\r
    <p class="eyebrow">Welcome back</p>\r
    <h1>Sign in</h1>\r
\r
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>\r
      <label>\r
        <span>Email</span>\r
        <input\r
          type="email"\r
          formControlName="email"\r
          autocomplete="email"\r
          placeholder="you@example.com"\r
        />\r
      </label>\r
      @if (form.controls.email.touched && form.controls.email.invalid) {\r
      <p class="field-error">Please enter a valid email address.</p>\r
      }\r
\r
      <label>\r
        <span>Password</span>\r
        <input\r
          type="password"\r
          formControlName="password"\r
          autocomplete="current-password"\r
        />\r
      </label>\r
      @if (form.controls.password.touched && form.controls.password.invalid) {\r
      <p class="field-error">Please enter your password.</p>\r
      } @if (errorMessage()) {\r
      <p class="form-error" role="alert">{{ errorMessage() }}</p>\r
      }\r
\r
      <button type="submit" class="submit-button" [disabled]="submitting()">\r
        {{ submitting() ? 'Signing in...' : 'Sign in' }}\r
      </button>\r
    </form>\r
    <p class="auth-switch">\r
      New here? <a routerLink="/register">Create an account</a>\r
    </p>\r
  </section>\r
</main>\r
`;
  }
});

// angular:jit:style:src\app\login\login.css
var login_default2;
var init_login2 = __esm({
  "angular:jit:style:src\\app\\login\\login.css"() {
    login_default2 = "/* src/app/login/login.css */\n.auth-page {\n  display: flex;\n  justify-content: center;\n}\n.auth-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card h1 {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card label span {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=login.css.map */\n";
  }
});

// src/app/utils/merge-notice.ts
function showMergeNotice(result) {
  if (!result) {
    return;
  }
  const problems = [];
  if (result.skipped.length > 0) {
    problems.push(`${result.skipped.length} item(s) could not be added (unavailable, out of stock or already at the maximum)`);
  }
  if (result.adjusted.length > 0) {
    problems.push(`${result.adjusted.length} item(s) were reduced to the available stock`);
  }
  if (problems.length === 0) {
    showToast("success", "Your cart was added to your account");
    return;
  }
  import_sweetalert22.default.fire({
    icon: "info",
    title: "Your cart was updated",
    text: `${problems.join(". ")}.`,
    confirmButtonText: "OK"
  });
}
var import_sweetalert22;
var init_merge_notice = __esm({
  "src/app/utils/merge-notice.ts"() {
    "use strict";
    import_sweetalert22 = __toESM(require_sweetalert2_all());
    init_toast();
  }
});

// src/app/login/login.ts
var Login;
var init_login3 = __esm({
  "src/app/login/login.ts"() {
    "use strict";
    init_tslib_es6();
    init_login();
    init_login2();
    init_core();
    init_forms();
    init_router();
    init_auth_service();
    init_cart_store_service();
    init_merge_notice();
    init_toast();
    Login = class Login2 {
      fb = inject(FormBuilder);
      auth = inject(AuthService);
      router = inject(Router);
      cart = inject(CartStore);
      // The form and its rules (checked in the browser before anything is sent)
      form = this.fb.nonNullable.group({
        email: ["", [Validators.required, Validators.email]],
        password: ["", [Validators.required]]
      });
      submitting = signal(false);
      errorMessage = signal("");
      ngOnInit() {
        if (this.auth.isLoggedIn()) {
          this.router.navigateByUrl("/");
        }
      }
      submit() {
        if (this.form.invalid) {
          this.form.markAllAsTouched();
          return;
        }
        this.submitting.set(true);
        this.errorMessage.set("");
        this.auth.login(this.form.getRawValue()).subscribe({
          next: () => {
            this.cart.syncAfterSignIn().subscribe({
              next: (result) => {
                showMergeNotice(result);
                this.finishSignIn();
              },
              error: () => {
                showToast("warning", "Signed in, but your cart could not be merged. Please try again.");
                this.cart.refresh().subscribe();
                this.finishSignIn();
              }
            });
          },
          error: (err) => {
            this.submitting.set(false);
            this.errorMessage.set(this.messageFor(err));
          }
        });
      }
      finishSignIn() {
        this.submitting.set(false);
        this.router.navigateByUrl("/");
      }
      // Turns an API error into a friendly message
      messageFor(err) {
        switch (err.status) {
          case 0:
            return "Cannot reach the server. Please try again later.";
          case 401:
          case 403:
            return err.error?.message ?? "Sign in failed.";
          case 422:
            return "Please check your email and password.";
          case 429:
            return "Too many attempts. Please wait a minute and try again.";
          default:
            return "Something went wrong. Please try again.";
        }
      }
    };
    Login = __decorate([
      Component({
        selector: "app-login",
        imports: [ReactiveFormsModule, RouterLink],
        template: login_default,
        styles: [login_default2]
      })
    ], Login);
  }
});

// angular:jit:template:src\app\register\register.html
var register_default;
var init_register = __esm({
  "angular:jit:template:src\\app\\register\\register.html"() {
    register_default = `<main class="auth-page container py-4 py-lg-5">\r
  <section class="auth-card">\r
    <p class="eyebrow">Join Scott.</p>\r
    <h1>Create your account</h1>\r
\r
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>\r
      <label>\r
        <span>Full name</span>\r
        <input type="text" formControlName="name" autocomplete="name" />\r
      </label>\r
      @if (form.controls.name.touched && form.controls.name.invalid) {\r
        <p class="field-error">Please enter your name.</p>\r
      }\r
      @if (serverError('name')) {\r
        <p class="field-error">{{ serverError('name') }}</p>\r
      }\r
\r
      <label>\r
        <span>Email</span>\r
        <input type="email" formControlName="email" autocomplete="email" placeholder="you@example.com" />\r
      </label>\r
      @if (form.controls.email.touched && form.controls.email.invalid) {\r
        <p class="field-error">Please enter a valid email address.</p>\r
      }\r
      @if (serverError('email')) {\r
        <p class="field-error">{{ serverError('email') }}</p>\r
      }\r
\r
      <label>\r
        <span>Phone (optional)</span>\r
        <input type="tel" formControlName="phone" autocomplete="tel" placeholder="012 345 678" />\r
      </label>\r
      @if (serverError('phone')) {\r
        <p class="field-error">{{ serverError('phone') }}</p>\r
      }\r
\r
      <label>\r
        <span>Password</span>\r
        <input type="password" formControlName="password" autocomplete="new-password" />\r
      </label>\r
      @if (form.controls.password.touched && form.controls.password.invalid) {\r
        <p class="field-error">Your password needs at least 8 characters.</p>\r
      }\r
      @if (serverError('password')) {\r
        <p class="field-error">{{ serverError('password') }}</p>\r
      }\r
\r
      <label>\r
        <span>Confirm password</span>\r
        <input type="password" formControlName="password_confirmation" autocomplete="new-password" />\r
      </label>\r
      @if (form.controls.password_confirmation.touched && form.hasError('passwordMismatch')) {\r
        <p class="field-error">The two passwords do not match.</p>\r
      }\r
\r
      @if (errorMessage()) {\r
        <p class="form-error" role="alert">{{ errorMessage() }}</p>\r
      }\r
\r
      <button type="submit" class="submit-button" [disabled]="submitting()">\r
        {{ submitting() ? 'Creating account...' : 'Create account' }}\r
      </button>\r
    </form>\r
\r
    <p class="auth-switch">Already have an account? <a routerLink="/login">Sign in</a></p>\r
  </section>\r
</main>`;
  }
});

// angular:jit:style:src\app\register\register.css
var register_default2;
var init_register2 = __esm({
  "angular:jit:style:src\\app\\register\\register.css"() {
    register_default2 = "/* src/app/register/register.css */\n.auth-page {\n  display: flex;\n  justify-content: center;\n}\n.auth-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card h1 {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card label span {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.auth-switch {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 1.25rem 0 0;\n  text-align: center;\n}\n.auth-switch a {\n  color: var(--accent);\n  font-weight: 700;\n}\n/*# sourceMappingURL=register.css.map */\n";
  }
});

// src/app/register/register.ts
function passwordsMatch(group) {
  const password = group.get("password")?.value;
  const confirmation = group.get("password_confirmation")?.value;
  return password === confirmation ? null : { passwordMismatch: true };
}
var Register;
var init_register3 = __esm({
  "src/app/register/register.ts"() {
    "use strict";
    init_tslib_es6();
    init_register();
    init_register2();
    init_core();
    init_forms();
    init_router();
    init_auth_service();
    init_cart_store_service();
    init_merge_notice();
    init_toast();
    Register = class Register2 {
      fb = inject(FormBuilder);
      auth = inject(AuthService);
      router = inject(Router);
      cart = inject(CartStore);
      form = this.fb.nonNullable.group({
        name: ["", [Validators.required, Validators.maxLength(255)]],
        email: ["", [Validators.required, Validators.email]],
        phone: ["", [Validators.maxLength(20)]],
        password: ["", [Validators.required, Validators.minLength(8)]],
        password_confirmation: ["", [Validators.required]]
      }, { validators: passwordsMatch });
      submitting = signal(false);
      errorMessage = signal("");
      // Messages from the API for each field, e.g. { email: ['The email has already been taken.'] }
      serverErrors = signal({});
      ngOnInit() {
        if (this.auth.isLoggedIn()) {
          this.router.navigateByUrl("/");
        }
      }
      submit() {
        if (this.form.invalid) {
          this.form.markAllAsTouched();
          return;
        }
        this.submitting.set(true);
        this.errorMessage.set("");
        this.serverErrors.set({});
        const _a = this.form.getRawValue(), { phone } = _a, rest = __objRest(_a, ["phone"]);
        const payload = phone.trim() ? __spreadProps(__spreadValues({}, rest), { phone: phone.trim() }) : rest;
        this.auth.register(payload).subscribe({
          next: () => {
            this.cart.syncAfterSignIn().subscribe({
              next: (result) => {
                showMergeNotice(result);
                this.finishSignIn();
              },
              error: () => {
                showToast("warning", "Account created, but your cart could not be merged. Please try again.");
                this.cart.refresh().subscribe();
                this.finishSignIn();
              }
            });
          },
          error: (err) => {
            this.submitting.set(false);
            if (err.status === 422 && err.error?.errors) {
              this.serverErrors.set(err.error.errors);
            } else if (err.status === 0) {
              this.errorMessage.set("Cannot reach the server. Please try again later.");
            } else {
              this.errorMessage.set("Something went wrong. Please try again.");
            }
          }
        });
      }
      finishSignIn() {
        this.submitting.set(false);
        this.router.navigateByUrl("/");
      }
      // First API message for a field, or an empty text
      serverError(field) {
        return this.serverErrors()[field]?.[0] ?? "";
      }
    };
    Register = __decorate([
      Component({
        selector: "app-register",
        imports: [ReactiveFormsModule, RouterLink],
        template: register_default,
        styles: [register_default2]
      })
    ], Register);
  }
});

// angular:jit:template:src\app\addresses\addresses.html
var addresses_default;
var init_addresses = __esm({
  "angular:jit:template:src\\app\\addresses\\addresses.html"() {
    addresses_default = `<main class="addresses-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <div class="addresses-heading">\r
    <div>\r
      <p class="eyebrow">Your account</p>\r
      <h1>My addresses</h1>\r
      <p class="addresses-subtitle">Where should we deliver your orders?</p>\r
    </div>\r
    <button\r
      type="button"\r
      class="primary-button"\r
      (click)="openAdd()"\r
      [disabled]="addresses().length >= maxAddresses"\r
    >\r
      <i class="bi bi-plus-lg"></i> Add address\r
    </button>\r
  </div>\r
\r
  @if (addresses().length >= maxAddresses) {\r
    <p class="limit-note">You have reached the limit of {{ maxAddresses }} addresses. Delete one to add another.</p>\r
  }\r
\r
  @if (showForm()) {\r
    <section class="address-form-card">\r
      <h2>{{ editingId() === null ? 'New address' : 'Edit address' }}</h2>\r
\r
      <form [formGroup]="form" (ngSubmit)="save()" novalidate>\r
        <div class="form-grid">\r
          <label>\r
            <span>Label</span>\r
            <input type="text" formControlName="label" placeholder="Home, Office..." />\r
            @if (form.controls.label.touched && form.controls.label.invalid) {\r
              <small class="field-error">Please give this address a label.</small>\r
            }\r
            @if (serverError('label')) {\r
              <small class="field-error">{{ serverError('label') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Recipient name</span>\r
            <input type="text" formControlName="recipient_name" autocomplete="name" />\r
            @if (form.controls.recipient_name.touched && form.controls.recipient_name.invalid) {\r
              <small class="field-error">Please enter the recipient's name.</small>\r
            }\r
            @if (serverError('recipient_name')) {\r
              <small class="field-error">{{ serverError('recipient_name') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Phone</span>\r
            <input type="tel" formControlName="phone" autocomplete="tel" placeholder="012 345 678" />\r
            @if (form.controls.phone.touched && form.controls.phone.invalid) {\r
              <small class="field-error">Please enter a valid phone number, for example 012 345 678.</small>\r
            }\r
            @if (serverError('phone')) {\r
              <small class="field-error">{{ serverError('phone') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Province</span>\r
            <select formControlName="province">\r
              <option value="" disabled>Choose a province</option>\r
              @for (province of provinces(); track province) {\r
                <option [value]="province">{{ province }}</option>\r
              }\r
            </select>\r
            @if (form.controls.province.touched && form.controls.province.invalid) {\r
              <small class="field-error">Please choose a province.</small>\r
            }\r
            @if (serverError('province')) {\r
              <small class="field-error">{{ serverError('province') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>District (optional)</span>\r
            <input type="text" formControlName="district" />\r
            @if (serverError('district')) {\r
              <small class="field-error">{{ serverError('district') }}</small>\r
            }\r
          </label>\r
\r
          <label class="full-row">\r
            <span>Street, house number and landmarks</span>\r
            <textarea formControlName="address_line" rows="2"></textarea>\r
            @if (form.controls.address_line.touched && form.controls.address_line.invalid) {\r
              <small class="field-error">Please enter the street address.</small>\r
            }\r
            @if (serverError('address_line')) {\r
              <small class="field-error">{{ serverError('address_line') }}</small>\r
            }\r
          </label>\r
        </div>\r
\r
        <!-- A default address cannot be switched off: choose another one as the default instead -->\r
        @if (!editingTheDefault() && addresses().length > 0) {\r
          <label class="check-row">\r
            <input type="checkbox" formControlName="is_default" />\r
            <span>Use as my default address</span>\r
          </label>\r
        }\r
\r
        @if (formError()) {\r
          <p class="form-error" role="alert">{{ formError() }}</p>\r
        }\r
\r
        <div class="form-actions">\r
          <button type="submit" class="primary-button" [disabled]="saving()">\r
            {{ saving() ? 'Saving...' : 'Save address' }}\r
          </button>\r
          <button type="button" class="ghost-button" (click)="closeForm()" [disabled]="saving()">\r
            Cancel\r
          </button>\r
        </div>\r
      </form>\r
    </section>\r
  }\r
\r
  @if (loading()) {\r
    <p class="text-center py-5">Loading your addresses...</p>\r
  } @else if (loadError()) {\r
    <p class="text-center py-5 text-danger">{{ loadError() }}</p>\r
  } @else if (addresses().length === 0 && !showForm()) {\r
    <section class="empty-addresses">\r
      <div class="empty-icon"><i class="bi bi-geo-alt"></i></div>\r
      <h2>No addresses yet</h2>\r
      <p>Add your first address to speed up checkout.</p>\r
    </section>\r
  } @else {\r
    <div class="address-list">\r
      @for (address of addresses(); track address.id) {\r
        <article class="address-card">\r
          <div class="address-top">\r
            <strong>{{ address.label }}</strong>\r
            @if (address.is_default) {\r
              <span class="default-badge">Default</span>\r
            }\r
          </div>\r
\r
          <p class="address-name">{{ address.recipient_name }} \xB7 {{ address.phone }}</p>\r
          <p class="address-text">\r
            {{ address.address_line }}<br />\r
            @if (address.district) { {{ address.district }}, }{{ address.province }}\r
          </p>\r
\r
          <div class="address-actions">\r
            @if (!address.is_default) {\r
              <button type="button" class="link-button" (click)="setDefault(address)">Set as default</button>\r
            }\r
            <button type="button" class="link-button" (click)="openEdit(address)">Edit</button>\r
            <button type="button" class="link-button danger" (click)="remove(address)">Delete</button>\r
          </div>\r
        </article>\r
      }\r
    </div>\r
  }\r
</main>`;
  }
});

// angular:jit:style:src\app\addresses\addresses.css
var addresses_default2;
var init_addresses2 = __esm({
  "angular:jit:style:src\\app\\addresses\\addresses.css"() {
    addresses_default2 = "/* src/app/addresses/addresses.css */\n.addresses-heading {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.addresses-heading h1 {\n  color: var(--ink);\n  margin-bottom: 0.25rem;\n}\n.addresses-subtitle {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.limit-note {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: -0.75rem 0 1.25rem;\n}\n.address-form-card,\n.address-card,\n.empty-addresses {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.address-form-card {\n  margin-bottom: 1.75rem;\n  padding: 1.5rem;\n}\n.address-form-card h2 {\n  color: var(--ink);\n  font-size: 1.15rem;\n  margin-bottom: 1.1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label,\n.check-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.full-row {\n  grid-column: 1 / -1;\n}\n.form-grid label span {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input,\n.form-grid select,\n.form-grid textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n}\n.form-grid input:focus,\n.form-grid select:focus,\n.form-grid textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row;\n  gap: 0.5rem;\n  margin: 1rem 0 0;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink);\n  font-size: 0.85rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin: 1rem 0 0;\n  padding: 0.7rem 0.85rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.25rem;\n}\n.primary-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button:disabled,\n.ghost-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.address-list {\n  display: grid;\n  gap: 1.1rem;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n}\n.address-card {\n  padding: 1.25rem;\n}\n.address-top {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-bottom: 0.6rem;\n}\n.address-top strong {\n  color: var(--ink);\n}\n.default-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  padding: 0.25rem 0.6rem;\n  text-transform: uppercase;\n}\n.address-name {\n  color: var(--ink);\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin: 0 0 0.3rem;\n}\n.address-text {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0 0 1rem;\n}\n.address-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.empty-addresses {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=addresses.css.map */\n";
  }
});

// src/app/services/address.service.ts
var AddressService;
var init_address_service = __esm({
  "src/app/services/address.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    AddressService = class AddressService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /addresses (the default address comes first)
      list() {
        return this.http.get(`${this.apiUrl}/addresses`).pipe(map((response) => response.data));
      }
      // POST /addresses
      create(input2) {
        return this.http.post(`${this.apiUrl}/addresses`, input2).pipe(map((response) => response.data));
      }
      // PATCH /addresses/{id} (only the fields you send are changed)
      update(id, input2) {
        return this.http.patch(`${this.apiUrl}/addresses/${id}`, input2).pipe(map((response) => response.data));
      }
      // PATCH /addresses/{id}/default (returns the whole updated list)
      setDefault(id) {
        return this.http.patch(`${this.apiUrl}/addresses/${id}/default`, {}).pipe(map((response) => response.data));
      }
      // DELETE /addresses/{id}
      remove(id) {
        return this.http.delete(`${this.apiUrl}/addresses/${id}`);
      }
    };
    AddressService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AddressService);
  }
});

// src/app/services/delivery.service.ts
var DeliveryService;
var init_delivery_service = __esm({
  "src/app/services/delivery.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    DeliveryService = class DeliveryService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /delivery/zones (public): the zones we deliver to, with their fees
      getZones() {
        return this.http.get(`${this.apiUrl}/delivery/zones`).pipe(map((response) => response.data));
      }
      // The provinces we deliver to, for the address form's dropdown (Phnom Penh first)
      getProvinces() {
        return this.getZones().pipe(map((zones) => {
          const provinces = zones.flatMap((zone) => zone.provinces ?? []);
          return [...new Set(provinces)].sort((a, b) => {
            if (a === "Phnom Penh")
              return -1;
            if (b === "Phnom Penh")
              return 1;
            return a.localeCompare(b);
          });
        }));
      }
      // GET /delivery/quote?address_id=1 (needs a login).
      // The server works out the fee and total from the saved cart, never from the browser.
      getQuote(addressId) {
        const params = new HttpParams().set("address_id", addressId);
        return this.http.get(`${this.apiUrl}/delivery/quote`, { params }).pipe(map((response) => response.data));
      }
    };
    DeliveryService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], DeliveryService);
  }
});

// src/app/addresses/addresses.ts
var import_sweetalert23, Addresses;
var init_addresses3 = __esm({
  "src/app/addresses/addresses.ts"() {
    "use strict";
    init_tslib_es6();
    init_addresses();
    init_addresses2();
    init_core();
    init_common();
    init_http();
    init_forms();
    init_router();
    init_esm();
    import_sweetalert23 = __toESM(require_sweetalert2_all());
    init_address_service();
    init_delivery_service();
    init_api_error();
    init_toast();
    Addresses = class Addresses2 {
      fb = inject(FormBuilder);
      addressService = inject(AddressService);
      deliveryService = inject(DeliveryService);
      location = inject(Location);
      router = inject(Router);
      // The most addresses one customer can save (same limit as the API)
      maxAddresses = 10;
      // Signals: the template updates automatically when they change
      addresses = signal([]);
      provinces = signal([]);
      loading = signal(true);
      loadError = signal("");
      showForm = signal(false);
      editingId = signal(null);
      // null = adding a new address
      saving = signal(false);
      formError = signal("");
      serverErrors = signal({});
      // The form and its rules (checked in the browser before anything is sent)
      form = this.fb.nonNullable.group({
        label: ["", [Validators.required, Validators.maxLength(50)]],
        recipient_name: ["", [Validators.required, Validators.maxLength(255)]],
        phone: [
          "",
          [Validators.required, Validators.pattern(/^\+?[0-9 \-]{8,20}$/)]
        ],
        province: ["", [Validators.required]],
        district: ["", [Validators.maxLength(255)]],
        address_line: ["", [Validators.required, Validators.maxLength(500)]],
        is_default: [false]
      });
      ngOnInit() {
        this.loadAddresses();
        this.deliveryService.getProvinces().subscribe({
          next: (provinces) => this.provinces.set(provinces),
          error: (err) => console.error("Error loading provinces:", err)
        });
      }
      goBack() {
        const navigationId = history.state?.navigationId;
        if (typeof navigationId === "number" && navigationId > 1) {
          this.location.back();
          return;
        }
        this.router.navigateByUrl("/account");
      }
      loadAddresses() {
        this.loading.set(true);
        this.loadError.set("");
        this.addressService.list().pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (addresses) => this.addresses.set(addresses),
          error: (err) => this.loadError.set(apiErrorMessage(err))
        });
      }
      // Open the empty form
      openAdd() {
        this.editingId.set(null);
        this.form.reset({
          label: "",
          recipient_name: "",
          phone: "",
          province: "",
          district: "",
          address_line: "",
          is_default: false
        });
        this.clearErrors();
        this.showForm.set(true);
      }
      // Open the form filled with an existing address
      openEdit(address) {
        if (!this.provinces().includes(address.province)) {
          this.provinces.update((list) => [...list, address.province]);
        }
        this.editingId.set(address.id);
        this.form.reset({
          label: address.label,
          recipient_name: address.recipient_name,
          phone: address.phone,
          province: address.province,
          district: address.district ?? "",
          address_line: address.address_line,
          is_default: address.is_default
        });
        this.clearErrors();
        this.showForm.set(true);
      }
      closeForm() {
        this.showForm.set(false);
        this.editingId.set(null);
        this.clearErrors();
      }
      // True when the form is editing the address that is currently the default
      editingTheDefault() {
        const id = this.editingId();
        return id !== null && this.addresses().some((a) => a.id === id && a.is_default);
      }
      save() {
        if (this.form.invalid) {
          this.form.markAllAsTouched();
          return;
        }
        this.saving.set(true);
        this.clearErrors();
        const value = this.form.getRawValue();
        const input2 = __spreadProps(__spreadValues({}, value), { district: value.district.trim() || null });
        const id = this.editingId();
        const request = id === null ? this.addressService.create(input2) : this.addressService.update(id, input2);
        request.pipe(finalize(() => this.saving.set(false))).subscribe({
          next: () => {
            showToast("success", id === null ? "Address saved" : "Address updated");
            this.closeForm();
            this.loadAddresses();
          },
          error: (err) => this.handleSaveError(err)
        });
      }
      setDefault(address) {
        this.addressService.setDefault(address.id).subscribe({
          next: (addresses) => {
            this.addresses.set(addresses);
            showToast("success", "Default address updated");
          },
          error: (err) => showToast("error", apiErrorMessage(err))
        });
      }
      remove(address) {
        import_sweetalert23.default.fire({
          title: "Delete this address?",
          text: `${address.label}: ${address.address_line}`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, delete it"
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.addressService.remove(address.id).subscribe({
            next: () => {
              showToast("success", "Address deleted");
              this.loadAddresses();
            },
            error: (err) => showToast("error", apiErrorMessage(err))
          });
        });
      }
      // First API message for a field, or an empty text
      serverError(field) {
        return this.serverErrors()[field]?.[0] ?? "";
      }
      handleSaveError(err) {
        if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
          this.serverErrors.set(err.error.errors);
        } else {
          this.formError.set(apiErrorMessage(err));
        }
      }
      clearErrors() {
        this.formError.set("");
        this.serverErrors.set({});
      }
    };
    Addresses = __decorate([
      Component({
        selector: "app-addresses",
        imports: [ReactiveFormsModule],
        template: addresses_default,
        styles: [addresses_default2]
      })
    ], Addresses);
  }
});

// src/app/guards/auth.guard.ts
var authGuard;
var init_auth_guard = __esm({
  "src/app/guards/auth.guard.ts"() {
    "use strict";
    init_core();
    init_router();
    init_auth_service();
    authGuard = () => {
      const auth = inject(AuthService);
      const router = inject(Router);
      return auth.isLoggedIn() ? true : router.createUrlTree(["/login"]);
    };
  }
});

// angular:jit:template:src\app\checkout\checkout.html
var checkout_default;
var init_checkout = __esm({
  "angular:jit:template:src\\app\\checkout\\checkout.html"() {
    checkout_default = `<main class="checkout-page container py-4 py-lg-5">\r
  <div class="checkout-heading">\r
    <p class="eyebrow">Almost there</p>\r
    <h1>Checkout</h1>\r
  </div>\r
\r
  @if (pageLoading()) {\r
  <p class="text-center py-5">Loading your checkout...</p>\r
  } @else if (loadError()) {\r
  <p class="text-center py-5 text-danger">{{ loadError() }}</p>\r
  } @else if (cart.lines().length === 0) {\r
  <section class="checkout-card checkout-empty">\r
    <h2>Your cart is empty</h2>\r
    <p>Add something to your cart before checking out.</p>\r
    <a routerLink="/product-page" class="primary-link">Explore products</a>\r
  </section>\r
  } @else {\r
  <div class="checkout-layout">\r
    <div class="checkout-main">\r
      @if (cart.hasIssues()) {\r
      <div class="notice-box">\r
        Some items in your cart need attention, so you can't place the order\r
        yet.\r
        <a routerLink="/cart">Go to your cart</a>\r
      </div>\r
      } @if (errors().length > 0) {\r
      <div class="error-box" role="alert">\r
        @for (message of errors(); track message) {\r
        <p>{{ message }}</p>\r
        }\r
      </div>\r
      }\r
\r
      <section class="checkout-card">\r
        <h2>1. Delivery address</h2>\r
\r
        @if (addresses().length === 0) {\r
        <p class="muted">You have no saved address yet.</p>\r
        <a routerLink="/account/addresses" class="primary-link"\r
          >Add an address</a\r
        >\r
        } @else {\r
        <div class="address-options">\r
          @for (address of addresses(); track address.id) {\r
          <label\r
            class="address-option"\r
            [class.selected]="selectedAddressId() === address.id"\r
          >\r
            <input\r
              type="radio"\r
              name="address"\r
              [checked]="selectedAddressId() === address.id"\r
              (change)="selectAddress(address.id)"\r
            />\r
            <span class="address-info">\r
              <strong>\r
                {{ address.label }} @if (address.is_default) {\r
                <em class="default-badge">Default</em>\r
                }\r
              </strong>\r
              <small>{{ address.recipient_name }} \xB7 {{ address.phone }}</small>\r
              <small>\r
                {{ address.address_line }}, @if (address.district) { {{\r
                address.district }}, }{{ address.province }}\r
              </small>\r
            </span>\r
          </label>\r
          }\r
        </div>\r
        <a routerLink="/account/addresses" class="small-link"\r
          >Manage addresses</a\r
        >\r
        }\r
      </section>\r
\r
      <section class="checkout-card">\r
        <h2>2. Payment method</h2>\r
\r
        @for (option of paymentOptions; track option.value) {\r
        <label\r
          class="address-option"\r
          [class.selected]="paymentMethod() === option.value"\r
          [class.disabled]="!availableMethods().includes(option.value)"\r
        >\r
          <input\r
            type="radio"\r
            name="payment"\r
            [checked]="paymentMethod() === option.value"\r
            [disabled]="!availableMethods().includes(option.value)"\r
            (change)="selectPayment(option.value)"\r
          />\r
          <span class="address-info">\r
            <strong>\r
              {{ option.label }} @if\r
              (!availableMethods().includes(option.value)) {\r
              <em class="soon-badge">Not available</em>\r
              }\r
            </strong>\r
            <small>{{ option.hint }}</small>\r
          </span>\r
        </label>\r
        } @if (paymentMethod() !== 'cod' && sandboxMode()) {\r
        <p class="sandbox-note">\r
          Test mode: no real money is charged. You will see a sample QR code,\r
          not a real bank code.\r
        </p>\r
        }\r
      </section>\r
\r
      <section class="checkout-card">\r
        <h2>3. Note for the courier (optional)</h2>\r
        <textarea\r
          rows="3"\r
          maxlength="500"\r
          placeholder="For example: please call before delivery"\r
          [value]="note()"\r
          (input)="onNoteInput($event)"\r
        ></textarea>\r
      </section>\r
    </div>\r
\r
    <aside class="summary-card">\r
      <h2>Order summary</h2>\r
\r
      @for (line of cart.lines(); track line.id) {\r
      <div class="summary-line">\r
        <span>{{ line.product.name }} \xD7 {{ line.quantity }}</span>\r
        <strong>{{ line.line_total | currency }}</strong>\r
      </div>\r
      }\r
\r
      <hr />\r
\r
      @if (quoteLoading()) {\r
      <p class="muted">Calculating delivery...</p>\r
      } @else if (quoteError()) {\r
      <p class="error-text">{{ quoteError() }}</p>\r
      } @else { @if (quote(); as q) {\r
      <div class="summary-line">\r
        <span>Subtotal</span>\r
        <strong>{{ q.subtotal | currency }}</strong>\r
      </div>\r
      <div class="summary-line">\r
        <span>Delivery ({{ q.delivery.zone }})</span>\r
        <strong>\r
          @if (q.delivery.is_free) { Free } @else { {{ q.delivery.fee | currency\r
          }} }\r
        </strong>\r
      </div>\r
      @if (q.delivery.amount_to_free_delivery !== null) {\r
      <p class="free-hint">\r
        Add {{ q.delivery.amount_to_free_delivery | currency }} more for free\r
        delivery.\r
      </p>\r
      }\r
      <div class="summary-total">\r
        <span>Total</span>\r
        <strong>{{ q.total | currency }}</strong>\r
      </div>\r
      } @else {\r
      <p class="muted">Choose an address to see the delivery fee.</p>\r
      } }\r
\r
      <button\r
        type="button"\r
        class="place-button"\r
        (click)="placeOrder()"\r
        [disabled]="!canPlaceOrder()"\r
      >\r
        {{ placing() ? 'Placing order...' : 'Place order' }}\r
      </button>\r
      <p class="muted small-print">\r
        @if (paymentMethod() === 'cod') { You pay in cash when your order\r
        arrives. } @else { You will pay in the next step. }\r
      </p>\r
    </aside>\r
  </div>\r
  }\r
</main>\r
`;
  }
});

// angular:jit:style:src\app\checkout\checkout.css
var checkout_default2;
var init_checkout2 = __esm({
  "angular:jit:style:src\\app\\checkout\\checkout.css"() {
    checkout_default2 = "/* src/app/checkout/checkout.css */\n.checkout-heading h1 {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.checkout-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.checkout-main {\n  display: grid;\n  gap: 1.25rem;\n}\n.checkout-card,\n.summary-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.4rem;\n}\n.checkout-card h2,\n.summary-card h2 {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.checkout-empty {\n  text-align: center;\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.small-print {\n  margin: 0.75rem 0 0;\n  text-align: center;\n}\n.address-options {\n  display: grid;\n  gap: 0.75rem;\n  margin-bottom: 0.75rem;\n}\n.address-option {\n  align-items: flex-start;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  cursor: pointer;\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 0.6rem;\n  padding: 0.85rem 1rem;\n}\n.address-option.selected {\n  background: #fffaf7;\n  border-color: var(--accent);\n}\n.address-option.disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.address-option input {\n  accent-color: var(--accent);\n  margin-top: 0.25rem;\n}\n.address-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.address-info strong {\n  color: var(--ink);\n  font-size: 0.9rem;\n}\n.address-info small {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.default-badge,\n.soon-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.2rem 0.5rem;\n  text-transform: uppercase;\n}\n.soon-badge {\n  background: #eee;\n  color: var(--muted);\n}\n.checkout-card textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.checkout-card textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.primary-link {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.small-link {\n  color: var(--accent);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.notice-box,\n.error-box {\n  border-radius: 10px;\n  font-size: 0.85rem;\n  padding: 0.85rem 1rem;\n}\n.notice-box {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.error-box {\n  background: #fdecea;\n  color: #c0392b;\n}\n.error-box p {\n  margin: 0 0 0.25rem;\n}\n.error-text {\n  color: #c0392b;\n  font-size: 0.85rem;\n}\n.summary-card {\n  position: sticky;\n  top: 1rem;\n}\n.summary-line {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.85rem;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  color: var(--ink);\n  display: flex;\n  font-size: 1.05rem;\n  justify-content: space-between;\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n}\n.free-hint {\n  color: var(--accent);\n  font-size: 0.78rem;\n  margin: 0 0 0.25rem;\n}\n.place-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 700;\n  margin-top: 1.1rem;\n  padding: 0.85rem 1rem;\n  width: 100%;\n}\n.place-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.place-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.sandbox-note {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.8rem;\n  margin: 0.5rem 0 0;\n  padding: 0.65rem 0.85rem;\n}\n@media (max-width: 991px) {\n  .checkout-layout {\n    grid-template-columns: 1fr;\n  }\n  .summary-card {\n    position: static;\n  }\n}\n/*# sourceMappingURL=checkout.css.map */\n";
  }
});

// src/app/services/order.service.ts
var OrderService;
var init_order_service = __esm({
  "src/app/services/order.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    OrderService = class OrderService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // A new unique key for each checkout page visit.
      // If the same key is sent twice (a double-click or a retry), the server creates only one order.
      newIdempotencyKey() {
        if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
          return crypto.randomUUID();
        }
        return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
      }
      // POST /checkout
      checkout(request) {
        return this.http.post(`${this.apiUrl}/checkout`, request);
      }
      // GET /orders (the customer's own orders, newest first, 10 per page)
      list(page = 1) {
        const params = new HttpParams().set("page", page);
        return this.http.get(`${this.apiUrl}/orders`, {
          params
        });
      }
      // GET /orders/{id}: one order with its items, status history and payments
      get(id) {
        return this.http.get(`${this.apiUrl}/orders/${id}`).pipe(map((response) => response.data));
      }
      // POST /orders/{id}/cancel (only a pending, unpaid order)
      cancel(id) {
        return this.http.post(`${this.apiUrl}/orders/${id}/cancel`, {}).pipe(map((response) => response.data));
      }
      // POST /payments/sandbox/{reference}/simulate
      // A demo button: it works only in test mode on a developer machine.
      simulatePayment(reference) {
        return this.http.post(`${this.apiUrl}/payments/sandbox/${reference}/simulate`, {});
      }
    };
    OrderService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], OrderService);
  }
});

// src/app/services/payment.service.ts
var PaymentService;
var init_payment_service = __esm({
  "src/app/services/payment.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    PaymentService = class PaymentService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      // GET /payments/methods (public): which payment methods work right now
      getMethods() {
        return this.http.get(`${this.apiUrl}/payments/methods`).pipe(map((response) => response.data));
      }
    };
    PaymentService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], PaymentService);
  }
});

// src/app/checkout/checkout.ts
var Checkout;
var init_checkout3 = __esm({
  "src/app/checkout/checkout.ts"() {
    "use strict";
    init_tslib_es6();
    init_checkout();
    init_checkout2();
    init_core();
    init_common();
    init_router();
    init_esm();
    init_address_service();
    init_cart_store_service();
    init_delivery_service();
    init_order_service();
    init_api_error();
    init_payment_service();
    Checkout = class Checkout2 {
      router = inject(Router);
      addressService = inject(AddressService);
      deliveryService = inject(DeliveryService);
      orderService = inject(OrderService);
      paymentService = inject(PaymentService);
      // The payment methods on the page. The server says which of them work right now.
      paymentOptions = [
        {
          value: "cod",
          label: "Cash on Delivery",
          hint: "Pay in cash when your order arrives."
        },
        {
          value: "khqr",
          label: "KHQR",
          hint: "Scan a QR code with your banking app."
        },
        { value: "aba", label: "ABA", hint: "Pay with ABA Mobile." },
        { value: "acleda", label: "ACLEDA", hint: "Pay with ACLEDA Mobile." }
      ];
      availableMethods = signal(["cod"]);
      sandboxMode = signal(false);
      paymentMethod = signal("cod");
      cart = inject(CartStore);
      // Signals: the template updates automatically when they change
      addresses = signal([]);
      selectedAddressId = signal(null);
      quote = signal(null);
      // the fee and total, worked out by the server
      quoteLoading = signal(false);
      quoteError = signal("");
      pageLoading = signal(true);
      loadError = signal("");
      note = signal("");
      placing = signal(false);
      errors = signal([]);
      // One key per visit of this page. If the same key is sent twice
      // (a double-click or a retry), the server creates only one order.
      idempotencyKey = this.orderService.newIdempotencyKey();
      // Used to ignore an old answer when the customer switches address quickly
      quoteRequest = 0;
      // The Place order button works only when everything is ready
      canPlaceOrder = computed(() => this.selectedAddressId() !== null && this.quote() !== null && !this.quoteLoading() && !this.cart.hasIssues() && this.cart.lines().length > 0 && !this.placing());
      ngOnInit() {
        forkJoin({
          cart: this.cart.refresh(),
          addresses: this.addressService.list()
        }).pipe(finalize(() => this.pageLoading.set(false))).subscribe({
          next: ({ addresses }) => {
            this.addresses.set(addresses);
            const chosen = addresses.find((address) => address.is_default) ?? addresses[0];
            if (chosen) {
              this.selectAddress(chosen.id);
            }
          },
          error: (err) => this.loadError.set(apiErrorMessage(err))
        });
        this.paymentService.getMethods().subscribe({
          next: (info) => {
            this.availableMethods.set(info.methods);
            this.sandboxMode.set(info.sandbox);
          },
          // If we cannot ask, offer only cash
          error: () => this.availableMethods.set(["cod"])
        });
      }
      selectAddress(id) {
        this.selectedAddressId.set(id);
        this.loadQuote();
      }
      selectPayment(method) {
        if (this.availableMethods().includes(method)) {
          this.paymentMethod.set(method);
        }
      }
      onNoteInput(event) {
        this.note.set(event.target.value);
      }
      // Ask the server for the delivery fee and the total for the chosen address
      loadQuote() {
        const addressId = this.selectedAddressId();
        if (addressId === null || this.cart.lines().length === 0) {
          this.quote.set(null);
          return;
        }
        const requestNumber = ++this.quoteRequest;
        this.quoteLoading.set(true);
        this.quoteError.set("");
        this.quote.set(null);
        this.deliveryService.getQuote(addressId).subscribe({
          next: (quote) => {
            if (requestNumber === this.quoteRequest) {
              this.quote.set(quote);
              this.quoteLoading.set(false);
            }
          },
          error: (err) => {
            if (requestNumber === this.quoteRequest) {
              this.quoteError.set(apiErrorMessage(err));
              this.quoteLoading.set(false);
            }
          }
        });
      }
      placeOrder() {
        const addressId = this.selectedAddressId();
        if (addressId === null || !this.canPlaceOrder()) {
          return;
        }
        this.placing.set(true);
        this.errors.set([]);
        const note = this.note().trim();
        this.orderService.checkout({
          address_id: addressId,
          payment_method: this.paymentMethod(),
          customer_note: note || void 0,
          idempotency_key: this.idempotencyKey
        }).pipe(finalize(() => this.placing.set(false))).subscribe({
          next: (response) => {
            this.cart.refresh().subscribe();
            this.router.navigate(["/orders", response.data.id], {
              queryParams: { placed: 1 }
            });
          },
          error: (err) => {
            this.errors.set(apiErrorMessages(err));
            this.cart.refresh().subscribe(() => this.loadQuote());
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }
      money(amount) {
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD"
        }).format(amount);
      }
    };
    Checkout = __decorate([
      Component({
        selector: "app-checkout",
        imports: [CurrencyPipe, RouterLink],
        template: checkout_default,
        styles: [checkout_default2]
      })
    ], Checkout);
  }
});

// angular:jit:template:src\app\orders\orders.html
var orders_default;
var init_orders = __esm({
  "angular:jit:template:src\\app\\orders\\orders.html"() {
    orders_default = `<main class="orders-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <div class="orders-heading">\r
    <p class="eyebrow">Your account</p>\r
    <h1>My orders</h1>\r
  </div>  \r
\r
  @if (loading()) {\r
    <p class="text-center py-5">Loading your orders...</p>\r
  } @else if (errorMessage()) {\r
    <p class="text-center py-5 text-danger">{{ errorMessage() }}</p>\r
  } @else if (orders().length === 0) {\r
    <section class="empty-orders">\r
      <div class="empty-icon"><i class="bi bi-receipt"></i></div>\r
      <h2>No orders yet</h2>\r
      <p>When you place an order, it will appear here.</p>\r
      <a routerLink="/product-page" class="primary-link">Explore products</a>\r
    </section>\r
  } @else {\r
    <div class="order-list">\r
      @for (order of orders(); track order.id) {\r
        <a class="order-card" [routerLink]="['/orders', order.id]">\r
          <div class="order-top">\r
            <strong>{{ order.order_number }}</strong>\r
            <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
          </div>\r
          <p class="order-meta">\r
            {{ order.created_at | date: 'medium' }} \xB7 {{ itemCount(order) }} item(s)\r
          </p>\r
          <div class="order-bottom">\r
            <span class="payment-text">{{ paymentLabels[order.payment_status] }}</span>\r
            <strong>{{ order.total | currency }}</strong>\r
          </div>\r
        </a>\r
      }\r
    </div>\r
\r
    @if (lastPage() > 1) {\r
      <nav class="pagination-bar">\r
        <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
          <i class="bi bi-arrow-left"></i> Previous\r
        </button>\r
        <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
        <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
          Next <i class="bi bi-arrow-right"></i>\r
        </button>\r
      </nav>\r
    }\r
  }\r
</main>`;
  }
});

// angular:jit:style:src\app\orders\orders.css
var orders_default2;
var init_orders2 = __esm({
  "angular:jit:style:src\\app\\orders\\orders.css"() {
    orders_default2 = "/* src/app/orders/orders.css */\n.orders-heading h1 {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.order-list {\n  display: grid;\n  gap: 1rem;\n}\n.order-card,\n.empty-orders {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.order-card {\n  color: inherit;\n  display: block;\n  padding: 1.15rem 1.3rem;\n  text-decoration: none;\n  transition: box-shadow 0.2s ease, transform 0.2s ease;\n}\n.order-card:hover {\n  box-shadow: 0 14px 30px rgb(23 32 51 / 0.1);\n  transform: translateY(-2px);\n}\n.order-top,\n.order-bottom {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n}\n.order-top strong,\n.order-bottom strong {\n  color: var(--ink);\n}\n.order-meta {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: 0.35rem 0 0.7rem;\n}\n.payment-text {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.empty-orders {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.primary-link {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=orders.css.map */\n";
  }
});

// src/app/orders/orders.ts
var Orders;
var init_orders3 = __esm({
  "src/app/orders/orders.ts"() {
    "use strict";
    init_tslib_es6();
    init_orders();
    init_orders2();
    init_core();
    init_common();
    init_router();
    init_esm();
    init_order_model();
    init_order_service();
    init_api_error();
    Orders = class Orders2 {
      orderService = inject(OrderService);
      location = inject(Location);
      router = inject(Router);
      // Friendly texts for the screen (never show the raw codes)
      statusLabels = ORDER_STATUS_LABELS;
      paymentLabels = PAYMENT_STATUS_LABELS;
      // Signals: the template updates automatically when they change
      orders = signal([]);
      currentPage = signal(1);
      lastPage = signal(1);
      total = signal(0);
      loading = signal(true);
      errorMessage = signal("");
      ngOnInit() {
        this.load(1);
      }
      goBack() {
        if (history.state?.fromOrderDetail === true) {
          this.router.navigateByUrl("/product-page", { replaceUrl: true });
          return;
        }
        const navigationId = history.state?.navigationId;
        if (typeof navigationId === "number" && navigationId > 1) {
          this.location.back();
          return;
        }
        this.router.navigateByUrl("/product-page", { replaceUrl: true });
      }
      load(page) {
        this.loading.set(true);
        this.errorMessage.set("");
        this.orderService.list(page).pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (response) => {
            this.orders.set(response.data);
            this.currentPage.set(response.meta.current_page);
            this.lastPage.set(response.meta.last_page);
            this.total.set(response.meta.total);
          },
          error: (err) => this.errorMessage.set(apiErrorMessage(err))
        });
      }
      // Used by the Previous / Next buttons
      goToPage(page) {
        if (page < 1 || page > this.lastPage()) {
          return;
        }
        this.load(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      // How many items (quantities added up) are in an order
      itemCount(order) {
        return (order.items ?? []).reduce((count, item) => count + item.quantity, 0);
      }
    };
    Orders = __decorate([
      Component({
        selector: "app-orders",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: orders_default,
        styles: [orders_default2]
      })
    ], Orders);
  }
});

// angular:jit:template:src\app\order-detail\order-detail.html
var order_detail_default;
var init_order_detail = __esm({
  "angular:jit:template:src\\app\\order-detail\\order-detail.html"() {
    order_detail_default = `<main class="order-page container py-4 py-lg-5">\r
  <a\r
    routerLink="/orders"\r
    [replaceUrl]="true"\r
    [state]="{ fromOrderDetail: true }"\r
    class="back-link"\r
  >\r
    <i class="bi bi-arrow-left"></i> All orders\r
  </a>\r
\r
  @if (loading()) {\r
  <p class="text-center py-5">Loading your order...</p>\r
  } @else if (notFound()) {\r
  <section class="order-card text-center">\r
    <h2>Order not found</h2>\r
    <p>This order does not exist or is not yours.</p>\r
  </section>\r
  } @else if (errorMessage()) {\r
  <p class="text-center py-5 text-danger">{{ errorMessage() }}</p>\r
  } @else { @if (order(); as o) { @if (justPlaced() && o.status === 'pending') {\r
  <div class="thanks-banner">\r
    <h2>Thank you! Your order has been placed.</h2>\r
    @if (o.payment_method === 'cod' && o.payment_status === 'pending') {\r
    <p>Please have {{ o.total | currency }} ready in cash when it arrives.</p>\r
    } @else if (o.payment_method !== 'cod' && o.payment_status === 'pending') {\r
    <p>Please complete the payment below before the time runs out.</p>\r
    }\r
  </div>\r
  }\r
\r
  <div class="order-heading">\r
    <div>\r
      <p class="eyebrow">Order</p>\r
      <h1>{{ o.order_number }}</h1>\r
      <p class="order-date">Placed on {{ o.created_at | date: 'medium' }}</p>\r
    </div>\r
    <span class="status-badge status-{{ o.status }}"\r
      >{{ statusLabels[o.status] }}</span\r
    >\r
  </div>\r
\r
  <div class="order-layout">\r
    <div class="order-main">\r
      @if (pendingOnlinePayment(); as pay) {\r
      <section class="order-card pay-card">\r
        <h2>Pay for your order</h2>\r
\r
        @if (pay.is_sandbox) {\r
        <div class="sandbox-banner">\r
          <strong>SANDBOX</strong>: this is a test payment. No real money is\r
          charged, and this QR code is a sample, not a real bank code.\r
        </div>\r
        }\r
\r
        <p class="pay-amount">\r
          Amount to pay: <strong>{{ pay.amount | currency }}</strong> with {{\r
          methodLabels[pay.method] }}\r
        </p>\r
\r
        @if (qrImage()) {\r
        <img\r
          [src]="qrImage()"\r
          class="qr-image"\r
          alt="Sample payment QR code"\r
          width="240"\r
          height="240"\r
        />\r
        }\r
\r
        <p class="pay-timer">\r
          @if (secondsLeft() > 0) { Time left to pay:\r
          <strong>{{ countdown() }}</strong>\r
          } @else { The payment time has ended. We are checking your order... }\r
        </p>\r
        <p class="muted-text">\r
          This page updates by itself when your payment is confirmed.\r
        </p>\r
\r
        @if (canSimulate && pay.is_sandbox) {\r
        <button\r
          type="button"\r
          class="simulate-button"\r
          (click)="simulatePayment()"\r
          [disabled]="simulating()"\r
        >\r
          {{ simulating() ? 'Confirming...' : 'Simulate successful payment\r
          (sandbox)' }}\r
        </button>\r
        <small class="muted-text"\r
          >Developer tool: it only exists in test mode on your computer.</small\r
        >\r
        }\r
      </section>\r
      }\r
      <section class="order-card">\r
        <h2>Items</h2>\r
        @for (item of o.items ?? []; track item.id) {\r
        <div class="item-row">\r
          <div>\r
            <strong>{{ item.product_name }}</strong>\r
            <small\r
              >{{ item.unit_price | currency }} \xD7 {{ item.quantity }}</small\r
            >\r
          </div>\r
          <strong>{{ item.line_total | currency }}</strong>\r
        </div>\r
        }\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Order progress</h2>\r
        <ol class="timeline">\r
          @for (entry of o.status_history ?? []; track $index) {\r
          <li>\r
            <strong>{{ statusLabels[entry.to_status] }}</strong>\r
            <small>{{ entry.created_at | date: 'medium' }}</small>\r
            @if (entry.note) {\r
            <small class="timeline-note">{{ entry.note }}</small>\r
            }\r
          </li>\r
          }\r
        </ol>\r
      </section>\r
    </div>\r
\r
    <aside class="order-side">\r
      <section class="order-card">\r
        <h2>Summary</h2>\r
        <div class="summary-line">\r
          <span>Subtotal</span><span>{{ o.subtotal | currency }}</span>\r
        </div>\r
        <div class="summary-line">\r
          <span>Delivery</span>\r
          <span\r
            >@if (o.delivery_fee === 0) { Free } @else { {{ o.delivery_fee |\r
            currency }} }</span\r
          >\r
        </div>\r
        @if (o.discount_total > 0) {\r
        <div class="summary-line">\r
          <span>Discount</span><span>-{{ o.discount_total | currency }}</span>\r
        </div>\r
        }\r
        <div class="summary-total">\r
          <span>Total</span><strong>{{ o.total | currency }}</strong>\r
        </div>\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Payment</h2>\r
        <p class="plain-text">\r
          {{ methodLabels[o.payment_method] }} \xB7\r
          <strong>{{ paymentLabels[o.payment_status] }}</strong>\r
        </p>\r
        @if (isSandbox(o)) {\r
        <p class="plain-text note-text">\r
          Test payment: no real money was charged.\r
        </p>\r
        }\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Delivery address</h2>\r
        <p class="plain-text">\r
          {{ o.shipping.name }} \xB7 {{ o.shipping.phone }}<br />\r
          {{ o.shipping.address_line }}<br />\r
          @if (o.shipping.district) { {{ o.shipping.district }}, }{{\r
          o.shipping.province }}\r
        </p>\r
        @if (o.customer_note) {\r
        <p class="plain-text note-text">Your note: {{ o.customer_note }}</p>\r
        }\r
      </section>\r
\r
      @if (o.can_cancel) {\r
      <button\r
        type="button"\r
        class="cancel-button"\r
        (click)="cancelOrder()"\r
        [disabled]="cancelling()"\r
      >\r
        {{ cancelling() ? 'Cancelling...' : 'Cancel order' }}\r
      </button>\r
      }\r
    </aside>\r
  </div>\r
  } }\r
</main>\r
`;
  }
});

// angular:jit:style:src\app\order-detail\order-detail.css
var order_detail_default2;
var init_order_detail2 = __esm({
  "angular:jit:style:src\\app\\order-detail\\order-detail.css"() {
    order_detail_default2 = '/* src/app/order-detail/order-detail.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1.25rem;\n  text-decoration: none;\n}\n.thanks-banner {\n  background: #e6f6ec;\n  border-radius: 12px;\n  color: #1e7a45;\n  margin-bottom: 1.5rem;\n  padding: 1rem 1.25rem;\n}\n.thanks-banner h2 {\n  font-size: 1.05rem;\n  margin: 0 0 0.25rem;\n}\n.thanks-banner p {\n  font-size: 0.88rem;\n  margin: 0;\n}\n.order-heading {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.order-heading h1 {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.3rem 0 0;\n}\n.order-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 320px;\n}\n.order-main,\n.order-side {\n  display: grid;\n  gap: 1.25rem;\n}\n.order-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.order-card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row + .item-row {\n  border-top: 1px solid var(--line);\n}\n.item-row div {\n  display: flex;\n  flex-direction: column;\n}\n.item-row small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline li {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline li::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline li:last-child {\n  padding-bottom: 0;\n}\n.timeline small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note {\n  color: var(--ink);\n}\n.summary-line,\n.summary-total {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.cancel-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.75rem 1rem;\n  width: 100%;\n}\n.cancel-button:hover:not(:disabled) {\n  background: #fdecea;\n}\n.cancel-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.3rem 0.75rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pay-card {\n  text-align: center;\n}\n.sandbox-banner {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.82rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.9rem;\n  text-align: left;\n}\n.pay-amount {\n  color: var(--ink);\n  font-size: 0.95rem;\n  margin: 0 0 1rem;\n}\n.qr-image {\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  display: block;\n  margin: 0 auto 1rem;\n}\n.pay-timer {\n  color: var(--ink);\n  font-size: 1rem;\n  margin: 0 0 0.3rem;\n}\n.muted-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.78rem;\n  margin: 0.3rem 0 0;\n}\n.simulate-button {\n  background: transparent;\n  border: 1px dashed var(--accent);\n  border-radius: 8px;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-top: 1rem;\n  padding: 0.7rem 1rem;\n}\n.simulate-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n@media (max-width: 991px) {\n  .order-layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=order-detail.css.map */\n';
  }
});

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    ngDevMode && assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((subscriber) => {
    if (destroyRef.destroyed) {
      subscriber.next();
      return;
    }
    const unregisterFn = destroyRef.onDestroy(subscriber.next.bind(subscriber));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}
var init_rxjs_interop = __esm({
  "node_modules/@angular/core/fesm2022/rxjs-interop.mjs"() {
    "use strict";
    init_esm();
    init_operators();
    init_root_effect_scheduler();
  }
});

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    "use strict";
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    "use strict";
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    "use strict";
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    "use strict";
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    "use strict";
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    "use strict";
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    "use strict";
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    "use strict";
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    "use strict";
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    "use strict";
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    "use strict";
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    "use strict";
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    "use strict";
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    "use strict";
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    "use strict";
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    "use strict";
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// src/app/order-detail/order-detail.ts
var QRCode, import_sweetalert24, OrderDetail;
var init_order_detail3 = __esm({
  "src/app/order-detail/order-detail.ts"() {
    "use strict";
    init_tslib_es6();
    init_order_detail();
    init_order_detail2();
    init_http();
    init_core();
    init_rxjs_interop();
    init_common();
    init_router();
    init_esm();
    QRCode = __toESM(require_browser());
    import_sweetalert24 = __toESM(require_sweetalert2_all());
    init_environment();
    init_order_model();
    init_order_service();
    init_api_error();
    init_toast();
    OrderDetail = class OrderDetail2 {
      route = inject(ActivatedRoute);
      orderService = inject(OrderService);
      destroyRef = inject(DestroyRef);
      // Friendly texts for the screen (never show the raw codes)
      statusLabels = ORDER_STATUS_LABELS;
      paymentLabels = PAYMENT_STATUS_LABELS;
      methodLabels = PAYMENT_METHOD_LABELS;
      // The demo "simulate payment" button exists only outside production builds
      canSimulate = !environment.production;
      // Signals: the template updates automatically when they change
      order = signal(null);
      loading = signal(true);
      notFound = signal(false);
      errorMessage = signal("");
      cancelling = signal(false);
      justPlaced = signal(false);
      // true right after checkout, to show the "Thank you" banner
      simulating = signal(false);
      qrImage = signal("");
      // the QR code drawn as a picture
      now = signal(Date.now());
      // updated every second, for the countdown
      lastQrText = "";
      // The online payment that is still waiting to be paid (null if there is none)
      pendingOnlinePayment = computed(() => {
        const order = this.order();
        if (!order || order.status !== "pending" || order.payment_status !== "pending" || order.payment_method === "cod") {
          return null;
        }
        return (order.payments ?? []).find((payment) => payment.status === "pending" && payment.method !== "cod") ?? null;
      });
      // Seconds left to pay. This is only for display: the server decides when the time is really up.
      secondsLeft = computed(() => {
        const expires = this.order()?.payment_expires_at;
        if (!expires) {
          return 0;
        }
        return Math.max(0, Math.floor((new Date(expires).getTime() - this.now()) / 1e3));
      });
      // The countdown as minutes:seconds, e.g. 14:05
      countdown = computed(() => {
        const total = this.secondsLeft();
        const minutes = Math.floor(total / 60);
        const seconds = total % 60;
        return `${minutes}:${String(seconds).padStart(2, "0")}`;
      });
      ngOnInit() {
        this.justPlaced.set(this.route.snapshot.queryParamMap.get("placed") === "1");
        this.route.paramMap.subscribe((params) => {
          const id = Number(params.get("id"));
          if (!Number.isInteger(id) || id < 1) {
            this.notFound.set(true);
            this.loading.set(false);
            return;
          }
          this.load(id);
        });
        interval(1e3).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.now.set(Date.now()));
        interval(4e3).pipe(takeUntilDestroyed(this.destroyRef), filter(() => this.pendingOnlinePayment() !== null), exhaustMap(() => {
          const id = this.order()?.id;
          if (!id) {
            return EMPTY;
          }
          return this.orderService.get(id).pipe(catchError(() => EMPTY));
        })).subscribe((order) => this.applyOrder(order));
      }
      load(id) {
        this.loading.set(true);
        this.notFound.set(false);
        this.errorMessage.set("");
        this.orderService.get(id).pipe(finalize(() => this.loading.set(false))).subscribe({
          next: (order) => this.applyOrder(order),
          error: (err) => {
            if (err instanceof HttpErrorResponse && err.status === 404) {
              this.notFound.set(true);
            } else {
              this.errorMessage.set(apiErrorMessage(err));
            }
          }
        });
      }
      // Shows a new version of the order, and tells the customer if something important changed
      applyOrder(next) {
        const before = this.order();
        this.order.set(next);
        this.updateQrImage();
        if (before && before.id === next.id) {
          if (before.payment_status !== "paid" && next.payment_status === "paid") {
            showToast("success", "Payment received. Thank you!");
          }
          if (before.status !== "cancelled" && next.status === "cancelled") {
            showToast("warning", "This order was cancelled.");
          }
        }
      }
      // Draws the QR code picture in the browser. The payment text is never sent to another website.
      updateQrImage() {
        const text = this.pendingOnlinePayment()?.qr_payload ?? "";
        if (text === this.lastQrText) {
          return;
        }
        this.lastQrText = text;
        if (!text) {
          this.qrImage.set("");
          return;
        }
        QRCode.toDataURL(text, { width: 240, margin: 1 }).then((url) => {
          if (text === this.lastQrText) {
            this.qrImage.set(url);
          }
        }).catch(() => this.qrImage.set(""));
      }
      // True when any payment of this order is a test payment
      isSandbox(order) {
        return (order.payments ?? []).some((payment) => payment.is_sandbox);
      }
      // Demo only: the sandbox "bank" confirms this customer's own payment
      simulatePayment() {
        const payment = this.pendingOnlinePayment();
        const order = this.order();
        if (!payment?.merchant_reference || !order || this.simulating()) {
          return;
        }
        this.simulating.set(true);
        this.orderService.simulatePayment(payment.merchant_reference).pipe(finalize(() => this.simulating.set(false))).subscribe({
          // Reload the order quietly: the page then shows it as paid
          next: () => this.orderService.get(order.id).subscribe((fresh) => this.applyOrder(fresh)),
          error: (err) => showToast("error", apiErrorMessage(err))
        });
      }
      cancelOrder() {
        const order = this.order();
        if (!order || !order.can_cancel || this.cancelling()) {
          return;
        }
        import_sweetalert24.default.fire({
          title: "Cancel this order?",
          text: `Order ${order.order_number} will be cancelled.`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Yes, cancel it",
          cancelButtonText: "Keep my order"
        }).then((result) => {
          if (!result.isConfirmed) {
            return;
          }
          this.cancelling.set(true);
          this.orderService.cancel(order.id).pipe(finalize(() => this.cancelling.set(false))).subscribe({
            next: (updated) => {
              this.applyOrder(updated);
              this.justPlaced.set(false);
              showToast("success", "Order cancelled");
            },
            error: (err) => {
              showToast("error", apiErrorMessage(err));
              this.load(order.id);
            }
          });
        });
      }
    };
    OrderDetail = __decorate([
      Component({
        selector: "app-order-detail",
        imports: [CurrencyPipe, DatePipe, RouterLink],
        template: order_detail_default,
        styles: [order_detail_default2]
      })
    ], OrderDetail);
  }
});

// angular:jit:template:src\app\account\account.html
var account_default;
var init_account = __esm({
  "angular:jit:template:src\\app\\account\\account.html"() {
    account_default = `<main class="account-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <header class="account-heading">\r
    <p class="eyebrow">Your account</p>\r
    <h1>Account overview</h1>\r
    <p>Manage your personal information, orders, and delivery addresses.</p>\r
  </header>\r
\r
  @if (auth.user(); as user) {\r
    <section class="profile-card" aria-labelledby="profile-title">\r
      <div class="profile-avatar" aria-hidden="true">\r
        {{ user.name.charAt(0).toUpperCase() }}\r
      </div>\r
      <div class="profile-content">\r
        <div class="profile-heading">\r
          <div>\r
            <p class="eyebrow">Personal information</p>\r
            <h2 id="profile-title">{{ user.name }}</h2>\r
          </div>\r
          @if (!editing()) {\r
            <button type="button" class="edit-button" (click)="startEditing()">\r
              <i class="bi bi-pencil" aria-hidden="true"></i>\r
              Edit details\r
            </button>\r
          }\r
        </div>\r
\r
        @if (editing()) {\r
          <form class="profile-form" [formGroup]="form" (ngSubmit)="saveProfile()" novalidate>\r
            @if (formError()) {\r
              <p class="form-error" role="alert">{{ formError() }}</p>\r
            }\r
\r
            <div class="form-field">\r
              <label for="profile-name">Full name</label>\r
              <input id="profile-name" type="text" formControlName="name" autocomplete="name" />\r
              @if (form.controls.name.touched && form.controls.name.hasError('required')) {\r
                <small class="field-error">Name is required.</small>\r
              } @else if (form.controls.name.touched && form.controls.name.hasError('maxlength')) {\r
                <small class="field-error">Name must be 255 characters or fewer.</small>\r
              } @else if (serverError('name')) {\r
                <small class="field-error">{{ serverError('name') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-field">\r
              <label for="profile-email">Email address</label>\r
              <input id="profile-email" type="email" formControlName="email" autocomplete="email" />\r
              @if (form.controls.email.touched && form.controls.email.hasError('required')) {\r
                <small class="field-error">Email address is required.</small>\r
              } @else if (form.controls.email.touched && form.controls.email.hasError('email')) {\r
                <small class="field-error">Enter a valid email address.</small>\r
              } @else if (form.controls.email.touched && form.controls.email.hasError('maxlength')) {\r
                <small class="field-error">Email address must be 255 characters or fewer.</small>\r
              } @else if (serverError('email')) {\r
                <small class="field-error">{{ serverError('email') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-field">\r
              <label for="profile-phone">Phone number <span>(optional)</span></label>\r
              <input id="profile-phone" type="tel" formControlName="phone" autocomplete="tel" />\r
              @if (form.controls.phone.touched && form.controls.phone.hasError('pattern')) {\r
                <small class="field-error">Enter a valid phone number.</small>\r
              } @else if (serverError('phone')) {\r
                <small class="field-error">{{ serverError('phone') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-actions">\r
              <button type="button" class="cancel-button" [disabled]="saving()" (click)="cancelEditing()">\r
                Cancel\r
              </button>\r
              <button type="submit" class="save-button" [disabled]="saving()">\r
                {{ saving() ? 'Saving...' : 'Save changes' }}\r
              </button>\r
            </div>\r
          </form>\r
        } @else {\r
          <dl class="profile-details">\r
            <div>\r
              <dt>Email address</dt>\r
              <dd>{{ user.email }}</dd>\r
            </div>\r
            <div>\r
              <dt>Phone number</dt>\r
              <dd>{{ user.phone || 'Not added yet' }}</dd>\r
            </div>\r
          </dl>\r
        }\r
      </div>\r
    </section>\r
\r
    <section class="account-section" aria-labelledby="account-links-title">\r
      <div class="section-heading">\r
        <div>\r
          <p class="eyebrow">Quick access</p>\r
          <h2 id="account-links-title">Your shopping information</h2>\r
        </div>\r
      </div>\r
\r
      <div class="account-links">\r
        <a routerLink="/orders" class="account-link-card">\r
          <span class="account-link-icon"><i class="bi bi-receipt"></i></span>\r
          <span class="account-link-copy">\r
            <strong>Order history</strong>\r
            <small>View orders, payment status, and delivery progress.</small>\r
          </span>\r
          <i class="bi bi-arrow-right account-link-arrow" aria-hidden="true"></i>\r
        </a>\r
\r
        <a routerLink="/account/addresses" class="account-link-card">\r
          <span class="account-link-icon"><i class="bi bi-geo-alt"></i></span>\r
          <span class="account-link-copy">\r
            <strong>Delivery addresses</strong>\r
            <small>Manage saved locations and your default address.</small>\r
          </span>\r
          <i class="bi bi-arrow-right account-link-arrow" aria-hidden="true"></i>\r
        </a>\r
      </div>\r
    </section>\r
  } @else if (loading()) {\r
    <p class="account-state" role="status">Loading your account...</p>\r
  } @else {\r
    <section class="account-state" role="alert">\r
      <i class="bi bi-person-exclamation" aria-hidden="true"></i>\r
      <h2>We couldn't load your account</h2>\r
      <p>{{ loadError() || 'Please try again.' }}</p>\r
      <button type="button" class="retry-button" (click)="loadProfile()">Try again</button>\r
    </section>\r
  }\r
</main>\r
`;
  }
});

// angular:jit:style:src\app\account\account.css
var account_default2;
var init_account2 = __esm({
  "angular:jit:style:src\\app\\account\\account.css"() {
    account_default2 = "/* src/app/account/account.css */\n.account-page {\n  max-width: 1000px;\n  min-height: 60vh;\n}\n.account-heading {\n  margin-bottom: 1.75rem;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\n.account-heading h1,\n.section-heading h2 {\n  color: var(--ink);\n  font-family: var(--font-display);\n  margin: 0;\n}\n.account-heading h1 {\n  font-size: clamp(2rem, 4vw, 2.8rem);\n}\n.account-heading > p:last-child {\n  color: var(--muted);\n  margin: 0.5rem 0 0;\n}\n.profile-card {\n  align-items: flex-start;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n  display: flex;\n  gap: 1.25rem;\n  padding: clamp(1.25rem, 3vw, 2rem);\n}\n.profile-avatar {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 3.5rem;\n  font-size: 1.35rem;\n  font-weight: 700;\n  height: 3.5rem;\n  justify-content: center;\n}\n.profile-content {\n  flex: 1;\n  min-width: 0;\n}\n.profile-heading {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  justify-content: space-between;\n}\n.profile-heading h2 {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n  margin: 0;\n}\n.edit-button {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.45rem;\n  padding: 0.6rem 0.8rem;\n}\n.edit-button:hover {\n  color: var(--accent-dark);\n  border-color: var(--accent);\n}\n.profile-form {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin-top: 1.25rem;\n  padding-top: 1.1rem;\n}\n.form-field {\n  display: grid;\n  gap: 0.4rem;\n}\n.form-field label {\n  color: var(--ink);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.form-field label span {\n  color: var(--muted);\n  font-weight: 400;\n}\n.form-field input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  font: inherit;\n  font-size: 0.9rem;\n  min-height: 2.75rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.field-error,\n.form-error {\n  color: #b42318;\n  font-size: 0.78rem;\n  margin: 0;\n}\n.form-error {\n  grid-column: 1 / -1;\n}\n.form-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.65rem;\n  grid-column: 1 / -1;\n  justify-content: flex-end;\n}\n.form-actions button {\n  border: 1px solid transparent;\n  border-radius: var(--radius-control);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  min-height: 2.5rem;\n  padding: 0.55rem 0.9rem;\n}\n.form-actions button:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n.cancel-button {\n  background: var(--surface);\n  border-color: var(--line) !important;\n  color: var(--ink);\n}\n.save-button {\n  background: var(--ink);\n  color: #fff;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.profile-details {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem 2rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin: 1.25rem 0 0;\n  padding-top: 1.1rem;\n}\n.profile-details dt {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  margin-bottom: 0.25rem;\n  text-transform: uppercase;\n}\n.profile-details dd {\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.account-section {\n  margin-top: 2.5rem;\n}\n.section-heading {\n  margin-bottom: 1rem;\n}\n.section-heading h2 {\n  font-family: var(--font-body);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.account-links {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.account-link-card {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--ink);\n  display: flex;\n  gap: 1rem;\n  min-height: 116px;\n  padding: 1.25rem;\n  text-decoration: none;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.account-link-card:hover {\n  border-color: var(--accent);\n  box-shadow: var(--shadow-card);\n  color: var(--ink);\n  transform: translateY(-2px);\n}\n.account-link-icon {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 2.75rem;\n  font-size: 1.1rem;\n  height: 2.75rem;\n  justify-content: center;\n}\n.account-link-copy {\n  display: grid;\n  flex: 1;\n  gap: 0.3rem;\n}\n.account-link-copy strong {\n  font-size: 0.92rem;\n}\n.account-link-copy small {\n  color: var(--muted);\n  font-size: 0.78rem;\n  line-height: 1.5;\n}\n.account-link-arrow {\n  color: var(--muted);\n}\n.account-state {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--muted);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2rem 1.5rem;\n  text-align: center;\n}\n.account-state > i {\n  color: var(--accent);\n  font-size: 1.75rem;\n  margin-bottom: 0.75rem;\n}\n.account-state h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.account-state p {\n  font-size: 0.85rem;\n}\n.retry-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.retry-button:hover {\n  background: var(--accent);\n}\n@media (max-width: 640px) {\n  .profile-card {\n    flex-direction: column;\n  }\n  .profile-details,\n  .account-links,\n  .profile-form {\n    grid-template-columns: 1fr;\n  }\n  .profile-heading {\n    align-items: center;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=account.css.map */\n";
  }
});

// src/app/account/account.ts
var Account;
var init_account3 = __esm({
  "src/app/account/account.ts"() {
    "use strict";
    init_tslib_es6();
    init_account();
    init_account2();
    init_core();
    init_http();
    init_forms();
    init_common();
    init_router();
    init_esm();
    init_auth_service();
    init_api_error();
    init_toast();
    Account = class Account2 {
      auth = inject(AuthService);
      fb = inject(FormBuilder);
      location = inject(Location);
      router = inject(Router);
      loading = signal(false);
      loadError = signal("");
      editing = signal(false);
      saving = signal(false);
      formError = signal("");
      serverErrors = signal({});
      form = this.fb.nonNullable.group({
        name: ["", [Validators.required, Validators.maxLength(255)]],
        email: ["", [Validators.required, Validators.email, Validators.maxLength(255)]],
        phone: ["", [Validators.pattern(/^\+?[0-9 \-]{8,20}$/)]]
      });
      ngOnInit() {
        if (!this.auth.user()) {
          this.loadProfile();
        }
      }
      loadProfile() {
        this.loading.set(true);
        this.loadError.set("");
        this.auth.loadCurrentUser().pipe(finalize(() => this.loading.set(false))).subscribe({
          error: (err) => this.loadError.set(apiErrorMessage(err))
        });
      }
      goBack() {
        const navigationId = history.state?.navigationId;
        if (typeof navigationId === "number" && navigationId > 1) {
          this.location.back();
          return;
        }
        this.router.navigateByUrl("/");
      }
      startEditing() {
        const user = this.auth.user();
        if (!user) {
          return;
        }
        this.form.reset({
          name: user.name,
          email: user.email,
          phone: user.phone ?? ""
        });
        this.clearFormErrors();
        this.editing.set(true);
      }
      cancelEditing() {
        this.editing.set(false);
        this.clearFormErrors();
      }
      saveProfile() {
        if (this.form.invalid) {
          this.form.markAllAsTouched();
          return;
        }
        this.saving.set(true);
        this.clearFormErrors();
        const value = this.form.getRawValue();
        this.auth.updateProfile({
          name: value.name.trim(),
          email: value.email.trim(),
          phone: value.phone.trim() || null
        }).pipe(finalize(() => this.saving.set(false))).subscribe({
          next: () => {
            this.editing.set(false);
            showToast("success", "Account details updated");
          },
          error: (err) => this.handleUpdateError(err)
        });
      }
      serverError(field) {
        return this.serverErrors()[field]?.[0] ?? "";
      }
      handleUpdateError(err) {
        if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
          this.serverErrors.set(err.error.errors);
        } else {
          this.formError.set(apiErrorMessage(err));
        }
      }
      clearFormErrors() {
        this.formError.set("");
        this.serverErrors.set({});
      }
    };
    Account = __decorate([
      Component({
        selector: "app-account",
        imports: [ReactiveFormsModule, RouterLink],
        template: account_default,
        styles: [account_default2]
      })
    ], Account);
  }
});

// src/app/app.routes.ts
var routes;
var init_app_routes = __esm({
  "src/app/app.routes.ts"() {
    "use strict";
    init_cart3();
    init_home3();
    init_contact3();
    init_product_page3();
    init_product_detail3();
    init_login3();
    init_register3();
    init_addresses3();
    init_auth_guard();
    init_checkout3();
    init_orders3();
    init_order_detail3();
    init_account3();
    routes = [
      { path: "cart", component: cart },
      { path: "", component: Home },
      { path: "contact", component: Contact },
      { path: "product-page", component: ProductPage },
      { path: "product/:slug", component: ProductDetail },
      { path: "login", component: Login },
      { path: "register", component: Register },
      { path: "account", component: Account, canActivate: [authGuard] },
      { path: "account/addresses", component: Addresses, canActivate: [authGuard] },
      { path: "checkout", component: Checkout, canActivate: [authGuard] },
      { path: "orders", component: Orders, canActivate: [authGuard] },
      { path: "orders/:id", component: OrderDetail, canActivate: [authGuard] },
      {
        path: "admin",
        loadChildren: () => import("./chunk-DR3CXASO.js").then((m) => m.ADMIN_ROUTES)
      }
    ];
  }
});

// src/app/order-flow.spec.ts
var require_order_flow_spec = __commonJS({
  "src/app/order-flow.spec.ts"(exports) {
    init_testing();
    init_core();
    init_router();
    init_testing3();
    init_router();
    init_esm();
    init_app_routes();
    init_address_service();
    init_auth_service();
    init_cart_store_service();
    init_delivery_service();
    init_order_service();
    init_payment_service();
    init_catalog_service();
    init_checkout3();
    init_order_detail3();
    init_orders3();
    init_product_page3();
    describe("checkout order navigation", () => {
      const address = {
        id: 8,
        label: "Home",
        recipient_name: "Test Customer",
        phone: "012 345 678",
        province: "Phnom Penh",
        district: null,
        address_line: "12 Sample Street",
        is_default: true
      };
      const order = {
        id: 52,
        order_number: "ORD-TEST-52",
        status: "pending",
        payment_method: "cod",
        payment_status: "pending",
        payment_expires_at: null,
        can_cancel: true,
        subtotal: 20,
        delivery_fee: 2,
        discount_total: 0,
        total: 22,
        shipping: {
          name: address.recipient_name,
          phone: address.phone,
          province: address.province,
          district: address.district,
          address_line: address.address_line,
          zone: null
        },
        customer_note: null,
        created_at: "2026-12-01T10:00:00Z",
        items: [
          {
            id: 1,
            product_id: 10,
            product_name: "Test item",
            product_sku: null,
            unit_price: 20,
            quantity: 1,
            line_total: 20
          }
        ],
        status_history: [],
        payments: []
      };
      const checkoutResponse = {
        message: "Order placed",
        data: order
      };
      const testUser = {
        id: 999,
        name: "Test Customer",
        email: "test@example.com",
        phone: null,
        avatar: null,
        language: "en",
        is_active: true
      };
      let router;
      beforeEach(() => {
        const cart3 = {
          refresh: () => of(void 0),
          hasIssues: () => false,
          lines: () => [
            {
              id: 1,
              product: { name: "Test item" },
              quantity: 1,
              line_total: 20
            }
          ]
        };
        TestBed.configureTestingModule({
          providers: [
            provideRouter(routes),
            {
              provide: AuthService,
              useValue: {
                isLoggedIn: () => true,
                user: signal(testUser),
                loadCurrentUser: () => of({ user: testUser, roles: ["customer"], permissions: [] })
              }
            },
            { provide: CartStore, useValue: cart3 },
            { provide: AddressService, useValue: { list: () => of([address]) } },
            {
              provide: DeliveryService,
              useValue: {
                getQuote: () => of({
                  address_id: address.id,
                  province: address.province,
                  subtotal: 20,
                  delivery: {
                    zone_id: 1,
                    zone: "Central",
                    fee: 2,
                    standard_fee: 2,
                    free_delivery_min: null,
                    is_free: false,
                    amount_to_free_delivery: null
                  },
                  total: 22
                })
              }
            },
            {
              provide: PaymentService,
              useValue: { getMethods: () => of({ sandbox: false, methods: ["cod"] }) }
            },
            {
              provide: CatalogService,
              useValue: {
                getCategories: () => of([]),
                getProducts: () => of({
                  data: [],
                  meta: { current_page: 1, last_page: 1, per_page: 12, total: 0 }
                })
              }
            },
            {
              provide: OrderService,
              useValue: {
                newIdempotencyKey: () => "route-test-key",
                checkout: () => of(checkoutResponse),
                get: () => of(order),
                list: () => of({
                  data: [order],
                  meta: { current_page: 1, last_page: 1, per_page: 10, total: 1 }
                })
              }
            }
          ]
        });
        router = TestBed.inject(Router);
      });
      it("routes from checkout to the new order and prevents the all-orders back-button loop", () => __async(null, null, function* () {
        const harness = yield RouterTestingHarness.create();
        const checkout = yield harness.navigateByUrl("/checkout", Checkout);
        harness.detectChanges();
        expect(harness.routeNativeElement?.querySelector(".place-button")?.hasAttribute("disabled")).toBeFalse();
        harness.routeNativeElement?.querySelector(".place-button")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/orders/52?placed=1");
        expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(OrderDetail));
        expect(harness.routeNativeElement?.querySelector(".thanks-banner")?.textContent).toContain("Your order has been placed");
        harness.routeNativeElement?.querySelector(".back-link")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/orders");
        expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(Orders));
        expect(harness.routeNativeElement?.querySelector(".order-card")?.textContent).toContain(order.order_number);
        harness.routeNativeElement?.querySelector(".back-button")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/product-page");
        expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(ProductPage));
        expect(checkout).toBeTruthy();
      }));
      it("prevents the same loop when opening an order from order history", () => __async(null, null, function* () {
        const harness = yield RouterTestingHarness.create();
        yield harness.navigateByUrl("/orders", Orders);
        harness.routeNativeElement?.querySelector(".order-card")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/orders/52");
        expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(OrderDetail));
        harness.routeNativeElement?.querySelector(".back-link")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/orders");
        harness.routeNativeElement?.querySelector(".back-button")?.click();
        yield harness.fixture.whenStable();
        harness.detectChanges();
        expect(router.url).toBe("/product-page");
        expect(harness.routeDebugElement?.componentInstance).toEqual(jasmine.any(ProductPage));
      }));
    });
  }
});
export default require_order_flow_spec();
/*! Bundled license information:

@angular/router/fesm2022/testing.mjs:
@angular/core/fesm2022/rxjs-interop.mjs:
  (**
   * @license Angular v20.1.2
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=spec-order-flow.spec.js.map
