import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisualisationService {
  private showVisualisationSource = new Subject<any>();
  private hideVisualisationSource = new Subject<void>();

  showVisualisation$ = this.showVisualisationSource.asObservable();
  hideVisualisation$ = this.hideVisualisationSource.asObservable();

  triggerVisualisation(value: number, extravalue: number, commenttype: number, option: string) {
    const input = {
      value,
      extravalue,
      commenttype,
      option
    }
    this.showVisualisationSource.next(input);
  }

  triggerVisualisation2(value: number, extravalue: number, commenttype: number, variation: number, option: string) {
    const input = {
      value,
      extravalue,
      commenttype,
      variation,
      option
    }
    this.showVisualisationSource.next(input);
    console.log(variation)
  }

  triggerHideVisualisation() {
    this.hideVisualisationSource.next();
  }
}
