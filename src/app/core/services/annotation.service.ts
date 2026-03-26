import { Injectable } from '@angular/core';
import {
  AnnotationInterface,
  CurrentAnnotationInterface,
} from '../../features/blog/models/annotation.interface';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnnotationService {
  private chosenAnnotation = new Subject<CurrentAnnotationInterface | null>();
  private newAnnotation = new Subject<any>();
  chosenAnnotation$ = this.chosenAnnotation.asObservable();
  newAnnotation$ = this.newAnnotation.asObservable();

  chooseAnnotation(currentAnnotation: CurrentAnnotationInterface | null): void {
    this.chosenAnnotation.next(currentAnnotation);
  }

  createAnnotation(annotation: any): void {
    this.newAnnotation.next(annotation);
  }
}
