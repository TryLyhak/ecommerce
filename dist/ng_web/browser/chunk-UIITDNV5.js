import {
  HttpClient,
  Injectable,
  computed,
  environment,
  finalize,
  inject,
  setClassMetadata,
  signal,
  switchMap,
  tap,
  ɵɵdefineInjectable
} from "./chunk-6U52LOEE.js";

// src/app/services/auth.service.ts
var AuthService = class _AuthService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  tokenKey = "scott_auth_token";
  // The session state, kept in Signals so the templates update automatically
  tokenSignal = signal(localStorage.getItem(this.tokenKey), ...ngDevMode ? [{ debugName: "tokenSignal" }] : []);
  user = signal(null, ...ngDevMode ? [{ debugName: "user" }] : []);
  roles = signal([], ...ngDevMode ? [{ debugName: "roles" }] : []);
  permissions = signal([], ...ngDevMode ? [{ debugName: "permissions" }] : []);
  profileLoaded = signal(false, ...ngDevMode ? [{ debugName: "profileLoaded" }] : []);
  isLoggedIn = computed(() => this.tokenSignal() !== null, ...ngDevMode ? [{ debugName: "isLoggedIn" }] : []);
  // Staff = anyone who holds at least one permission (customers hold none)
  isStaff = computed(() => this.permissions().length > 0, ...ngDevMode ? [{ debugName: "isStaff" }] : []);
  // Used by the interceptor to attach the token to API requests
  getToken() {
    return this.tokenSignal();
  }
  hasPermission(permission) {
    return this.permissions().includes(permission);
  }
  // POST /auth/login, then load roles and permissions with GET /auth/me
  login(credentials) {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(tap((response) => this.saveToken(response.token)), switchMap(() => this.loadCurrentUser()));
  }
  // POST /auth/register (the API logs the new customer in straight away)
  register(data) {
    return this.http.post(`${this.apiUrl}/auth/register`, data).pipe(tap((response) => this.saveToken(response.token)), switchMap(() => this.loadCurrentUser()));
  }
  // GET /auth/me: who is signed in, with roles and permissions
  loadCurrentUser() {
    return this.http.get(`${this.apiUrl}/auth/me`).pipe(tap((response) => {
      this.user.set(response.user);
      this.roles.set(response.roles);
      this.permissions.set(response.permissions);
      this.profileLoaded.set(true);
    }));
  }
  // PATCH /auth/me: update the signed-in user's profile
  updateProfile(profile) {
    return this.http.patch(`${this.apiUrl}/auth/me`, profile).pipe(tap((response) => this.user.set(response.user)));
  }
  // POST /auth/logout. The session is cleared even if the request fails.
  logout() {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}).pipe(finalize(() => this.clearSession()));
  }
  // Forget the token and everything we know about the user
  clearSession() {
    localStorage.removeItem(this.tokenKey);
    this.tokenSignal.set(null);
    this.user.set(null);
    this.roles.set([]);
    this.permissions.set([]);
    this.profileLoaded.set(false);
  }
  saveToken(token) {
    localStorage.setItem(this.tokenKey, token);
    this.tokenSignal.set(token);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-UIITDNV5.js.map
