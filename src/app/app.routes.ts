import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/public/home-page/home-page.component').then((m) => m.HomePageComponent)
  },
  {
    path: 'vehicles',
    loadComponent: () => import('./features/public/vehicles-page/vehicles-page.component').then((m) => m.VehiclesPageComponent)
  },
  {
    path: 'vehicles/:id',
    loadComponent: () => import('./features/public/vehicle-detail-page/vehicle-detail-page.component').then((m) => m.VehicleDetailPageComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./features/public/about-page/about-page.component').then((m) => m.AboutPageComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/public/contact-page/contact-page.component').then((m) => m.ContactPageComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/public/login-page/login-page.component').then((m) => m.LoginPageComponent)
  },
  {
    path: 'admin',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/dashboard.component').then((m) => m.DashboardComponent)
      },
      {
        path: 'vehicles',
        loadComponent: () => import('./features/admin/vehicle-management/vehicle-management.component').then((m) => m.VehicleManagementComponent)
      }
    ]
  },
  {
    path: '**',
    loadComponent: () => import('./features/public/not-found/not-found.component').then((m) => m.NotFoundComponent)
  }
];
