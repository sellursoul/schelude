import { Routes } from '@angular/router';
import { SessionSchedulingComponent } from './session-scheduling.component';

export const routes: Routes = [
  {
    path: '',
    component: SessionSchedulingComponent,
    loadChildren: async () => (await import('./pages/pages.routes')).routes,
  },
];
