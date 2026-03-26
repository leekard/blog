import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ButtonComponent, InputComponent, LoaderComponent, TextareaComponent } from 'ui-kit';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ArticleFormFactory } from '../../forms';
import { ArticleApi } from '../../../../core/api/article.api';
import { finalize, of, switchMap, tap } from 'rxjs';
import { ArticleInterface } from '../../models/article.interface';

@Component({
  selector: 'app-article-editor',
  templateUrl: './article-editor.component.html',
  styleUrls: ['./article-editor.component.scss'],
  imports: [
    ButtonComponent,
    InputComponent,
    ReactiveFormsModule,
    TextareaComponent,
    LoaderComponent,
  ],
})
export class ArticleEditorComponent implements OnInit {
  articleId?: string;
  articleForm!: FormGroup;

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private articleService = inject(ArticleApi);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.articleId = params.get('id') || undefined;
          if (this.articleId) {
            return this.articleService.getArticle(this.articleId);
          } else {
            return of(undefined);
          }
        }),
      )
      .subscribe((article) => {
        this.articleForm = ArticleFormFactory.create(this.fb, article);
        this.cdr.markForCheck();
      });
  }

  submitForm(): void {
    if (this.articleForm.valid) {
      const payload: ArticleInterface = this.articleForm.value;
      payload.date = new Date();

      if (!this.articleId) {
        this.articleService
          .createArticle(payload)
          .pipe(
            tap(() => this.articleForm.reset()),
            finalize(() => this.router.navigateByUrl('/')),
          )
          .subscribe();
      } else {
        this.articleService
          .editArticle(payload, this.articleId)
          .pipe(
            tap(() => this.articleForm.reset()),
            finalize(() => this.router.navigateByUrl('/')),
          )
          .subscribe();
      }
    }
  }
}
