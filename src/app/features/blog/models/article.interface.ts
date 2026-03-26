import { AnnotationInterface } from './annotation.interface';

export interface ArticleInterface {
  id: string;
  title: string;
  text: string;
  date: Date;
  annotations: AnnotationInterface[];
}
