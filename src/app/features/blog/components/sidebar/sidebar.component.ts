import { Component, inject, input } from '@angular/core';
import { ButtonComponent } from 'ui-kit';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [ButtonComponent],
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  readonly isMain = input.required<boolean>();

  private router = inject(Router);
  private location = inject(Location);

  createArticle(): void {
    this.router.navigate(['/edit']).then();
  }

  routeBack(): void {
    this.location.back();
  }
}
