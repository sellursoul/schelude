import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'schedule-session',
  },
  {
    path: 'schedule-session',
    loadComponent: async () =>
      (await import('./schedule-session/schedule-session.component')).ScheduleSessionPage,
  },
  {
    path: 'session-scheduled',
    loadComponent: async () =>
      (await import('./session-scheduled/session-scheduled.component')).SessionScheduledPage,
  },
  {
    path: '**',
    redirectTo: 'schedule-session',
  },
];
