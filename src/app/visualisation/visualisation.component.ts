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
  isSize1: boolean = false;
  isSize2: boolean = false
  isDistance: boolean = false;
  private subscription!: Subscription;

  box1Size!: string;
  box2Size!: string;
  box2Margin: string = "0";
  box1Margin: string = "0";  //UNCOMMENT FOR 2026 VERSION
  indicatorLeft!: string;
  comment: string = '';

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
   
    if (input.option === 'size1') {
      this.resize(input.value, input.extravalue, input.commenttype);
      this.isVisible = true;
      this.isSize1 = true;
    } else if (input.option === 'size2') {
      this.resize(input.value, input.extravalue, input.commenttype);
      this.isVisible = true;
      this.isSize2 = true;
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
    this.isSize1 = false;
    this.isSize2 = false;
    this.isDistance = false;
    this.comment = '';
  }

/*
  //---2025 VERSION---
  resize(value: number, extravalue: number) {
    this.box2Margin = "0";
    let inp1 = 5;
    let inp2 = value;



    if (inp2 >= 500) {
      // factor the big circle moves to the right
      let factor = 2;
      this.box2Margin = `-${inp2*factor - 500}px`;
    }     
    if (inp2 > 250) {
      inp1 = 2;
    } 
    else if (inp2 < 30){
      inp1 = 25;
    }

    
    this.box1Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px'; 
  }
*/

  //---2026 VERSION---

  resize(value: number, extravalue: number, commenttype: number) {
    this.box2Margin = "0";
    this.box1Margin = "0";
    let inp1 = 5;
    let inp2 = value;
    let offset = extravalue;
    let commentnr = commenttype;



    if (inp2 >= 500) {
      // factor the big circle moves to the right
      let factor = 2;
    }     
    if (inp2 > 250) {
      inp1 = 2;

    } else if (inp2 < 30){
      inp1 = 25;
      this.box2Margin = -0.05*offset*inp1*inp2 + 'px';
      this.box1Margin = offset*inp1*inp2 -5 + 'px';
    }

    this.box2Margin = -0.05*offset*inp1*inp2 + 'px';
    this.box1Margin = offset*inp1*inp2 -5 + 'px';
    
    this.box1Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px'; 

    
    const size1 = parseFloat(this.box1Size);
    const size2 = parseFloat(this.box2Size);
    const margin1 = parseFloat(this.box1Margin);
    const margin2 = parseFloat(this.box2Margin);
    const total = size1 + size2 + margin1 + margin2
    const rescaling = 1
    
    if (total > 1700) {
      const rescaling = 1700/total
      if (size1*rescaling < 1) {
        this.box1Size = 1 + 'px';
        if (commentnr === 1) {
          this.comment =
            'Correcte schaalmodel van de Aarde met de Zon.\n' +
            'Opmerking: de LINKSE bol zou eigenlijk nog kleiner moeten zijn.';}
        else {
        this.comment = 'Opmerking: op basis van je antwoorden zou de LINKSE bol eigenlijk nog kleiner moeten zijn. Maar dat betekent niet dat je antwoord daarom per se fout is.';}
      }
      else {
        this.box1Size = size1*rescaling + 'px';
        this.comment = '';
      }
      if (size2*rescaling < 1) {
        this.box2Size = 1 + 'px';
        this.comment = 'Opmerking: op basis van je antwoorden zouden BEIDE bollen eigenlijk nog kleiner moeten zijn. Maar dat betekent niet dat je antwoord daarom per se fout is.';

      }
      else {this.box2Size = size2*rescaling + 'px'}
      this.box1Margin = margin1*rescaling + 'px';
      this.box2Margin = margin2*rescaling + 'px';
    }
    else {
      this.comment = '';
    }
    console.log(this.box1Margin)
    console.log(this.box2Margin)
    console.log(this.box1Size)
    console.log(this.box2Size)

    if (commentnr === 2) {
      this.comment = 'Correcte schaalmodel van de Aarde en de Maan'
    }
    
  }
  
}
