import { Injectable } from '@angular/core';
import { ArticleInterface } from '../../features/blog/models/article.interface';
import { delay, Observable, of } from 'rxjs';
import { ArticleMock } from '../mockServer/article.mock';
import { AnnotationInterface } from '../../features/blog/models/annotation.interface';

@Injectable({
  providedIn: 'root',
})
export class ArticleApi {
  getArticles(): Observable<ArticleInterface[]> {
    return of (ArticleMock.getArticles()).pipe(delay(1000));
  }

  getArticle(id: string): Observable<ArticleInterface> {
    return of(ArticleMock.getArticle(id)).pipe(delay(1000));
  }

  createArticle(article: ArticleInterface): Observable<ArticleInterface> {
    return of(ArticleMock.createArticle(article)).pipe(delay(1000));
  }

  editArticle(article: ArticleInterface, articleId: string): Observable<ArticleInterface> {
    return of(ArticleMock.editArticle(article, articleId)).pipe(delay(1000));
  }

  deleteArticle(articleId: string): Observable<null> {
    return of(ArticleMock.deleteArticle(articleId)).pipe(delay(1000));
  }

  addAnnotation(annotation: AnnotationInterface, articleId: string): Observable<ArticleInterface> {
    return of(ArticleMock.addAnnotation(annotation, articleId));
  }

  removeAnnotation(annotation: AnnotationInterface, articleId: string): Observable<ArticleInterface> {
    return of(ArticleMock.deleteAnnotation(annotation, articleId));
  }
}
