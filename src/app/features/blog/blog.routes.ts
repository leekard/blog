import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/article-list/article-list.component').then((c) => c.ArticleListComponent),
  },
  {
    path: 'edit',
    loadComponent: () =>
      import('./pages/article-editor/article-editor.component').then(
        (c) => c.ArticleEditorComponent,
      ),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/article-editor/article-editor.component').then(
        (c) => c.ArticleEditorComponent,
      ),
  },
  {
    path: 'article/:id',
    loadComponent: () =>
      import('./pages/article-view/article-view.component').then((c) => c.ArticleViewComponent),
  },
];
