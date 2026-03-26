import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ArticleComponent } from '../../components';
import { ArticleInterface } from '../../models/article.interface';
import { Observable, tap } from 'rxjs';
import { ArticleApi } from '../../../../core/api/article.api';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ArticleService } from '../../../../core/services/article.service';
import { LoaderComponent } from 'ui-kit';

@Component({
  selector: 'app-article-view',
  templateUrl: './article-view.component.html',
  imports: [ReactiveFormsModule, ArticleComponent, AsyncPipe, LoaderComponent],
  styleUrls: ['./article-view.component.scss'],
})
export class ArticleViewComponent implements OnInit {
  articleId = '';
  article: ArticleInterface | null = null;
  article$!: Observable<ArticleInterface>;

  private route = inject(ActivatedRoute);
  private articleApi = inject(ArticleApi);
  private articleService = inject(ArticleService);

  ngOnInit() {
    this.article$ = this.articleService.currentArticle$;
    this.articleId = this.route.snapshot.params['id'];
    this.articleApi
      .getArticle(this.articleId)
      .pipe(
        tap((article: ArticleInterface) => {
          this.articleService.updateArticle(article);
        }),
      )
      .subscribe();
  }
}
