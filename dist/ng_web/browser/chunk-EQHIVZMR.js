import {
  CartStore
} from "./chunk-WHYF4R2T.js";
import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-M3QW3S2N.js";
import "./chunk-QLX642OA.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/admin/admin-layout/admin-layout.ts
var _c0 = (a0) => ({ exact: a0 });
var _forTrack0 = ($index, $item) => $item.path;
function AdminLayout_For_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", item_r1.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(6, _c0, item_r1.exact));
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("bi ", item_r1.icon));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.label, " ");
  }
}
function AdminLayout_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "em");
    \u0275\u0275text(4, "Soon");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("bi ", item_r1.icon));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.label, " ");
  }
}
function AdminLayout_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AdminLayout_For_8_Conditional_0_Template, 3, 8, "a", 14)(1, AdminLayout_For_8_Conditional_1_Template, 5, 4, "span", 15);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275conditional(item_r1.ready ? 0 : 1);
  }
}
var ROLE_LABELS = {
  super_admin: "Super Administrator",
  store_manager: "Store Manager",
  product_manager: "Product Manager",
  order_staff: "Order Staff",
  customer_support: "Customer Support"
};
var AdminLayout = class _AdminLayout {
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
      label: "Customers",
      path: "/admin/customers",
      icon: "bi-people",
      permission: "customers.view",
      exact: false,
      ready: true
    },
    {
      label: "Staff",
      path: "/admin/staff",
      icon: "bi-person-badge",
      permission: "staff.manage",
      exact: false,
      ready: true
    },
    {
      label: "Audit trail",
      path: "/admin/audit",
      icon: "bi-journal-text",
      permission: "audit.view",
      exact: false,
      ready: true
    },
    {
      label: "Reviews",
      path: "/admin/reviews",
      icon: "bi-star",
      permission: "reviews.moderate",
      exact: false,
      ready: true
    },
    {
      label: "Coupons",
      path: "/admin/coupons",
      icon: "bi-ticket-perforated",
      permission: "promotions.manage",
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
      label: "Product options",
      path: "/admin/options",
      icon: "bi-sliders",
      permission: "products.update",
      exact: false,
      ready: true
    },
    {
      label: "Categories",
      path: "/admin/categories",
      icon: "bi-diagram-3",
      permission: "categories.view",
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
  visibleMenu = computed(() => this.menu.filter((item) => item.permission === null || this.auth.hasPermission(item.permission)), ...ngDevMode ? [{ debugName: "visibleMenu" }] : []);
  roleLabel = computed(() => this.auth.roles().map((role) => ROLE_LABELS[role] ?? role).join(", "), ...ngDevMode ? [{ debugName: "roleLabel" }] : []);
  logout() {
    const finish = () => {
      this.cartStore.reset();
      this.router.navigateByUrl("/");
    };
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
  static \u0275fac = function AdminLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayout, selectors: [["app-admin-layout"]], decls: 24, vars: 2, consts: [[1, "admin-shell"], [1, "admin-sidebar"], ["routerLink", "/admin", 1, "admin-brand"], [1, "admin-menu"], [1, "sidebar-footer"], ["routerLink", "/", 1, "menu-link"], [1, "bi", "bi-shop"], ["type", "button", 1, "menu-link", "logout", 3, "click"], [1, "bi", "bi-box-arrow-right"], [1, "admin-content"], [1, "admin-topbar"], [1, "topbar-name"], [1, "topbar-role"], [1, "admin-main"], ["routerLinkActive", "active", 1, "menu-link", 3, "routerLink", "routerLinkActiveOptions"], [1, "menu-link", "disabled"]], template: function AdminLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "a", 2);
      \u0275\u0275text(3, "Scott. ");
      \u0275\u0275elementStart(4, "small");
      \u0275\u0275text(5, "Admin");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "nav", 3);
      \u0275\u0275repeaterCreate(7, AdminLayout_For_8_Template, 2, 1, null, null, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 4)(10, "a", 5);
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275text(12, " Back to shop");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "button", 7);
      \u0275\u0275listener("click", function AdminLayout_Template_button_click_13_listener() {
        return ctx.logout();
      });
      \u0275\u0275element(14, "i", 8);
      \u0275\u0275text(15, " Logout ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "section", 9)(17, "header", 10)(18, "span", 11);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "small", 12);
      \u0275\u0275text(21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "main", 13);
      \u0275\u0275element(23, "router-outlet");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(7);
      \u0275\u0275repeater(ctx.visibleMenu());
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(((tmp_1_0 = ctx.auth.user()) == null ? null : tmp_1_0.name) ?? "Staff");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.roleLabel());
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive], styles: ["\n\n.admin-shell[_ngcontent-%COMP%] {\n  background: #f6f4ef;\n  display: grid;\n  grid-template-columns: 240px minmax(0, 1fr);\n  min-height: 100vh;\n}\n.admin-sidebar[_ngcontent-%COMP%] {\n  align-self: start;\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  height: 100vh;\n  overflow-y: auto;\n  padding: 1.5rem 1rem;\n  position: sticky;\n  top: 0;\n}\n.admin-brand[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.3rem;\n  font-weight: 700;\n  padding: 0 0.6rem;\n  text-decoration: none;\n}\n.admin-brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.7rem;\n  letter-spacing: 0.08em;\n  margin-left: 0.3rem;\n  text-transform: uppercase;\n}\n.admin-menu[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex-grow: 1;\n  gap: 0.25rem;\n}\n.sidebar-footer[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(255 255 255 / 0.15);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-top: 1rem;\n}\n.menu-link[_ngcontent-%COMP%] {\n  align-items: center;\n  background: none;\n  border: 0;\n  border-radius: 8px;\n  color: rgb(255 255 255 / 0.8);\n  cursor: pointer;\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.6rem;\n  padding: 0.65rem 0.8rem;\n  text-align: left;\n  text-decoration: none;\n  width: 100%;\n}\n.menu-link[_ngcontent-%COMP%]:hover:not(.disabled), \n.menu-link.active[_ngcontent-%COMP%] {\n  background: rgb(255 255 255 / 0.12);\n  color: white;\n}\n.menu-link.disabled[_ngcontent-%COMP%] {\n  cursor: default;\n  opacity: 0.45;\n}\n.menu-link[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  background: rgb(255 255 255 / 0.15);\n  border-radius: 999px;\n  font-size: 0.6rem;\n  font-style: normal;\n  margin-left: auto;\n  padding: 0.1rem 0.45rem;\n  text-transform: uppercase;\n}\n.admin-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.admin-topbar[_ngcontent-%COMP%] {\n  align-items: baseline;\n  background: var(--surface);\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n  padding: 0.9rem 1.5rem;\n  position: sticky;\n  top: 0;\n  z-index: 1;\n}\n.topbar-name[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.9rem;\n  font-weight: 700;\n}\n.topbar-role[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.admin-main[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  padding: 1.75rem 1.5rem;\n}\n@media (max-width: 767px) {\n  .admin-shell[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .admin-sidebar[_ngcontent-%COMP%] {\n    gap: 0.75rem;\n    height: auto;\n    overflow: visible;\n    padding: 1rem;\n    position: static;\n  }\n  .admin-menu[_ngcontent-%COMP%], \n   .sidebar-footer[_ngcontent-%COMP%] {\n    flex-direction: row;\n    flex-wrap: wrap;\n  }\n  .menu-link[_ngcontent-%COMP%] {\n    width: auto;\n  }\n}\n/*# sourceMappingURL=admin-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLayout, [{
    type: Component,
    args: [{ selector: "app-admin-layout", imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `<div class="admin-shell">\r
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
</div>`, styles: ["/* src/app/admin/admin-layout/admin-layout.css */\n.admin-shell {\n  background: #f6f4ef;\n  display: grid;\n  grid-template-columns: 240px minmax(0, 1fr);\n  min-height: 100vh;\n}\n.admin-sidebar {\n  align-self: start;\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  height: 100vh;\n  overflow-y: auto;\n  padding: 1.5rem 1rem;\n  position: sticky;\n  top: 0;\n}\n.admin-brand {\n  color: white;\n  font-size: 1.3rem;\n  font-weight: 700;\n  padding: 0 0.6rem;\n  text-decoration: none;\n}\n.admin-brand small {\n  color: var(--accent);\n  font-size: 0.7rem;\n  letter-spacing: 0.08em;\n  margin-left: 0.3rem;\n  text-transform: uppercase;\n}\n.admin-menu {\n  display: flex;\n  flex-direction: column;\n  flex-grow: 1;\n  gap: 0.25rem;\n}\n.sidebar-footer {\n  border-top: 1px solid rgb(255 255 255 / 0.15);\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-top: 1rem;\n}\n.menu-link {\n  align-items: center;\n  background: none;\n  border: 0;\n  border-radius: 8px;\n  color: rgb(255 255 255 / 0.8);\n  cursor: pointer;\n  display: flex;\n  font-size: 0.88rem;\n  gap: 0.6rem;\n  padding: 0.65rem 0.8rem;\n  text-align: left;\n  text-decoration: none;\n  width: 100%;\n}\n.menu-link:hover:not(.disabled),\n.menu-link.active {\n  background: rgb(255 255 255 / 0.12);\n  color: white;\n}\n.menu-link.disabled {\n  cursor: default;\n  opacity: 0.45;\n}\n.menu-link em {\n  background: rgb(255 255 255 / 0.15);\n  border-radius: 999px;\n  font-size: 0.6rem;\n  font-style: normal;\n  margin-left: auto;\n  padding: 0.1rem 0.45rem;\n  text-transform: uppercase;\n}\n.admin-content {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.admin-topbar {\n  align-items: baseline;\n  background: var(--surface);\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n  padding: 0.9rem 1.5rem;\n  position: sticky;\n  top: 0;\n  z-index: 1;\n}\n.topbar-name {\n  color: var(--ink);\n  font-size: 0.9rem;\n  font-weight: 700;\n}\n.topbar-role {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.admin-main {\n  flex-grow: 1;\n  padding: 1.75rem 1.5rem;\n}\n@media (max-width: 767px) {\n  .admin-shell {\n    grid-template-columns: 1fr;\n  }\n  .admin-sidebar {\n    gap: 0.75rem;\n    height: auto;\n    overflow: visible;\n    padding: 1rem;\n    position: static;\n  }\n  .admin-menu,\n  .sidebar-footer {\n    flex-direction: row;\n    flex-wrap: wrap;\n  }\n  .menu-link {\n    width: auto;\n  }\n}\n/*# sourceMappingURL=admin-layout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayout, { className: "AdminLayout", filePath: "src/app/admin/admin-layout/admin-layout.ts", lineNumber: 26 });
})();
export {
  AdminLayout
};
//# sourceMappingURL=chunk-EQHIVZMR.js.map
