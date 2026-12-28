import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Autobusai',
    loadComponent: () =>
      import('./components/routes/route-list/route-list').then((m) => m.RouteList),
  },
  {
    path: 'new',
    title: 'Naujas autobusas',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/routes/route-form/route-form').then((m) => m.RouteForm),
  },
  {
    path: 'edit/:id',
    title: 'Redaguoti autobusą',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/routes/route-form/route-form').then((m) => m.RouteForm),
  },
  {
    path: 'profile',
    title: 'Vartotojas',
    canActivate: [authGuard],
    loadComponent: () => import('./components/profile/profile').then((m) => m.Profile),
  },
  {
    path: 'auth',
    title: 'Prisijungimas / Registracija',
    loadComponent: () => import('./components/login/login').then((m) => m.Login),
  },
  { path: '**', redirectTo: '' },
];
