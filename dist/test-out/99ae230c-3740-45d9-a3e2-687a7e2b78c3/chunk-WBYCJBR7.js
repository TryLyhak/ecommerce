import {
  HttpClient,
  environment,
  init_environment,
  init_http
} from "./chunk-CJNXAFKA.js";
import {
  Injectable,
  __decorate,
  computed,
  finalize,
  init_core,
  init_operators,
  init_tslib_es6,
  inject,
  signal,
  switchMap,
  tap
} from "./chunk-MNWI47MZ.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/services/auth.service.ts
var AuthService;
var init_auth_service = __esm({
  "src/app/services/auth.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_operators();
    init_environment();
    AuthService = class AuthService2 {
      http = inject(HttpClient);
      apiUrl = environment.apiUrl;
      tokenKey = "scott_auth_token";
      // The session state, kept in Signals so the templates update automatically
      tokenSignal = signal(localStorage.getItem(this.tokenKey));
      user = signal(null);
      roles = signal([]);
      permissions = signal([]);
      profileLoaded = signal(false);
      isLoggedIn = computed(() => this.tokenSignal() !== null);
      // Staff = anyone who holds at least one permission (customers hold none)
      isStaff = computed(() => this.permissions().length > 0);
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
    };
    AuthService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], AuthService);
  }
});

export {
  AuthService,
  init_auth_service
};
//# sourceMappingURL=chunk-WBYCJBR7.js.map
