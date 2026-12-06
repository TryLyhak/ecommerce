import {
  AuthService
} from "./chunk-ASWSU5PK.js";
import {
  Router
} from "./chunk-LQLO2OOT.js";
import {
  catchError,
  inject,
  map,
  of
} from "./chunk-LCC4GR2X.js";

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
    loadComponent: () => import("./chunk-LTMK34PG.js").then((m) => m.AdminLayout),
    children: [
      {
        path: "",
        pathMatch: "full",
        loadComponent: () => import("./chunk-A4WZO57A.js").then((m) => m.AdminHome)
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: "orders",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-AJ5DGYEO.js").then((m) => m.AdminOrders)
      },
      {
        path: "orders/:id",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-N7H5GBIL.js").then((m) => m.AdminOrderDetail)
      },
      {
        path: "customers",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-U647M5BL.js").then((m) => m.AdminCustomers)
      },
      {
        path: "customers/:id",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-7DATKWIU.js").then((m) => m.AdminCustomerDetail)
      },
      {
        path: "staff",
        canActivate: [permissionGuard("staff.manage")],
        loadComponent: () => import("./chunk-MVO4FTQY.js").then((m) => m.AdminStaff)
      },
      {
        path: "audit",
        canActivate: [permissionGuard("audit.view")],
        loadComponent: () => import("./chunk-W2OTLML6.js").then((m) => m.AdminAudit)
      },
      {
        path: "products",
        canActivate: [permissionGuard("products.view")],
        loadComponent: () => import("./chunk-ZSFUJPJE.js").then((m) => m.AdminProducts)
      },
      {
        path: "products/new",
        canActivate: [permissionGuard("products.create")],
        loadComponent: () => import("./chunk-PDMZCB7H.js").then((m) => m.AdminProductForm)
      },
      {
        path: "products/:id/edit",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-PDMZCB7H.js").then((m) => m.AdminProductForm)
      },
      {
        path: "categories",
        canActivate: [permissionGuard("categories.view")],
        loadComponent: () => import("./chunk-IRTAZS5F.js").then((m) => m.AdminCategories)
      },
      {
        path: "delivery",
        canActivate: [permissionGuard("settings.manage")],
        loadComponent: () => import("./chunk-2FTJEOPC.js").then((m) => m.AdminDelivery)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-7GAWSLMJ.js.map
