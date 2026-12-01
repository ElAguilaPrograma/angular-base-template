import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { AltLayout } from './layout/alt-layout/alt-layout';
import { ErrorLayout } from './layout/error-layout/error-layout';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Rutas privadas: header + sidebar
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
        data: { breadcrumb: 'Dashboard' },
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings').then((m) => m.Settings),
        canActivate: [roleGuard(['Admin'])],
        data: { breadcrumb: 'Settings' },
      },
    ],
  },

  // Rutas públicas: solo header
  {
    path: '',
    component: AltLayout,
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
        data: { breadcrumb: 'Home' },
      },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
        data: { breadcrumb: 'Login' },
      },
    ],
  },

  // Páginas de error: sin header ni sidebar
  {
    path: '',
    component: ErrorLayout,
    children: [
      {
        path: 'forbidden',
        loadComponent: () => import('./errors/forbidden/forbidden').then((m) => m.Forbidden),
      },
      {
        path: '**',
        loadComponent: () => import('./errors/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
