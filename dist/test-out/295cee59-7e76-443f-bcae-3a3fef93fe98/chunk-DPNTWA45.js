import {
  AuthService,
  init_auth_service
} from "./chunk-DRWLM7X6.js";
import {
  Router,
  init_router
} from "./chunk-ZMY5RSCM.js";
import "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import {
  catchError,
  init_core,
  init_esm,
  inject,
  map,
  of
} from "./chunk-ZHB7FYOT.js";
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
        loadComponent: () => import("./chunk-MBNXGG7U.js").then((m) => m.AdminLayout),
        children: [
          {
            path: "",
            pathMatch: "full",
            loadComponent: () => import("./chunk-ZZTKMDG7.js").then((m) => m.AdminHome)
          },
          // The orders, products and delivery pages are added in the next steps
          {
            path: "orders",
            canActivate: [permissionGuard("orders.view")],
            loadComponent: () => import("./chunk-7MKG67PZ.js").then((m) => m.AdminOrders)
          },
          {
            path: "orders/:id",
            canActivate: [permissionGuard("orders.view")],
            loadComponent: () => import("./chunk-NV5XWB5V.js").then((m) => m.AdminOrderDetail)
          },
          {
            path: "products",
            canActivate: [permissionGuard("products.view")],
            loadComponent: () => import("./chunk-JZS6EXGM.js").then((m) => m.AdminProducts)
          },
          {
            path: "products/new",
            canActivate: [permissionGuard("products.create")],
            loadComponent: () => import("./chunk-VF2B342R.js").then((m) => m.AdminProductForm)
          },
          {
            path: "products/:id/edit",
            canActivate: [permissionGuard("products.update")],
            loadComponent: () => import("./chunk-VF2B342R.js").then((m) => m.AdminProductForm)
          },
          {
            path: "delivery",
            canActivate: [permissionGuard("settings.manage")],
            loadComponent: () => import("./chunk-6WVPKZPG.js").then((m) => m.AdminDelivery)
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
//# sourceMappingURL=chunk-DPNTWA45.js.map
