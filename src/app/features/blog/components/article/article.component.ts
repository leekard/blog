import { Component, effect, inject, input } from '@angular/core';
import { ArticleInterface } from '../../models/article.interface';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AnnotationComponent } from '../annotation/annotation/annotation.component';
import { ButtonComponent } from 'ui-kit';
import { ArticleApi } from '../../../../core/api/article.api';
import { finalize } from 'rxjs';
import { AnnotationService } from '../../../../core/services/annotation.service';
import { SegmentsInterface } from '../../models/segments.interface';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss'],
  imports: [DatePipe, RouterLink, AnnotationComponent, ButtonComponent],
})
export class ArticleComponent {
  readonly article = input.required<ArticleInterface>();
  readonly edit = input<boolean>();

  segments: SegmentsInterface[] = [];

  private articleApi = inject(ArticleApi);
  private annotationService = inject(AnnotationService);
  private router = inject(Router);

  constructor() {
    effect(() => {
      const article = this.article();
      if (!article) return;

      this.buildAnnotations(article);
    });
  }

  buildAnnotations(article: ArticleInterface): void {
    const text = article.text;
    const annotations = [...article.annotations].sort((a, b) => a.from - b.from);
    const segments: SegmentsInterface[] = [];
    let currentIndex = 0;

    for (const ann of annotations) {
      if (currentIndex < ann.from) {
        segments.push({ text: text.slice(currentIndex, ann.from) });
      }
      segments.push({ text: text.slice(ann.from, ann.to), annotation: ann });
      currentIndex = ann.to;
    }
    if (currentIndex < text.length) {
      segments.push({ text: text.slice(currentIndex) });
    }

    this.segments = segments;
  }

  onMouseUp() {
    if (!this.edit() && !this.article()) return;

    const offsets = this.getSelectionOffsets();
    if (!offsets) return;

    const articleId = this.article()?.id;

    this.annotationService.createAnnotation({ ...offsets, articleId });
  }

  getSelectionOffsets(): { from: number; to: number } | null {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return null;

    const range = selection.getRangeAt(0);

    let start = 0;
    let end = 0;
    let foundStart = false;

    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const textLength = node.textContent?.length || 0;

        if (!foundStart && node === range.startContainer) {
          start += range.startOffset;
          foundStart = true;
        } else if (!foundStart) {
          start += textLength;
        }

        if (node === range.endContainer) {
          end = start + (range.endOffset - (foundStart ? range.startOffset : 0));
        } else if (!foundStart) {
          end = start + textLength;
        }

        if (foundStart && end === 0) {
          end += textLength;
        }
      } else {
        node.childNodes.forEach(walk);
      }
    };

    const container = document.querySelector('.text-container');
    if (!container) return null;

    walk(container);

    return { from: start, to: end };
  }

  deleteArticle(): void {
    console.log('TRIGGER DELETE BUTTON');
    this.articleApi
      .deleteArticle(this.article().id)
      .pipe(
        finalize(() => {
          this.router.navigateByUrl('/').then();
        }),
      )
      .subscribe();
  }
}
