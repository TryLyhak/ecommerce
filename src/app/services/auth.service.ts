import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, finalize, retry, switchMap, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  AuthResponse,
  AuthUser,
  LoginRequest,
  MeResponse,
  ProfileUpdateRequest,
  ProfileUpdateResponse,
  RegisterRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  MessageResponse,
} from '../models/auth.model';
import { clearMemoryFallback, readStored, removeStored, writeStored } from '../utils/browser-storage';

// Signed in or registered, but the profile (GET /auth/me) did not load, even after a second try
export class ProfileLoadError extends Error {}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private tokenKey = 'scott_auth_token';

  // The session state, kept in Signals so the templates update automatically
  private tokenSignal = signal<string | null>(
    readStored(this.tokenKey), // null when the browser blocks storage
  );
  readonly user = signal<AuthUser | null>(null);
  readonly roles = signal<string[]>([]);
  readonly permissions = signal<string[]>([]);
  readonly profileLoaded = signal(false);

  readonly isLoggedIn = computed(() => this.tokenSignal() !== null);

  // Staff = anyone who holds at least one permission (customers hold none)
  readonly isStaff = computed(() => this.permissions().length > 0);

  // Used by the interceptor to attach the token to API requests
  getToken(): string | null {
    return this.tokenSignal();
  }

  hasPermission(permission: string): boolean {
    return this.permissions().includes(permission);
  }

  // POST /auth/login, then load roles and permissions with GET /auth/me
  login(credentials: LoginRequest): Observable<MeResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials)
      .pipe(
        tap((response) => this.saveToken(response.token)),
        switchMap(() => this.loadProfileOrSignOut()),
      );
  }

  // POST /auth/register (the API logs the new customer in straight away)
  register(data: RegisterRequest): Observable<MeResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/register`, data)
      .pipe(
        tap((response) => this.saveToken(response.token)),
        switchMap(() => this.loadProfileOrSignOut()),
      );
  }

  // The last step of signing in and registering. The profile is asked once more if it fails.
  // If it still fails, the sign-in is undone (no half-signed-in state) and the page explains it.
  private loadProfileOrSignOut(): Observable<MeResponse> {
    return this.loadCurrentUser().pipe(
      // Once more for a network or server error (not for 401/403/429: asking again won't help)
      retry({ count: 1, delay: (err) => (err?.status === 0 || err?.status >= 500 ? of(true) : throwError(() => err)) }),
      catchError(() => {
        this.clearSession();
        return throwError(() => new ProfileLoadError());
      }),
    );
  }

  // GET /auth/me: who is signed in, with roles and permissions
  loadCurrentUser(): Observable<MeResponse> {
    return this.http.get<MeResponse>(`${this.apiUrl}/auth/me`).pipe(
      tap((response) => {
        this.user.set(response.user);
        this.roles.set(response.roles);
        this.permissions.set(response.permissions);
        this.profileLoaded.set(true);
      }),
    );
  }

  // PATCH /auth/me: update the signed-in user's profile
  updateProfile(profile: ProfileUpdateRequest): Observable<ProfileUpdateResponse> {
    return this.http
      .patch<ProfileUpdateResponse>(`${this.apiUrl}/auth/me`, profile)
      .pipe(tap((response) => this.user.set(response.user)));
  }

  // POST /auth/forgot-password: the API emails a reset link.
  // The answer is the same whether or not the email has an account.
  forgotPassword(email: string): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.apiUrl}/auth/forgot-password`, { email });
  }

  // POST /auth/reset-password: a new password with the token from the email.
  // The API logs out every device, so the customer signs in again afterwards.
  resetPassword(data: ResetPasswordRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.apiUrl}/auth/reset-password`, data);
  }

  // PATCH /auth/password: this device stays signed in, the others are signed out
  changePassword(data: ChangePasswordRequest): Observable<MessageResponse> {
    return this.http.patch<MessageResponse>(`${this.apiUrl}/auth/password`, data);
  }

  // POST /auth/logout. The session is cleared even if the request fails.
  logout(): Observable<unknown> {
    return this.http
      .post(`${this.apiUrl}/auth/logout`, {})
      .pipe(
        finalize(() => {
          this.clearSession();
          clearMemoryFallback(); // nothing of this customer stays when storage is blocked
        }),
      );
  }

  // The API answered 401 for this token (expired or deleted). Called by the interceptor.
  // Returns true when it was this tab's current session, which is then forgotten.
  // - An answer for an older token (this tab signed in again meanwhile) changes nothing.
  // - The saved token is removed only if it is still the rejected one: another tab may have
  //   signed in since and saved a new token, and that new session must stay.
  endRejectedSession(rejectedToken: string): boolean {
    if (this.tokenSignal() !== rejectedToken) {
      return false;
    }

    if (readStored(this.tokenKey) === rejectedToken) {
      removeStored(this.tokenKey);
    }
    this.forgetUser();
    return true;
  }

  // Forget the token and everything we know about the user
  clearSession(): void {
    removeStored(this.tokenKey);
    this.forgetUser();
  }

  // This tab's session state only (the browser's saved token is not touched here)
  private forgetUser(): void {
    this.tokenSignal.set(null);
    this.user.set(null);
    this.roles.set([]);
    this.permissions.set([]);
    this.profileLoaded.set(false);
  }

  private saveToken(token: string): void {
    writeStored(this.tokenKey, token);
    this.tokenSignal.set(token);
  }
}