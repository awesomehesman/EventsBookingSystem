import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'events', loadComponent: () => import('./events/events.component').then(m => m.EventsComponent) },
  { path: 'users', loadComponent: () => import('./users/users.component').then(m => m.UsersComponent) },
  { path: 'refunds', loadComponent: () => import('./refunds/refunds.component').then(m => m.RefundsComponent) },
  { path: 'communications', loadComponent: () => import('./communications/communications.component').then(m => m.CommunicationsComponent) },
  { path: 'analytics', loadComponent: () => import('./analytics/analytics.component').then(m => m.AnalyticsComponent) },
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: '**', redirectTo: 'events' }
];
