import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ButtonComponent } from 'ui-kit';
import {
  AnnotationInterface,
  CurrentAnnotationInterface,
} from '../../../models/annotation.interface';
import { AnnotationService } from '../../../../../core/services/annotation.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ArticleApi } from '../../../../../core/api/article.api';
import { finalize, tap } from 'rxjs';
import { ArticleService } from '../../../../../core/services/article.service';

@Component({
  selector: 'app-annotation-edit',
  templateUrl: './annotation-edit.component.html',
  imports: [ButtonComponent],
  styleUrls: ['./annotation-edit.component.scss'],
})
export class AnnotationEditComponent implements OnInit {
  annotation: AnnotationInterface | undefined;
  articleId: string | undefined;

  private articleApi = inject(ArticleApi);
  private articleService = inject(ArticleService);
  private annotationService = inject(AnnotationService);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.annotationService.chosenAnnotation$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((annotation: CurrentAnnotationInterface | null) => {
        this.annotation = annotation?.annotation;
        this.articleId = annotation?.articleId;
      });
  }

  unselectAnnotation(): void {
    this.annotationService.chooseAnnotation(null);
  }

  removeAnnotation(): void {
    if (this.annotation && this.articleId) {
      this.articleApi
        .removeAnnotation(this.annotation, this.articleId)
        .pipe(
          tap((article) => {
            this.articleService.updateArticle(article);
          }),
          finalize(() => this.annotationService.chooseAnnotation(null)),
        )
        .subscribe();
    }
  }
}
