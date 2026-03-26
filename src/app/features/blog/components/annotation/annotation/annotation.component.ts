import { Component, inject, input } from '@angular/core';
import { AnnotationInterface } from '../../../models/annotation.interface';
import { AnnotationService } from '../../../../../core/services/annotation.service';

@Component({
  selector: 'app-annotation',
  templateUrl: './annotation.component.html',
  styleUrls: ['./annotation.component.scss'],
})
export class AnnotationComponent {
  readonly annotation = input.required<AnnotationInterface>();
  readonly articleId = input.required<string>();

  annotationService = inject(AnnotationService);

  editAnnotation(): void {
    const payload = {
      annotation: this.annotation(),
      articleId: this.articleId(),
    };
    this.annotationService.chooseAnnotation(payload);
  }
}
