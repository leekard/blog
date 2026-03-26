import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ButtonComponent, TextareaComponent } from 'ui-kit';
import { AnnotationService } from '../../../../../core/services/annotation.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { disabled } from '@angular/forms/signals';
import { ArticleApi } from '../../../../../core/api/article.api';
import { ArticleService } from '../../../../../core/services/article.service';
import { tap } from 'rxjs';
import { AnnotationEvent } from '../../../models/annotation.interface';

@Component({
  selector: 'app-annotation-create',
  templateUrl: './annotation-create.component.html',
  imports: [ButtonComponent, TextareaComponent, FormsModule],
  styleUrls: ['./annotation-create.component.scss'],
})
export class AnnotationCreateComponent implements OnInit {
  annotation: AnnotationEvent | null = null;
  text = '';
  color = '#000000';

  private articleApi = inject(ArticleApi);
  private articleService = inject(ArticleService);
  private annotationService = inject(AnnotationService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.annotationService.newAnnotation$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((annotation: AnnotationEvent) => {
        this.annotation = annotation;
      });
  }

  addAnnotation() {
    if (!this.annotation) return;

    const payload = {
      from: this.annotation.from,
      to: this.annotation.to,
      text: this.text,
      color: this.color,
    };
    this.articleApi
      .addAnnotation(payload, this.annotation?.articleId)
      .pipe(
        tap((article) => {
          this.articleService.updateArticle(article);
        }),
      )
      .subscribe();
    this.unselectAnnotation();
  }

  unselectAnnotation(): void {
    this.annotationService.createAnnotation(null);
    this.text = '';
    this.color = '#000000';
  }

  protected readonly disabled = disabled;
}
