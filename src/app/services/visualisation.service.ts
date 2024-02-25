import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisualisationService {
  private showVisualisationSource = new Subject<number>();
  private hideVisualisationSource = new Subject<void>();

  showVisualisation$ = this.showVisualisationSource.asObservable();
  hideVisualisation$ = this.hideVisualisationSource.asObservable();

  triggerVisualisation(value: number) {
    this.showVisualisationSource.next(value);
  }

  triggerHideVisualisation() {
    this.hideVisualisationSource.next();
  }
}
