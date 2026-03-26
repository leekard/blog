import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SidebarComponent } from './features/blog/components';
import { AnnotationEditComponent } from './features/blog/components/annotation/annotation-edit/annotation-edit.component';
import { AnnotationCreateComponent } from './features/blog/components/annotation/annotation-create/annotation-create.component';
import { filter, map, Observable, startWith } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SidebarComponent,
    AnnotationEditComponent,
    AnnotationCreateComponent,
    AsyncPipe,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  isMain$: Observable<boolean>;
  router = inject(Router);

  constructor() {
    this.isMain$ = this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url === '/'),
      startWith(this.router.url === '/'),
    );
  }
}
