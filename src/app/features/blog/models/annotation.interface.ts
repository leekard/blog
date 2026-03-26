export interface AnnotationInterface {
  from: number;
  to: number;
  text: string;
  color: string;
}

export interface CurrentAnnotationInterface {
  articleId: string;
  annotation: AnnotationInterface;
}

export interface AnnotationEvent {
  from: number;
  to: number;
  articleId: string;
}
