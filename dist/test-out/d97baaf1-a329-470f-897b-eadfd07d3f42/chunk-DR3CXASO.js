import {
  AuthService,
  init_auth_service
} from "./chunk-WBYCJBR7.js";
import {
  Router,
  init_router
} from "./chunk-B46AYEFA.js";
import "./chunk-CJNXAFKA.js";
import "./chunk-PO3EUTTP.js";
import {
  catchError,
  init_core,
  init_esm,
  inject,
  map,
  of
} from "./chunk-MNWI47MZ.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/guards/permission.guard.ts
var permissionGuard;
var init_permission_guard = __esm({
  "src/app/guards/permission.guard.ts"() {
    "use strict";
    init_core();
    init_router();
    init_esm();
    init_auth_service();
    permissionGuard = (permission) => {
      return () => {
        const auth = inject(AuthService);
        const router = inject(Router);
        if (!auth.isLoggedIn()) {
          return router.createUrlTree(["/login"]);
        }
        const decide = () => {
          const allowed = permission ? auth.hasPermission(permission) : auth.isStaff();
          return allowed ? true : router.createUrlTree(["/"]);
        };
        if (auth.profileLoaded()) {
          return decide();
        }
        return auth.loadCurrentUser().pipe(map(() => decide()), catchError(() => of(router.createUrlTree(["/login"]))));
      };
    };
  }
});

// src/app/admin/admin.routes.ts
var ADMIN_ROUTES;
var init_admin_routes = __esm({
  "src/app/admin/admin.routes.ts"() {
    init_permission_guard();
    ADMIN_ROUTES = [
      {
        path: "",
        // Any staff member may enter. Each page added later asks for its own permission.
        canActivate: [permissionGuard()],
        loadComponent: () => import("./chunk-3W5WSOWM.js").then((m) => m.AdminLayout),
        children: [
          {
            path: "",
            pathMatch: "full",
            loadComponent: () => import("./chunk-GNE3527M.js").then((m) => m.AdminHome)
          },
          // The orders, products and delivery pages are added in the next steps
          {
            path: "orders",
            canActivate: [permissionGuard("orders.view")],
            loadComponent: () => import("./chunk-RF3MDF3X.js").then((m) => m.AdminOrders)
          },
          {
            path: "orders/:id",
            canActivate: [permissionGuard("orders.view")],
            loadComponent: () => import("./chunk-TICUKBFF.js").then((m) => m.AdminOrderDetail)
          },
          {
            path: "products",
            canActivate: [permissionGuard("products.view")],
            loadComponent: () => import("./chunk-5AKGAAGY.js").then((m) => m.AdminProducts)
          },
          {
            path: "products/new",
            canActivate: [permissionGuard("products.create")],
            loadComponent: () => import("./chunk-O3SQGNES.js").then((m) => m.AdminProductForm)
          },
          {
            path: "products/:id/edit",
            canActivate: [permissionGuard("products.update")],
            loadComponent: () => import("./chunk-O3SQGNES.js").then((m) => m.AdminProductForm)
          },
          {
            path: "delivery",
            canActivate: [permissionGuard("settings.manage")],
            loadComponent: () => import("./chunk-GMLL5WXL.js").then((m) => m.AdminDelivery)
          }
        ]
      }
    ];
  }
});
init_admin_routes();
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-DR3CXASO.js.map
