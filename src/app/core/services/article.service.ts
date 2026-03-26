import { Injectable } from '@angular/core';
import { ArticleInterface } from '../../features/blog/models/article.interface';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private currentArticle = new Subject<ArticleInterface>();
  currentArticle$ = this.currentArticle.asObservable();

  updateArticle(article: ArticleInterface): void {
    this.currentArticle.next(article);
  }
}
