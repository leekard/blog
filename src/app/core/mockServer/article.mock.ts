import { ArticleInterface } from '../../features/blog/models/article.interface';
import { Observable } from 'rxjs';
import { AnnotationInterface } from '../../features/blog/models/annotation.interface';

const STORAGE_KEY = 'articles';

export class ArticleMock {
  static getArticles(): ArticleInterface[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  static getArticle(id: string): ArticleInterface {
    return this.getArticles().find((a) => a.id === id)!;
  }

  static createArticle(article: ArticleInterface): ArticleInterface {
    const articles = this.getArticles();
    article.id = (Math.random() * 100000).toFixed(0);
    articles.push(article);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    return article;
  }

  static editArticle(article: ArticleInterface, articleId: string): ArticleInterface {
    const articles = this.getArticles();
    const index = articles.findIndex((a) => a.id === articleId);
    articles[index] = { ...article, id: articleId };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    return article;
  }

  static deleteArticle(articleId: string): null {
    let articles = this.getArticles();
    articles = articles.filter(a => a.id !== articleId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    return null;
  }

  static addAnnotation(annotation: AnnotationInterface, articleId: string): ArticleInterface {
    const articles = this.getArticles();
    const index = articles.findIndex((a) => a.id === articleId);
    articles[index].annotations.push(annotation);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    return articles[index];
  }

  static deleteAnnotation(annotation: AnnotationInterface, articleId: string): ArticleInterface {
    const articles = this.getArticles();
    const index = articles.findIndex((a) => a.id === articleId);
    articles[index].annotations = articles[index].annotations.filter(
      (a) => a.from !== annotation.from && a.to !== annotation.to,
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    return articles[index];
  }
}
