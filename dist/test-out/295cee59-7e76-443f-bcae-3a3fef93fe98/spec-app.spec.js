import {
  init_rxjs_interop,
  toSignal
} from "./chunk-XJIQOA7F.js";
import {
  FormsModule,
  init_forms
} from "./chunk-YO6ZHKD7.js";
import {
  TestBed,
  init_testing
} from "./chunk-MI7GFPU4.js";
import {
  CartStore,
  init_cart_store_service
} from "./chunk-BCWRS2DH.js";
import {
  AuthService,
  init_auth_service
} from "./chunk-DRWLM7X6.js";
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterModule,
  RouterOutlet,
  init_router
} from "./chunk-ZMY5RSCM.js";
import "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import {
  Component,
  __decorate,
  computed,
  filter,
  init_core,
  init_esm,
  init_tslib_es6,
  inject,
  map
} from "./chunk-ZHB7FYOT.js";
import {
  __async,
  __commonJS,
  __esm
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\app.html
var app_default;
var init_app = __esm({
  "angular:jit:template:src\\app\\app.html"() {
    app_default = "@if (!isAdminArea()) {\r\n  <app-navbar></app-navbar>\r\n}\r\n<router-outlet />\r\n@if (!isAdminArea()) {\r\n  <app-footer></app-footer>\r\n}";
  }
});

// angular:jit:style:src\app\app.css
var app_default2;
var init_app2 = __esm({
  "angular:jit:style:src\\app\\app.css"() {
    app_default2 = "/* src/app/app.css */\napp-root {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\nrouter-outlet {\n  display: block;\n}\n/*# sourceMappingURL=app.css.map */\n";
  }
});

// angular:jit:template:src\app\footer\footer.html
var footer_default;
var init_footer = __esm({
  "angular:jit:template:src\\app\\footer\\footer.html"() {
    footer_default = '<footer class="footer">\r\n  <div class="container">\r\n    <div class="footer-main">\r\n      <div class="footer-brand">\r\n        <a routerLink="/" class="footer-logo">Scott Shop<span>.</span></a>\r\n        <p>Thoughtful finds for everyday living.</p>\r\n      </div>\r\n\r\n      <nav class="footer-links" aria-label="Shop">\r\n        <h2>Explore</h2>\r\n        <a routerLink="/">Home</a>\r\n        <a routerLink="/product-page">All products</a>\r\n        <a routerLink="/cart">Shopping cart</a>\r\n      </nav>\r\n\r\n      <nav class="footer-links" aria-label="Customer support">\r\n        <h2>Need help?</h2>\r\n        <a routerLink="/contact">Contact us</a>\r\n        <a routerLink="/orders">Your orders</a>\r\n        <a routerLink="/account/addresses">Saved addresses</a>\r\n      </nav>\r\n\r\n      <div class="footer-contact">\r\n        <h2>Here to help</h2>\r\n        <p>Questions about a product or order? Get in touch with our team.</p>\r\n        <a routerLink="/contact" class="footer-contact-link">\r\n          Visit contact page <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class="footer-bottom">\r\n      <p>&copy; {{ currentYear }} Scott Shop. All rights reserved.</p>\r\n    </div>\r\n  </div>\r\n</footer>\r\n';
  }
});

// angular:jit:style:src\app\footer\footer.css
var footer_default2;
var init_footer2 = __esm({
  "angular:jit:style:src\\app\\footer\\footer.css"() {
    footer_default2 = "/* src/app/footer/footer.css */\n.footer {\n  background: var(--ink);\n  color: white;\n  margin-top: 4rem;\n  padding: 3.5rem 0 1.25rem;\n}\n.footer-main {\n  display: grid;\n  gap: 2rem;\n  grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));\n  padding-bottom: 2.5rem;\n}\n.footer-logo {\n  color: white;\n  font-family: var(--font-display);\n  font-size: 1.6rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.footer-logo span {\n  color: var(--accent);\n}\n.footer-brand p,\n.footer-contact p {\n  color: #c1c8d3;\n  font-size: 0.88rem;\n  line-height: 1.7;\n  margin: 0.75rem 0 0;\n  max-width: 290px;\n}\n.footer-links,\n.footer-contact {\n  align-content: start;\n  display: grid;\n  gap: 0.7rem;\n}\n.footer-links h2,\n.footer-contact h2 {\n  color: white;\n  font-family: var(--font-body);\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  margin: 0 0 0.35rem;\n  text-transform: uppercase;\n}\n.footer-links a,\n.footer-contact-link {\n  color: #c1c8d3;\n  font-size: 0.85rem;\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.footer-links a:hover,\n.footer-contact-link:hover {\n  color: white;\n}\n.footer-contact p {\n  margin: 0;\n}\n.footer-contact-link {\n  align-items: center;\n  color: #ffc6b8;\n  display: inline-flex;\n  gap: 0.4rem;\n  font-weight: 700;\n  margin-top: 0.2rem;\n}\n.footer-bottom {\n  border-top: 1px solid rgb(255 255 255 / 0.16);\n  color: #c1c8d3;\n  font-size: 0.78rem;\n  padding-top: 1.25rem;\n  text-align: center;\n}\n.footer-bottom p {\n  margin: 0;\n}\n@media (max-width: 767px) {\n  .footer-main {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 2rem 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .footer {\n    padding-top: 2.5rem;\n  }\n  .footer-main {\n    grid-template-columns: 1fr;\n    gap: 1.75rem;\n  }\n}\n/*# sourceMappingURL=footer.css.map */\n";
  }
});

// src/app/footer/footer.ts
var Footer;
var init_footer3 = __esm({
  "src/app/footer/footer.ts"() {
    "use strict";
    init_tslib_es6();
    init_footer();
    init_footer2();
    init_core();
    init_router();
    Footer = class Footer2 {
      currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    };
    Footer = __decorate([
      Component({
        selector: "app-footer",
        imports: [RouterLink],
        template: footer_default,
        styles: [footer_default2]
      })
    ], Footer);
  }
});

// angular:jit:template:src\app\navbar\navbar.html
var navbar_default;
var init_navbar = __esm({
  "angular:jit:template:src\\app\\navbar\\navbar.html"() {
    navbar_default = `<nav class="navbar navbar-expand-lg shop-nav">\r
  <div class="container">\r
    <a class="navbar-brand" routerLink="/">\r
      <span class="brand-mark">S</span>\r
      <span>Scott Shop<span class="brand-dot">.</span></span>\r
    </a>\r
    <button\r
      class="navbar-toggler"\r
      type="button"\r
      data-bs-toggle="collapse"\r
      data-bs-target="#navbarContent"\r
      aria-controls="navbarContent"\r
      aria-label="Toggle navigation"\r
    >\r
      <span class="navbar-toggler-icon"></span>\r
    </button>\r
    <div class="collapse navbar-collapse" id="navbarContent">\r
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0">\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/">Home</a>\r
        </li>\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/product-page">Products</a>\r
        </li>\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/contact">Contact</a>\r
        </li>\r
      </ul>\r
      <form\r
        class="nav-actions d-flex align-items-center"\r
        (submit)="$event.preventDefault()"\r
      >\r
        <label class="search-box">\r
          <i class="bi bi-search" aria-hidden="true"></i>\r
          <input\r
            type="search"\r
            [ngModel]="searchTerm"\r
            (ngModelChange)="search($event)"\r
            name="search"\r
            placeholder="Search products..."\r
            aria-label="Search products"\r
          />\r
          @if (searchTerm) {\r
          <button\r
            type="button"\r
            class="clear-search"\r
            (click)="search('')"\r
            aria-label="Clear search"\r
          >\r
            <i class="bi bi-x"></i>\r
          </button>\r
          }\r
        </label>\r
        <a routerLink="/cart" class="cart-button">\r
          <i class="bi bi-bag me-2"></i>Cart\r
          <span class="cart-count">{{ cartCount() }}</span>\r
        </a>\r
      </form>\r
      <div class="auth-actions">\r
        @if (auth.isLoggedIn()) {\r
        <a\r
          routerLink="/account"\r
          routerLinkActive="active"\r
          class="auth-button account-button"\r
        >\r
          @if (auth.user(); as user) {\r
            @if (user.avatar) {\r
              <img class="account-avatar" [src]="user.avatar" [alt]="user.name" />\r
            } @else {\r
              <i class="bi bi-person-circle account-icon" aria-hidden="true"></i>\r
            }\r
            <span>{{ user.name }}</span>\r
          } @else {\r
            <i class="bi bi-person-circle account-icon" aria-hidden="true"></i>\r
            <span>Account</span>\r
          }\r
        </a>\r
        @if (auth.isStaff()) {\r
          <a routerLink="/admin" class="auth-button">Admin</a>\r
        }\r
        <button type="button" class="auth-button" (click)="logout()">\r
          Logout\r
        </button>\r
        } @else {\r
        <a routerLink="/login" class="auth-button">Login</a>\r
        <a routerLink="/register" class="auth-button auth-button-primary"\r
          >Register</a\r
        >\r
        }\r
      </div>\r
    </div>\r
  </div>\r
</nav>\r
`;
  }
});

// angular:jit:style:src\app\navbar\navbar.css
var navbar_default2;
var init_navbar2 = __esm({
  "angular:jit:style:src\\app\\navbar\\navbar.css"() {
    navbar_default2 = "/* src/app/navbar/navbar.css */\n.shop-nav {\n  position: sticky;\n  top: 0;\n  z-index: 1030;\n  min-height: 78px;\n  background: rgba(255, 255, 255, 0.94);\n  border-bottom: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  animation: nav-drop 0.55s ease-out both;\n  transition: box-shadow 0.25s ease, background 0.25s ease;\n}\n.shop-nav:hover {\n  background: rgba(255, 255, 255, 0.98);\n  box-shadow: 0 8px 24px rgb(23 32 51 / 0.06);\n}\n@keyframes nav-drop {\n  from {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.nav-link {\n  color: var(--muted);\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n}\n.navbar-brand {\n  align-items: center;\n  display: flex;\n  font-family: var(--font-display);\n  font-size: 1.65rem;\n  font-weight: 700;\n  gap: 0.55rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.navbar-brand:hover {\n  color: var(--accent);\n  transform: translateY(-1px);\n}\n.brand-mark {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 12px 12px 12px 3px;\n  color: white;\n  display: inline-flex;\n  font-family: var(--font-body);\n  font-size: 1rem;\n  height: 34px;\n  justify-content: center;\n  width: 34px;\n}\n.brand-dot {\n  color: var(--accent);\n}\n.menu-link {\n  border-radius: 8px;\n  padding: 0.55rem 1rem !important;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.menu-link:hover {\n  background: #fff0ec;\n  color: var(--accent) !important;\n}\n.nav-actions {\n  flex: 1;\n  gap: 0.7rem;\n  justify-content: flex-end;\n}\n.search-box {\n  align-items: center;\n  background: #f7f5f0;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  color: var(--muted);\n  display: flex;\n  flex: 1;\n  max-width: 290px;\n  min-width: 190px;\n  padding: 0.55rem 0.9rem;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.search-box:focus-within {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.search-box input {\n  background: transparent;\n  border: 0;\n  color: var(--ink);\n  font-size: 0.78rem;\n  margin-left: 0.55rem;\n  min-width: 0;\n  outline: 0;\n  width: 100%;\n}\n.search-box input::placeholder {\n  color: #9299a5;\n}\n.search-box input::-webkit-search-cancel-button,\n.search-box input::-webkit-search-decoration {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.search-box input::-ms-clear {\n  display: none;\n}\n.clear-search {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  padding: 0;\n}\n.cart-button {\n  align-items: center;\n  background: var(--ink);\n  border-radius: 999px;\n  color: white;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 600;\n  padding: 0.65rem 0.9rem 0.65rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.cart-button:hover {\n  background: var(--accent);\n  box-shadow: 0 6px 14px rgb(231 111 81 / 0.25);\n  color: white;\n}\n.cart-count {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 50%;\n  display: inline-flex;\n  font-size: 0.7rem;\n  height: 22px;\n  justify-content: center;\n  margin-left: 0.45rem;\n  width: 22px;\n}\n@media (max-width: 991px) {\n  .nav-actions {\n    align-items: stretch !important;\n    flex-direction: column;\n    margin-bottom: 0.75rem;\n  }\n  .search-box {\n    max-width: none;\n    width: 100%;\n  }\n  .cart-button {\n    justify-content: center;\n  }\n}\n.auth-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-left: 0.75rem;\n}\n.auth-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.85rem;\n  text-decoration: none;\n}\n.account-button {\n  align-items: center;\n  display: inline-flex;\n  gap: 0.4rem;\n  max-width: 190px;\n}\n.account-button > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.account-avatar {\n  border-radius: 50%;\n  flex: 0 0 1.35rem;\n  height: 1.35rem;\n  object-fit: cover;\n  width: 1.35rem;\n}\n.account-icon {\n  font-size: 1rem;\n}\n.auth-button:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button.active {\n  background: #fff0ec;\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button-primary {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.auth-button-primary:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n/*# sourceMappingURL=navbar.css.map */\n";
  }
});

// src/app/navbar/navbar.ts
var Navbar;
var init_navbar3 = __esm({
  "src/app/navbar/navbar.ts"() {
    "use strict";
    init_tslib_es6();
    init_navbar();
    init_navbar2();
    init_core();
    init_router();
    init_forms();
    init_cart_store_service();
    init_auth_service();
    Navbar = class Navbar2 {
      cartStore = inject(CartStore);
      router = inject(Router);
      route = inject(ActivatedRoute);
      auth = inject(AuthService);
      cartCount = computed(() => this.cartStore.itemsCount());
      searchTerm = "";
      constructor() {
        this.route.queryParamMap.subscribe((params) => {
          this.searchTerm = params.get("search") ?? "";
        });
      }
      search(term) {
        this.searchTerm = term;
        this.router.navigate(["/product-page"], {
          queryParams: term.trim() ? { search: term.trim() } : {}
        });
      }
      // Sign out, then show the empty visitor cart and go back to the home page
      logout() {
        const finish = () => {
          this.cartStore.reset();
          this.router.navigateByUrl("/");
        };
        this.auth.logout().subscribe({ next: finish, error: finish });
      }
      static ctorParameters = () => [];
    };
    Navbar = __decorate([
      Component({
        selector: "app-navbar",
        standalone: true,
        imports: [RouterModule, FormsModule],
        template: navbar_default,
        styles: [navbar_default2]
      })
    ], Navbar);
  }
});

// src/app/app.ts
var App;
var init_app3 = __esm({
  "src/app/app.ts"() {
    "use strict";
    init_tslib_es6();
    init_app();
    init_app2();
    init_core();
    init_rxjs_interop();
    init_router();
    init_esm();
    init_footer3();
    init_navbar3();
    init_auth_service();
    init_cart_store_service();
    App = class App2 {
      title = "ng_web";
      auth = inject(AuthService);
      cartStore = inject(CartStore);
      router = inject(Router);
      // True while the address starts with /admin: the admin area has its own layout
      isAdminArea = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects.startsWith("/admin"))), { initialValue: this.router.url.startsWith("/admin") });
      ngOnInit() {
        localStorage.removeItem("myCart");
        localStorage.removeItem("products");
        if (this.auth.isLoggedIn()) {
          this.auth.loadCurrentUser().subscribe({ error: () => {
          } });
        }
        this.cartStore.refresh().subscribe();
      }
    };
    App = __decorate([
      Component({
        selector: "app-root",
        imports: [Footer, RouterOutlet, Navbar],
        template: app_default,
        styles: [app_default2]
      })
    ], App);
  }
});

// src/app/app.spec.ts
var require_app_spec = __commonJS({
  "src/app/app.spec.ts"(exports) {
    init_testing();
    init_app3();
    describe("App", () => {
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [App]
        }).compileComponents();
      }));
      it("should create the app", () => {
        const fixture = TestBed.createComponent(App);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
      });
      it("should render title", () => {
        const fixture = TestBed.createComponent(App);
        fixture.detectChanges();
        const compiled = fixture.nativeElement;
        expect(compiled.querySelector("h1")?.textContent).toContain("Hello, ng_web");
      });
    });
  }
});
export default require_app_spec();
//# sourceMappingURL=spec-app.spec.js.map
