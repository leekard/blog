import { Component, inject, OnInit } from '@angular/core';
import { ArticleComponent } from '../../components';
import { ArticleApi } from '../../../../core/api/article.api';
import { Observable } from 'rxjs';
import { ArticleInterface } from '../../models/article.interface';
import { AsyncPipe } from '@angular/common';
import { LoaderComponent } from 'ui-kit';

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.scss'],
  imports: [ArticleComponent, AsyncPipe, LoaderComponent],
})
export class ArticleListComponent implements OnInit {
  articles$!: Observable<ArticleInterface[]>;

  private articleService = inject(ArticleApi);

  ngOnInit() {
    this.articles$ = this.articleService.getArticles();
  }
}
