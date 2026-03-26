import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/blog/blog.routes').then(m => m.routes)
  },
  {
    path: '**',
    redirectTo: '',
  }
];
