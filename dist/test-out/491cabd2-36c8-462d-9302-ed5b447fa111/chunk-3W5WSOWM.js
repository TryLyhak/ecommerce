import {
  CartStore,
  init_cart_store_service
} from "./chunk-RTEPISTF.js";
import {
  AuthService,
  init_auth_service
} from "./chunk-WBYCJBR7.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  init_router
} from "./chunk-B46AYEFA.js";
import "./chunk-CJNXAFKA.js";
import "./chunk-PO3EUTTP.js";
import {
  Component,
  __decorate,
  computed,
  init_core,
  init_tslib_es6,
  inject
} from "./chunk-MNWI47MZ.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// angular:jit:template:src\app\admin\admin-layout\admin-layout.html
var admin_layout_default;
var init_admin_layout = __esm({
  "angular:jit:template:src\\app\\admin\\admin-layout\\admin-layout.html"() {
    admin_layout_default = `<div class="admin-shell">\r
  <aside class="admin-sidebar">\r
    <a routerLink="/admin" class="admin-brand">Scott. <small>Admin</small></a>\r
\r
    <nav class="admin-menu">\r
      @for (item of visibleMenu(); track item.path) {\r
        @if (item.ready) {\r
          <a\r
            [routerLink]="item.path"\r
            routerLinkActive="active"\r
            [routerLinkActiveOptions]="{ exact: item.exact }"\r
            class="menu-link"\r
          >\r
            <i class="bi {{ item.icon }}"></i> {{ item.label }}\r
          </a>\r
        } @else {\r
          <span class="menu-link disabled">\r
            <i class="bi {{ item.icon }}"></i> {{ item.label }} <em>Soon</em>\r
          </span>\r
        }\r
      }\r
    </nav>\r
\r
    <div class="sidebar-footer">\r
      <a routerLink="/" class="menu-link"><i class="bi bi-shop"></i> Back to shop</a>\r
      <button type="button" class="menu-link logout" (click)="logout()">\r
        <i class="bi bi-box-arrow-right"></i> Logout\r
      </button>\r
    </div>\r
  </aside>\r
\r
  <section class="admin-content">\r
    <header class="admin-topbar">\r
      <span class="topbar-name">{{ auth.user()?.name ?? 'Staff' }}</span>\r
      <small class="topbar-role">{{ roleLabel() }}</small>\r
    </header>\r
\r
    <main class="admin-main">\r
      <router-outlet />\r
    </main>\r
  </section>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\admin-layout\admin-layout.css
var admin_layout_default2;
var init_admin_layout2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-layout\\admin-layout.css"() {
    admin_layout_default2 = "/* src/app/admin/admin-layout/admin-layout.css */\n.admin-shell {\n  background: #f6f4ef;\n  display: grid;\n  grid-template-columns: 240px minmax(0, 1fr);\n  min-height: 100vh;\n}\n.admin-sidebar {\n  align-self: start;\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  height: 100vh;\n  overflow-y: auto;\n  padding: 1.5rem 1rem;\n  position: sticky;\n  top: 0;\n}\n.admin-brand {\n  color: white;\n  font-size: 1.3rem;\n  font-weight: 700;\n  padding: 0 0.6rem;\n  text-decoration: none;\n}\n.admin-brand small {\n  color: var(--accent);\n  font-size: 0.7rem;\n  letter-spacing: 0.08em;\n  margin-left: 0.3rem;\n  text-transform: uppercase;\n}\n.admin-menu {\n  display: flex;\n  flex-direction: column;\n  flex-grow: 1;\n  gap: 0.25rem;\n}\n.sidebar-footer {\n  border-top: 1px solid rgb(255 255 255 / 0.15);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-top: 1rem;\n}\n.menu-link {\n  align-items: center;\n  background: none;\n  border: 0;\n  border-radius: 8px;\n  color: rgb(255 255 255 / 0.8);\n  cursor: pointer;\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.6rem;\n  padding: 0.65rem 0.8rem;\n  text-align: left;\n  text-decoration: none;\n  width: 100%;\n}\n.menu-link:hover:not(.disabled),\n.menu-link.active {\n  background: rgb(255 255 255 / 0.12);\n  color: white;\n}\n.menu-link.disabled {\n  cursor: default;\n  opacity: 0.45;\n}\n.menu-link em {\n  background: rgb(255 255 255 / 0.15);\n  border-radius: 999px;\n  font-size: 0.6rem;\n  font-style: normal;\n  margin-left: auto;\n  padding: 0.1rem 0.45rem;\n  text-transform: uppercase;\n}\n.admin-content {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.admin-topbar {\n  align-items: baseline;\n  background: var(--surface);\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n  padding: 0.9rem 1.5rem;\n  position: sticky;\n  top: 0;\n  z-index: 1;\n}\n.topbar-name {\n  color: var(--ink);\n  font-size: 0.9rem;\n  font-weight: 700;\n}\n.topbar-role {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.admin-main {\n  flex-grow: 1;\n  padding: 1.75rem 1.5rem;\n}\n@media (max-width: 767px) {\n  .admin-shell {\n    grid-template-columns: 1fr;\n  }\n  .admin-sidebar {\n    gap: 0.75rem;\n    height: auto;\n    overflow: visible;\n    padding: 1rem;\n    position: static;\n  }\n  .admin-menu,\n  .sidebar-footer {\n    flex-direction: row;\n    flex-wrap: wrap;\n  }\n  .menu-link {\n    width: auto;\n  }\n}\n/*# sourceMappingURL=admin-layout.css.map */\n";
  }
});

// src/app/admin/admin-layout/admin-layout.ts
var ROLE_LABELS, AdminLayout;
var init_admin_layout3 = __esm({
  "src/app/admin/admin-layout/admin-layout.ts"() {
    init_tslib_es6();
    init_admin_layout();
    init_admin_layout2();
    init_core();
    init_router();
    init_auth_service();
    init_cart_store_service();
    ROLE_LABELS = {
      super_admin: "Super Administrator",
      store_manager: "Store Manager",
      product_manager: "Product Manager",
      order_staff: "Order Staff",
      customer_support: "Customer Support"
    };
    AdminLayout = class AdminLayout2 {
      auth = inject(AuthService);
      router = inject(Router);
      cartStore = inject(CartStore);
      // Every menu item. "ready" is false until its page is built in a later step.
      menu = [
        {
          label: "Dashboard",
          path: "/admin",
          icon: "bi-speedometer2",
          permission: null,
          exact: true,
          ready: true
        },
        {
          label: "Orders",
          path: "/admin/orders",
          icon: "bi-receipt",
          permission: "orders.view",
          exact: false,
          ready: true
        },
        {
          label: "Products",
          path: "/admin/products",
          icon: "bi-box-seam",
          permission: "products.view",
          exact: false,
          ready: true
        },
        {
          label: "Delivery fees",
          path: "/admin/delivery",
          icon: "bi-truck",
          permission: "settings.manage",
          exact: false,
          ready: true
        }
      ];
      // Only the items this person's permissions allow
      visibleMenu = computed(() => this.menu.filter((item) => item.permission === null || this.auth.hasPermission(item.permission)));
      roleLabel = computed(() => this.auth.roles().map((role) => ROLE_LABELS[role] ?? role).join(", "));
      logout() {
        const finish = () => {
          this.cartStore.reset();
          this.router.navigateByUrl("/");
        };
        this.auth.logout().subscribe({ next: finish, error: finish });
      }
    };
    AdminLayout = __decorate([
      Component({
        selector: "app-admin-layout",
        imports: [RouterOutlet, RouterLink, RouterLinkActive],
        template: admin_layout_default,
        styles: [admin_layout_default2]
      })
    ], AdminLayout);
  }
});
init_admin_layout3();
export {
  AdminLayout
};
//# sourceMappingURL=chunk-3W5WSOWM.js.map
