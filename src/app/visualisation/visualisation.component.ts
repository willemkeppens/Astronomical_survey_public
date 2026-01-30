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
  isSize2: boolean = false;
  isSize12: boolean = false;
  isSize22:boolean = false;
  isDistance: boolean = false;
  private subscription!: Subscription;

ball1Pos: Record<string, string> = {};
ball2Pos: Record<string, string> = {};
ball3Pos: Record<string, string> = {};

ball1Size: Record<string, string> = {};
ball2Size: Record<string, string> = {};
ball3Size: Record<string, string> = {};


  box1Size!: string;
  box2Size!: string;
  box3Size!: string;
  box1Left!: string;
  box2Left!: string;
  box3Left!: string;
  box2Margin: string = "0";
  box3Margin: string = "0";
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
   console.log(input.option)
    if (input.option === 'size1') {
      this.resize(input.value, input.extravalue, input.commenttype);
      this.isVisible = true;
      this.isSize1 = true;
    } else if (input.option === 'size2') {
      this.resize(input.value, input.extravalue, input.commenttype);
      this.isVisible = true;
      this.isSize2 = true;

    } else if (input.option === 'size12') {
      this.variation(input.value, input.extravalue, input.commenttype, input.variation);
      this.isVisible = true;
      this.isSize12 = true;

    } else if (input.option === 'size22') {
      this.variation(input.value, input.extravalue, input.commenttype, input.variation);
      this.isVisible = true;
      this.isSize22 = true;
      console.log(input)

    } else if (input.option === 'distance') {
      console.log('test');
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
  console.log('test2');

    this.isVisible = false;
    this.isSize1 = false;
    this.isSize2 = false;
    this.isSize12 = false;
    this.isSize22 = false;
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
      //this.box2Margin = -0.05*offset*inp1*inp2 + 'px';
      //this.box1Margin = offset*inp1*inp2 -5 + 'px';
    }

    const baseDistance = offset * inp1 * inp2;
    const half = baseDistance / 2;

    //this.box2Left = -0.05*offset*inp1*inp2 + 'px';
    //this.box1Left = offset*inp1*inp2 -5 + 'px';
    
    this.box1Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px'; 

    this.box2Margin =  0 + 'px';
    this.box1Margin = baseDistance + 'px'; //half - inp2*inp1/2 +'px';

    console.log(this.box2Margin);
    console.log(this.box1Margin);
    console.log(this.box2Size);
    console.log(this.box1Size);
    console.log(baseDistance);

    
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
      //this.box1Margin = margin1*rescaling + 'px';
      //this.box2Margin = margin2*rescaling + 'px';
    }
    else {
      this.comment = '';
    }
    //console.log(this.box1Left)
    //console.log(this.box2Left)
    //console.log(this.box1Size)
    //console.log(this.box2Size)

    if (commentnr === 2) {
      this.comment = 'Correcte schaalmodel van de Aarde en de Maan'
    }
    
  }


  variation(value: number, extravalue: number, commenttype: number, variation: number) {
    //this.box2Margin = "0";
    //this.box1Margin = "0";
    //this.box3Margin = "0";
    let inp1 = 5;
    let inp2 = value;
    let offset = extravalue;
    let commentnr = commenttype;
    let percent = variation;

    if (inp2 >= 500) {
      // factor the big circle moves to the right
      let factor = 2;
    }     
    if (inp2 > 250) {
      inp1 = 2;

    } else if (inp2 < 30){
      inp1 = 25;
      //this.box2Margin = -0.05*offset*inp1*inp2 + 'px';
      //this.box1Margin = offset*inp1*inp2 -5 + 'px';
    }

    const baseDistance = offset * inp1 * inp2;
    const half = baseDistance / 2;

    //this.box2Left = -0.05*offset*inp1*inp2 + 'px';
    //this.box1Left = offset*inp1*inp2 -5 + 'px';
    
    this.box1Size = inp1 + 'px';
    this.box3Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px'; 

    this.box2Margin =  0 + 'px';
    this.box3Margin = baseDistance*(1 - percent/100) + 'px';
    this.box1Margin = baseDistance*percent/100 - inp1 + 'px'; //half - inp2*inp1/2 +'px';

    console.log(this.box2Margin);
    console.log(this.box3Margin);
    console.log(this.box1Margin);
    //console.log(this.box2Size);
    //console.log(this.box1Size);
    console.log(baseDistance);

/*
    this.ball1Size = {
      width: `${size1}px`,
      height: `${size1}px`
    };

    this.ball3Size = {
      width: `${size1}px`,
      height: `${size1}px`
    };

    this.ball2Size = {
      width: `${size2}px`,
      height: `${size2}px`
    };
*/

    /*
    if (inp2 >= 500) {
      // factor the big circle moves to the right
      let factor = 2;
    }     
    if (inp2 > 250) {
      inp1 = 2;

    } else if (inp2 < 30){
      inp1 = 25;
    }

      //const baseDistance = offset * inp1 * inp2;
      const half = baseDistance / 2;

      //this.box1Left = -half + 'px';
      //this.box2Left =  half + 'px';
      //this.box3Left = (-half + baseDistance * percent / 100) + 'px';
      console.log(this.box1Left)
      console.log(this.box2Left)
      console.log(this.box3Left)
    
      
    this.box1Size = inp1 + 'px';
    this.box2Size = inp2 * inp1 + 'px'; 

    this.box1Left = -half + 240 - inp2*inp1/2 +'px';
    this.box3Left = inp1*inp2*offset*percent/100 + 'px';
    this.box2Left = inp1*inp2*offset*(1-percent)/100 + 'px';
    //this.box2Left =  half - 150 + 'px';

    //let ball3Space = half - 150 + half -240 + inp2*inp1/2 - inp1
    //this.box3Left = -half + 240 - inp2 * inp1 / 2 + inp1 + (ball3Space * percent / 100) + 'px';


    //const size1 = parseFloat(this.box1Size);
    //const size2 = parseFloat(this.box2Size);
    const margin1 = parseFloat(this.box1Margin);
    const margin2 = parseFloat(this.box2Margin);
    const margin3 = parseFloat(this.box3Margin);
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
      //this.box1Margin = margin1*rescaling + 'px';
      //this.box2Margin = margin2*rescaling + 'px';
      //this.box3Margin = margin3*rescaling + 'px';
    }
    else {
      this.comment = '';
    }

    this.box3Size = this.box1Size;
    console.log(this.box1Margin)
    console.log(this.box2Margin)
    console.log(this.box3Margin)
    console.log(this.box1Size)
    console.log(this.box2Size)
    console.log(this.box3Size)
    console.log(percent)

    //this.box3Margin = this.box1Margin;

    if (commentnr === 2) {
      this.comment = 'Correcte schaalmodel van de Aarde en de Maan'
    }
   */ 
  }
  
}
