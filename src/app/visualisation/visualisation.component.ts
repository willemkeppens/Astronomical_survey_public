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

  box1Size!: string;
  box2Size!: string;
  box2Margin: string = "0";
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
  if (value < 1.1) {
    this.indicatorLeft = `calc(${percent}% - 5.9px)`;
  } else {this.indicatorLeft = `calc(${percent}% + 5.5px)`;
    
  }
    //this.indicatorLeft = `calc(${percent}% + 5.5px)`;
    //this.indicatorLeft = `calc(${percent}% * (100% - 11px) + 5.5px)`;       //to correct for right edge when percent is close to 100. does not work
  }

  hideVisualization(): void {
    this.isVisible = false;
    this.isSize = false;
    this.isDistance = false;
  }

  resize(value: number) {
    this.box2Margin = "0";
    let inp1 = 5;
    let inp2 = value;
    if (inp2 >= 500) {
      // factor the big circle moves to the right
      let factor = 2;
      this.box2Margin = `-${inp2*factor - 500}px`
    }     
    if (inp2 > 250) {
      inp1 = 2;
    } else if (inp2 < 30){
      inp1 = 25;
    }
    
    this.box1Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px';    
  }
}
