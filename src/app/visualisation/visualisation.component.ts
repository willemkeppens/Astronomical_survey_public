import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { VisualisationService } from '../services/visualisation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-visualisation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visualisation.component.html',
  styleUrl: './visualisation.component.scss'
})
export class VisualisationComponent implements OnInit, OnDestroy {
  isVisible: boolean = false;
  private subscription!: Subscription;

  constructor(private visualizationService: VisualisationService) { }

  ngOnInit(): void {
    this.subscription = this.visualizationService.showVisualisation$.subscribe((value) => {
      this.showVisualization(value);
    });

    this.subscription.add(this.visualizationService.hideVisualisation$.subscribe(() => {
      this.hideVisualization();
    }));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  showVisualization(value: number){
    this.isVisible = true;
    console.log(value);
  }

  hideVisualization(): void {
    this.isVisible = false;
  }
}
