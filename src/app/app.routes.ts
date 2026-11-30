import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Arvind ENT Hospitals | Specialized ENT Care',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  { path: '**', redirectTo: '' },
];
