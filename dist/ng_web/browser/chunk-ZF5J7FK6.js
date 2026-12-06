import {
  AuthService
} from "./chunk-GBT4CWUU.js";
import {
  Router
} from "./chunk-KFNREDCE.js";
import {
  catchError,
  inject,
  map,
  of
} from "./chunk-JYSCMXH2.js";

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
    loadComponent: () => import("./chunk-RGZ5KXA2.js").then((m) => m.AdminLayout),
    children: [
      {
        path: "",
        pathMatch: "full",
        loadComponent: () => import("./chunk-PQMQXWOR.js").then((m) => m.AdminHome)
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: "orders",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-2GHYMGEI.js").then((m) => m.AdminOrders)
      },
      {
        path: "orders/:id",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-UY7TVO7Z.js").then((m) => m.AdminOrderDetail)
      },
      {
        path: "customers",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-EL3QGWGF.js").then((m) => m.AdminCustomers)
      },
      {
        path: "customers/:id",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-J4LMJOO6.js").then((m) => m.AdminCustomerDetail)
      },
      {
        path: "staff",
        canActivate: [permissionGuard("staff.manage")],
        loadComponent: () => import("./chunk-7LT54C2X.js").then((m) => m.AdminStaff)
      },
      {
        path: "audit",
        canActivate: [permissionGuard("audit.view")],
        loadComponent: () => import("./chunk-MTGSZ264.js").then((m) => m.AdminAudit)
      },
      {
        path: "products",
        canActivate: [permissionGuard("products.view")],
        loadComponent: () => import("./chunk-XH2SRFQC.js").then((m) => m.AdminProducts)
      },
      {
        path: "products/new",
        canActivate: [permissionGuard("products.create")],
        loadComponent: () => import("./chunk-PEN5X6VB.js").then((m) => m.AdminProductForm)
      },
      {
        path: "products/:id/edit",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-PEN5X6VB.js").then((m) => m.AdminProductForm)
      },
      {
        path: "categories",
        canActivate: [permissionGuard("categories.view")],
        loadComponent: () => import("./chunk-ZWC7JACJ.js").then((m) => m.AdminCategories)
      },
      {
        path: "delivery",
        canActivate: [permissionGuard("settings.manage")],
        loadComponent: () => import("./chunk-VDXRX2JV.js").then((m) => m.AdminDelivery)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-ZF5J7FK6.js.map
