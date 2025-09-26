import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'session-scheduling',
  },
  {
    path: 'session-scheduling',
    loadChildren: async () =>
      (await import('./features/session-scheduling/session-scheduling.routes')).routes,
  },
  {
    path: '**',
    redirectTo: 'session-scheduling',
  },
];
