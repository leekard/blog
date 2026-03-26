import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArticleInterface } from '../models/article.interface';

export class ArticleFormFactory {
  static create(fb: FormBuilder, article?: Partial<ArticleInterface>): FormGroup {
    return fb.group({
      title: [article?.title || '', [Validators.required]],
      text: [article?.text || '', [Validators.required]],
      annotations: [article?.annotations || []],
    })
  }
}
