import {
  AuthService
} from "./chunk-UIITDNV5.js";
import {
  Router
} from "./chunk-VWPJCICR.js";
import {
  catchError,
  inject,
  map,
  of
} from "./chunk-6U52LOEE.js";

// src/app/guards/permission.guard.ts
var permissionGuard = (permission) => {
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

// src/app/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "",
    // Any staff member may enter. Each page added later asks for its own permission.
    canActivate: [permissionGuard()],
    loadComponent: () => import("./chunk-KMWJYXTN.js").then((m) => m.AdminLayout),
    children: [
      {
        path: "",
        pathMatch: "full",
        loadComponent: () => import("./chunk-T2SFMWBM.js").then((m) => m.AdminHome)
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: "orders",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-FHYWULBH.js").then((m) => m.AdminOrders)
      },
      {
        path: "orders/:id",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-GCR2ENUC.js").then((m) => m.AdminOrderDetail)
      },
      {
        path: "customers",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-ROQSFQMC.js").then((m) => m.AdminCustomers)
      },
      {
        path: "customers/:id",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-L5M5BNON.js").then((m) => m.AdminCustomerDetail)
      },
      {
        path: "products",
        canActivate: [permissionGuard("products.view")],
        loadComponent: () => import("./chunk-7RY46DZC.js").then((m) => m.AdminProducts)
      },
      {
        path: "products/new",
        canActivate: [permissionGuard("products.create")],
        loadComponent: () => import("./chunk-FUKFUHMZ.js").then((m) => m.AdminProductForm)
      },
      {
        path: "products/:id/edit",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-FUKFUHMZ.js").then((m) => m.AdminProductForm)
      },
      {
        path: "categories",
        canActivate: [permissionGuard("categories.view")],
        loadComponent: () => import("./chunk-AXEVJWCB.js").then((m) => m.AdminCategories)
      },
      {
        path: "delivery",
        canActivate: [permissionGuard("settings.manage")],
        loadComponent: () => import("./chunk-GU5U35NJ.js").then((m) => m.AdminDelivery)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-EDYGQLDZ.js.map
