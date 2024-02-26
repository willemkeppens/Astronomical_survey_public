import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { VisualisationService } from '../services/visualisation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-visualisation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visualisation.component.html',
  styleUrl: './visualisation.component.scss',
})
export class VisualisationComponent implements OnInit, OnDestroy {
  isVisible: boolean = false;
  isSize: boolean = false;
  isDistance: boolean = false;
  private subscription!: Subscription;
  inp1: number = 1;
  inp2!: number;

  box1Size!: string;
  box2Size!: string;
  indicatorLeft!: string;

  constructor(private visualizationService: VisualisationService) {}

  ngOnInit(): void {
    this.subscription = this.visualizationService.showVisualisation$.subscribe(
      (value) => {
        this.showVisualization(value);
      }
    );

    this.subscription.add(
      this.visualizationService.hideVisualisation$.subscribe(() => {
        this.hideVisualization();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  showVisualization(input: any) {
   
    if (input.option === 'size') {
      this.resize(input.value);
      this.isVisible = true;
      this.isSize = true;
    } else if (input.option === 'distance') {
      this.changline(input.value);
      this.isVisible = true;
      this.isDistance = true;
    }
  }

  changline(value: number) {
    let percent = (1 / value) * 100;
    this.indicatorLeft = `calc(${percent}% + 4.5px)`;
  }

  hideVisualization(): void {
    this.isVisible = false;
  }

  resize(value: number) {
    this.inp2 = value;
    this.box1Size = this.inp1 + 'em';
    this.box2Size = (this.inp2 / this.inp1) * this.inp1 + 'em';
  }

  setSize(box: HTMLElement, size: string): void {
    box.style.height = size;
    box.style.width = size;
  }
}
