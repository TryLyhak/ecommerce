import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  Router
} from "./chunk-M3QW3S2N.js";
import "./chunk-QLX642OA.js";
import {
  catchError,
  inject,
  map,
  of
} from "./chunk-VV3H4HI4.js";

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
    loadComponent: () => import("./chunk-EQHIVZMR.js").then((m) => m.AdminLayout),
    children: [
      {
        path: "",
        pathMatch: "full",
        loadComponent: () => import("./chunk-NYJMYCNT.js").then((m) => m.AdminHome)
      },
      // The orders, products and delivery pages are added in the next steps
      {
        path: "orders",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-EMTJ43C6.js").then((m) => m.AdminOrders)
      },
      {
        path: "orders/:id",
        canActivate: [permissionGuard("orders.view")],
        loadComponent: () => import("./chunk-N5FJZQ27.js").then((m) => m.AdminOrderDetail)
      },
      {
        path: "customers",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-RTQIEH6O.js").then((m) => m.AdminCustomers)
      },
      {
        path: "customers/:id",
        canActivate: [permissionGuard("customers.view")],
        loadComponent: () => import("./chunk-WRGJXF25.js").then((m) => m.AdminCustomerDetail)
      },
      {
        path: "staff",
        canActivate: [permissionGuard("staff.manage")],
        loadComponent: () => import("./chunk-ICVKKMPP.js").then((m) => m.AdminStaff)
      },
      {
        path: "audit",
        canActivate: [permissionGuard("audit.view")],
        loadComponent: () => import("./chunk-2AYGXLCG.js").then((m) => m.AdminAudit)
      },
      {
        path: "reviews",
        canActivate: [permissionGuard("reviews.moderate")],
        loadComponent: () => import("./chunk-6NKPJ5D7.js").then((m) => m.AdminReviews)
      },
      {
        path: "coupons",
        canActivate: [permissionGuard("promotions.manage")],
        loadComponent: () => import("./chunk-CYOBQQ4P.js").then((m) => m.AdminCoupons)
      },
      {
        path: "products",
        canActivate: [permissionGuard("products.view")],
        loadComponent: () => import("./chunk-PP5QKAGY.js").then((m) => m.AdminProducts)
      },
      {
        path: "products/new",
        canActivate: [permissionGuard("products.create")],
        loadComponent: () => import("./chunk-57JPXF7H.js").then((m) => m.AdminProductForm)
      },
      {
        path: "products/:id/edit",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-57JPXF7H.js").then((m) => m.AdminProductForm)
      },
      {
        path: "products/:id/variants",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-Q4MSJWRQ.js").then((m) => m.AdminProductVariants)
      },
      {
        path: "options",
        canActivate: [permissionGuard("products.update")],
        loadComponent: () => import("./chunk-6SU44OOM.js").then((m) => m.AdminOptions)
      },
      {
        path: "categories",
        canActivate: [permissionGuard("categories.view")],
        loadComponent: () => import("./chunk-2OP3RMVR.js").then((m) => m.AdminCategories)
      },
      {
        path: "delivery",
        canActivate: [permissionGuard("settings.manage")],
        loadComponent: () => import("./chunk-UPMUS5GD.js").then((m) => m.AdminDelivery)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-4SZZNLBT.js.map
