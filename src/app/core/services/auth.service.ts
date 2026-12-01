import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';

export interface CurrentUser {
  fullName: string;
  role: string;
}

/**
 * STUB: reemplaza login/checkStatus$/logout con las llamadas reales a tu API
 * (en TicketsSystem era /auth/login, /auth/getcurrentuser y /auth/logout con cookies).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private readonly storageKey = 'demo-user';

  readonly currentUser = signal<CurrentUser | null>(this.readStoredUser());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly userRole = computed(() => this.currentUser()?.role ?? '');

  login(user: CurrentUser): Observable<CurrentUser> {
    localStorage.setItem(this.storageKey, JSON.stringify(user));
    this.currentUser.set(user);
    return of(user);
  }

  checkStatus$(): Observable<CurrentUser | null> {
    return of(this.currentUser());
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.currentUser.set(null);
    this.router.navigate(['/home']);
  }

  private readStoredUser(): CurrentUser | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as CurrentUser) : null;
    } catch {
      return null;
    }
  }
}
