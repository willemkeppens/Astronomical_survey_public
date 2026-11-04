import { DatabaseService } from './services/database.service';
import { VisualisationService } from './services/visualisation.service';
import { Component, OnInit } from '@angular/core';
import { Model, FunctionFactory } from 'survey-core';
import { json } from './json_2026';

const taal:String = "English";

let tijdValidator = true;
let tempTijdValidator = tijdValidator;

let eerstereistijd = { "seconds": 2, "hours": 5, "months": 3 };   //RANDOM EERSTE REISTIJD INSTELLEN ALS GLOBAL VARIABLE
let tweedereistijd = { "seconds": 2, "hours": 5, "months": 1 };   //RANDOM TWEEDE REISTIJD INSTELLEN ALS GLOBAL VARIABLE
let derdereistijd = { "seconds": 2, "hours": 5, "months": 1 };
let aardestussen = 0;
let newsizeanswer = 0;
let newvariationanswer = 0;

function changeGlobal(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  eerstereistijd = newVal;
}
function changeGlobal2(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  tweedereistijd = newVal;
}
function changeGlobal3(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  derdereistijd = newVal;
}

function changeGlobal4(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  aardestussen = newVal;
}

function changeGlobal5(newVal: any) {
  newsizeanswer = newVal;
}

function changeGlobal6(newVal:any) {
  newvariationanswer = newVal
}

function formatObject(obj: { [key: string]: number }): string {
  let unitOrder = [""];
  if (taal === "English") {
    unitOrder = ["years", "months", "weeks", "days", "hours", "minutes", "seconds"];
  } else if (taal == "Nederlands") {
    unitOrder = ["jaren", "maanden", "weken", "dagen", "uren", "minuten", "seconden"];
  } else if (taal == "Swedish") {
    unitOrder = ["år", "veckor", "dagar", "timmar", "minuter", "sekunder"];
  }
  const parts: string[] = [];

  for (const unit of unitOrder) {
    if (obj[unit]) {
      const value = obj[unit];
      const unitString = value === 1 ? getSingularForm(unit) : unit;
      parts.push(`${value} ${unitString}`);
    }
  }

  const formattedString = parts.join(', ');
  const lastIndex = formattedString.lastIndexOf(',');
  if (lastIndex !== -1) {
    return `${formattedString.slice(0, lastIndex)} en${formattedString.slice(lastIndex + 1)}`;
  }
  return formattedString;
}


function validateTime() {
  return tempTijdValidator;
}

FunctionFactory.Instance.register("validateTime", validateTime);

// Function to get singular form of Dutch time units
function getSingularForm(pluralForm: string): string {
  if (taal === "English") {
    switch (pluralForm) {
      case "seconds":
        return "second";
      case "minutes":
        return "minute";
      case "hours":
        return "hour";
      case "days":
        return "day";
      case "weeks":
        return "week";
      case "years":
        return "year";
      default:
        return pluralForm;
    }    
  }  else if (taal === "Nederlands") {
    switch (pluralForm) {
      case "seconden":
        return "seconde";
      case "minuten":
        return "minuut";
      case "uren":
        return "uur";
      case "dagen":
        return "dag";
      case "weken":
        return "week";
      case "jaren":
        return "jaar";
      default:
        return pluralForm;
    } 
  } else if (taal === "Swedish") {
    switch (pluralForm) {
      case "sekunder":
        return "sekund";
      case "minuter":
        return "minut";
      case "timmar":
        return "timme";
      case "dagar":
        return "dag";
      case "veckor":
        return "vecka";
      case "år":
        return "år";
      default:
        return pluralForm;
    } 
  } else {
    return "error"
  }
}



let conversionFactors:any = {}
if (taal === "English") {
  conversionFactors = {
    "seconds": 1,
    "minutes": 60,
    "hours": 3600,
    "days": 86400,
    "weeks": 604800,
    "years": 31536000
  };
} else if (taal === "Nederlands") {
  conversionFactors = {
    "seconden": 1,
    "minuten": 60,
    "uren": 3600,
    "dagen": 86400,
    "weken": 604800,
    "jaren": 31536000
  };
} else if (taal === "Swedish") {
  conversionFactors = {
    "sekunder": 1,
    "minuter": 60,
    "timmar": 3600,
    "dagar": 86400,
    "veckor": 604800,
    "år": 31536000
  };
}


function convertSeconds(seconds: number): { [key: string]: number } {
  const result: { [key: string]: number } = {};

  // Iterate through conversion factors in reverse order
  const units = Object.keys(conversionFactors).reverse();

  // Iterate through units
  for (const unit of units) {
    const factor = conversionFactors[unit];
    // Calculate the amount of unit
    const amount = Math.floor(seconds / factor);
    // Update result with the integer part
    result[unit] = amount;
    // Update remaining seconds
    seconds -= amount * factor;
  }

  // Handle fractional part
  if (seconds > 0) {
    // Calculate the number of decimal places needed
    const decimalPlaces = Math.max(0, Math.ceil(-Math.log10(seconds)) + 1);
    // Limit fractional part to the calculated number of decimal places
    if (taal === "Nederlands") {
    result["seconden"] = (result["seconden"] || 0) + parseFloat(seconds.toFixed(decimalPlaces)) 
    } else if (taal === "English") {
      result["seconds"] = (result["seconds"] || 0) + parseFloat(seconds.toFixed(decimalPlaces))    
    } else if (taal === "Swedish") {
      result["sekunder"] = (result["sekunder"] || 0) + parseFloat(seconds.toFixed(decimalPlaces)) 
    }
  }

  return result;
}



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})


export class AppComponent implements OnInit {
  lastDrawingDataUrl: string | null = null;
  title = 'My First Survey';
  currentSize = 0;
  currentvariation = 0;
  goeie_rang = false;
  surveyModel!: Model;

  // conversionFactors: { [key: string]: number } = {
  //   "seconden": 1,
  //   "minuten": 60,
  //   "uren": 3600,
  //   "dagen": 86400,
  //   "weken": 604800,
  //   "jaren": 31536000
  // };

  conversionFactors: { [key: string]: number } = {
    "seconds": 1,
    "minutes": 60,
    "hours": 3600,
    "days": 86400,
    "weeks": 604800,
    "years": 31536000
  };

  // conversionFactors: { [key: string]: number } = {
  //   "sekunder": 1,
  //   "minuter": 60,
  //   "timmar": 3600,
  //   "dagar": 86400,
  //   "veckor": 604800,
  //   "år": 31536000
  // };

  TotalSeconds = 0;
  TotalSeconds2 = 0;
  TotalSeconds3 = 0;
  reistijdratio = 0;
  reistijdratio2 = 0;
  reistijdratio3 = 0;
  gerangschikte_afstanden = 0;
  gerangschikte_groottes = 0;
  constructor(public visualisationService: VisualisationService, public databaseService:DatabaseService) { }

  ngOnInit() {
    this.initializeSurvey();
    this.surveyModel.onCurrentPageChanged.add(() => {
    this.scrollToTop();
  });
  }

  scrollToTop() {
    setTimeout(() => {
    window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'auto'
    });
  }, 0);
  } 

  initializeSurvey() {
    const survey = new Model(json);
    survey.focusFirstQuestionAutomatic = false;


    survey.onValueChanged.add((sender: any, options: any) => {

      tijdValidator = tempTijdValidator;
      //survey.getQuestionByName("Reistijd_afstanden_34").validate();
      this.handleValueChanged(options);
    });

    survey.onAfterRenderPage.add((sender: any, options: any) => {
      this.handleAfterRenderPage(options);
    });

    survey.onAfterRenderQuestion.add((sender: any, options: any) => {
      this.handleAfterRenderQuestion(options);
    });

    survey.onComplete.add(this.alertResults.bind(this));
    this.surveyModel = survey;

  }

  get showCanvas(): boolean {
    return this.surveyModel?.currentPage?.name === 'Initial_explanation_page_moon';
  }

  initializeCanvas(): void {
  // Clean up duplicate canvases and toolbars outside the intended container
  document.querySelectorAll('canvas#drawing-board').forEach(el => {
  if (!document.getElementById('canvas-container')?.contains(el)) {
    el.remove();
    }
  });


  document.querySelectorAll('div#toolbar').forEach(el => {
  if (!document.getElementById('canvas-container')?.contains(el)) {
    el.remove();
    }
  });

  const container = document.getElementById('canvas-container');
  if (!container) {
    console.error('Canvas container not found');
    return;
  }

  // Clear existing content to avoid duplicates
  container.innerHTML = '';

  // Remove any duplicate canvas outside our controlled container
  const allExtraCanvases = document.querySelectorAll(
    'canvas#drawing-board:not(#canvas-container canvas#drawing-board)'
  );
  allExtraCanvases.forEach(canvas => canvas.remove());

  const wrapper = document.createElement('div');
  wrapper.classList.add('container');

  wrapper.innerHTML = `
    <style>
      .canvas-flex {
        display: flex;
        align-items: flex-start;
        gap: 20px;
      }
      #toolbar {
        display: flex;
        flex-direction: column;
        padding: 10px;
        background-color: #f5f5f5;
        border-radius: 10px;
        box-shadow: 0 2px 6px rgba(0,0,0,0.1);
      }
      #toolbar label,
      #toolbar input,
      #toolbar button {
        margin-bottom: 8px;
      }
      #toolbar button {
        background-color: #007bff;
        color: white;
        border: none;
        padding: 6px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
      }
      #toolbar button:hover {
        background-color: #0056b3;
      }
      .drawing-board canvas {
        border: 1px solid #ccc;
        border-radius: 8px;
        background: white;
      }
    </style>
    <div class="canvas-flex">
      <div id="toolbar">
        <label for="stroke">Stroke</label>
        <input id="stroke" name='stroke' type="color">
        <label for="lineWidth">Line Width</label>
        <input id="lineWidth" name='lineWidth' type="number" value="5">
        <!-- 
        <label for="circleRadius">Circle Radius</label>
        <input id="circleRadius" name="circleRadius" type="range" min="5" max="100" value="40">
        <span id="circleRadiusValue">40</span>
        <button id="circle">Circle</button>
        -->
        <button id="clear">Clear</button>
        <!-- <button id="export">Export</button> -->
        <button id="undo">Undo</button>
      </div>
      <div class="drawing-board">
        <canvas id="drawing-board" width="800" height="500"></canvas>
      </div>
    </div>
  `;

  container.appendChild(wrapper);

  const canvas = wrapper.querySelector('#drawing-board') as HTMLCanvasElement;
  const toolbar = wrapper.querySelector('#toolbar') as HTMLElement;

  if (!canvas || !toolbar) {
    console.error('Canvas or toolbar not found');
    return;
  }

  const ctx = canvas.getContext('2d')!;
  canvas.width = 1000;
  canvas.height = 800;
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let isPainting = false;
  let lineWidth = 5;
  let circleRadius = 40;
  let drawMode = 'draw';
  const history: string[] = [];
  let lastDrawingDataUrl = '';

  const circleRadiusInput = wrapper.querySelector('#circleRadius') as HTMLInputElement;
  const circleRadiusValue = wrapper.querySelector('#circleRadiusValue') as HTMLSpanElement;

  circleRadiusInput?.addEventListener('input', (e) => {
    circleRadius = parseInt((e.target as HTMLInputElement).value, 10);
    if (circleRadiusValue) circleRadiusValue.textContent = circleRadius.toString();
  });

  function saveState() {
    history.push(canvas.toDataURL());
    if (history.length > 20) history.shift();
    lastDrawingDataUrl = canvas.toDataURL('image/png');
  }

  function undo() {
    if (history.length === 0) return;
    const img = new Image();
    img.src = history.pop()!;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      lastDrawingDataUrl = canvas.toDataURL('image/png');
    };
  }

  toolbar.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  if (target.id === 'clear') {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (target.id === 'export') {
    const link = document.createElement('a');
    link.download = 'drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  if (target.id === 'circle') {
    drawMode = 'circle';
  }

  if (target.id === 'undo') {
    undo();
  }

  // ✅ This now updates the correct variable in your class
  this.lastDrawingDataUrl = canvas.toDataURL('image/png');
  console.log('Image captured:', this.lastDrawingDataUrl);
});

  toolbar.addEventListener('change', e => {
    const target = e.target as HTMLInputElement;
    if (target.id === 'stroke') {
      ctx.strokeStyle = target.value;
    }
    if (target.id === 'lineWidth') {
      lineWidth = parseInt(target.value, 10);
    }
    lastDrawingDataUrl = canvas.toDataURL('image/png');
  });

// Use pointer events instead of mouse events
// Disable the context menu entirely on the canvas
canvas.addEventListener('contextmenu', e => e.preventDefault());

canvas.addEventListener('pointerdown', e => {
  e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
  saveState();

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (drawMode === 'circle') {
    ctx.beginPath();
    ctx.arc(x, y, circleRadius, 0, 2 * Math.PI);
    ctx.stroke();
    drawMode = 'draw';
    return;
  }

  isPainting = true;
  ctx.beginPath();
  ctx.moveTo(x, y);
});

canvas.addEventListener('pointermove', e => {
  if (!isPainting) return;
  const rect = canvas.getBoundingClientRect();
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
  ctx.stroke();
});

canvas.addEventListener('pointerup', e => {
  isPainting = false;
  ctx.closePath();
  this.lastDrawingDataUrl = canvas.toDataURL('image/png');
  console.log('Image captured:', this.lastDrawingDataUrl);

});
}


 alertResults(sender: { data: any }) {
  const surveyData = sender.data;

  // If drawing data wasn't already saved, grab it now
  if (!this.lastDrawingDataUrl) {
    const canvas = document.getElementById('drawing-board') as HTMLCanvasElement;
    if (canvas) {
      this.lastDrawingDataUrl = canvas.toDataURL('image/png');
      console.log('Captured canvas at submission time.');
    }
  }

  // Attach canvas image
  if (this.lastDrawingDataUrl) {
    surveyData.canvasImage = this.lastDrawingDataUrl;
    console.log('Submitting image:', this.lastDrawingDataUrl);
  } else {
    console.warn('No canvas image found at submit time.');
  }

  console.log('Submitted survey data:', surveyData);
  this.databaseService.addAnswer(surveyData);
}

currentQuestionName: string = '';

  handleValueChanged(options: any) {
    const value = options.value;
    
    if (options?.question?.jsonObj?.name) {
    this.currentQuestionName = options.question.jsonObj.name;
  }

    let newValue: string[];
    if (options.name === 'rangschikking_afstanden') {
      console.log(value)
      if (value === 'Aarde - Maan') {
        newValue = ['Aarde - Zon', 'Aarde - Maan']
      }
      else {
        newValue = ['Aarde - Maan', 'Aarde - Zon']}
      console.log(newValue)
      //options.value = newValue;
      
      //this.updateQuestionTitleslaatsteafst(newValue, 'kleinste_afstand_km', 0);          
      //this.updateQuestionTitles(value, 'Afstanden_34', 'Afstanden_34bis', 'Akkoord_afstanden_34', 'Akkoord_afstanden_34bis', 3, 2);     //FORMULERING VAN AFSTANDEN VRAGEN
      //this.updateQuestionTitles(value, 'Afstanden_23', 'Afstanden_23bis', 'Akkoord_afstanden_23', 'Akkoord_afstanden_23bis', 2, 1);
      this.updateQuestionTitles(newValue, 'Afstanden_12', 'Afstanden_12bis', 'Akkoord_afstanden_12', 'Akkoord_afstanden_12bis', 1, 0);
      //this.updateQuestionTitlesRTafst(value, 'Reistijd_afstanden_34', 'Reistijd_afstanden_34bis', 'Reistijd_akkoord_afstanden_34', 'Reistijd_akkoord_afstanden_34bis', 3, 2);  //comment out for 2026 version
      this.gerangschikte_afstanden = value;
      if (taal === "English") {
        if (value[3] === 'Sun - Next star') {
          this.goeie_rang = true
        }
      }
      else if (taal === "Nederlands") {
        if (value[3] === 'Zon - Volgende ster') {
          this.goeie_rang = true;
       }
      }
      else if (taal === "Swedish") {
        if (value[3] === 'Sol - Nästa stjärna') {
          this.goeie_rang = true;
       }
      }


    } else if (options.name === 'rangschikking_groottes') {
      let value2 = value.slice();
      console.log(value)
      let index = "";
      if (taal === "English") {
        index = value2.indexOf('Next star');
      } else if (taal === "Nederlands") {
        index = value2.indexOf('Volgende ster');
      } else if (taal === "Swedish") {
        index = value2.indexOf('Nästa stjärna');
      }     
      //value2.splice(index, 1);
      console.log(value2)
      //this.updateQuestionTitles2(value2, 'Groottes_23', 'Groottes_23bis', 'Akkoord_groottes_23', 'Akkoord_groottes_23bis', 2, 1);        //FORMULERING VAN GROOTTE VRAGEN
      //this.updateQuestionTitles20(value2, 'Groottes_12', 'Groottes_12bis', 'Akkoord_groottes_12', 'Akkoord_groottes_12bis', 1, 0);
      //this.updateQuestionTitleslaatstegrootte(value, 'kleinste_grootte_km', 0);
      //this.updateQuestionTitlesaantaltussen(value2, 'Extra_vraag_23', 'Extra_vraag_23bis', 2, 1);
      //this.updateQuestionTitlesaantaltussen(value2, 'Extra_vraag_12', 'Extra_vraag_12bis', 1, 0);
      //this.updateQuestionTitlesRTgrts(value2, 'Reistijd_groottes_23', 'Reistijd_groottes_23bis', 'Reistijd_akkoord_groottes_23', 'Reistijd_akkoord_groottes_23bis', 2, 1);
      this.gerangschikte_groottes = value2;
      if (value2[0] === 'Moon' && value2[1] === 'Earth') {
        this.surveyModel.setVariable('juiste_rangschikking_groottes', true)
      }
      else {
        this.surveyModel.setVariable('juiste_rangschikking_groottes', false)
      }

    }



    else if (
      options.name === 'Afstanden_34' ||                         //TRIGGER VISUALISATIE VAN AFSTANDEN VRAGEN
      options.name === 'Afstanden_34bis'
    ) {
      this.currentSize = value;
      if (options.name === 'Afstanden_34bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          1,
          0,
          'distance'
        );
      }

    } else if (
      options.name === 'Afstanden_23' ||
      options.name === 'Afstanden_23bis'
    ) {
      this.currentSize = value;
      if (options.name === 'Afstanden_23bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          1,
          0,
          'distance'
        );
      }

    } else if (
      options.name === 'Afstanden_12' ||
      options.name === 'Afstanden_12bis'
    ) {
      const value = options.value;
      this.currentSize = value;
      //this.surveyModel.setVariable('firstguess', value);

      const q2 = this.surveyModel.getQuestionByName('Afstanden_12bis');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Afstanden_12bis', value);
      }

      //console.log(value)
      if (options.name === 'Afstanden_12bis' && this.surveyModel.currentPage?.name === 'page11') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          1,
          0,
          'distance'
        );
      }
    }

    else if (
      options.name === 'Extra_vraag_12'
    ) {
      const value = options.value
      changeGlobal4(value)
      
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Extra_vraag_12bis');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Extra_vraag_12bis', value);
      }
    }

    else if (
      options.name === 'Extra_vraag_23'
    ) {
      const value = options.value
      changeGlobal4(value)
      
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Extra_vraag_23bis');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Extra_vraag_23bis', value);
      }
    }

    else if (options.name === 'Extra_vraag_23bis') {
      changeGlobal4(value)
      if (this.surveyModel.currentPage?.name === 'page14') {
        this.visualisationService.triggerVisualisation(
            newsizeanswer, 
            aardestussen,
            0,
            'size1'
          );
      }
    }

    else if (options.name === 'Extra_vraag_12bis') {
      changeGlobal4(value)
      if (this.surveyModel.currentPage?.name === 'page17') {
        console.log('yup')
        this.visualisationService.triggerVisualisation(
            newsizeanswer, 
            aardestussen,
            0,
            'size2'
        );
      }
    }


    if (
      options.name === 'Reistijd_afstanden_34' ||                         //TRIGGER VISUALISATIE VAN AFSTANDEN VRAGEN - REISTIJDEN
      options.name === 'Reistijd_afstanden_34bis'
    ) {
      this.currentSize = value;
      changeGlobal(value);
      this.TotalSeconds = 0;
      this.reistijdratio = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio = 126144000 / this.TotalSeconds
      console.log(this.TotalSeconds);
      console.log(this.reistijdratio);
      if (this.reistijdratio < 1) {  // throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); 
        console.log(false);
        tempTijdValidator = false;
      } else {
        console.log(true);
        tempTijdValidator = true;
      }

      if (options.name === 'Reistijd_afstanden_34bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio,
          1,
          0,
          'distance'
        );
      }
      this.updateQuestionTitlesRTafst2(this.gerangschikte_afstanden, eerstereistijd, 'Reistijd_afstanden_23', 'Reistijd_afstanden_23bis', 'Reistijd_akkoord_afstanden_23', 'Reistijd_akkoord_afstanden_23bis', 2, 1);
      if (this.goeie_rang === true) {
        this.updateQuestionTitles6(this.TotalSeconds, 'Reistijd_zekerheid_afstanden_34');
        this.updateQuestionTitles6(this.TotalSeconds, 'Reistijd_zekerheid_afstanden_34bis');
      }
      else {
        this.updateQuestionTitles5(this.TotalSeconds, 'Reistijd_zekerheid_afstanden_34');
        this.updateQuestionTitles5(this.TotalSeconds, 'Reistijd_zekerheid_afstanden_34bis');
      }
    }

    else if (
      options.name === 'Reistijd_afstanden_23' ||
      options.name === 'Reistijd_afstanden_23bis'
    ) {
      this.currentSize = value;
      changeGlobal2(value)
      this.TotalSeconds2 = 0;
      this.reistijdratio2 = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds2 += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio2 = this.TotalSeconds / this.TotalSeconds2
      if (this.reistijdratio2 < 1) {
        // throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); 
        tempTijdValidator = false;
      } else {
        tempTijdValidator = true;
      }
      if (options.name === 'Reistijd_afstanden_23bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio2,
          1,
          0,
          'distance'
        );
      }
      this.updateQuestionTitlesRTafst2(this.gerangschikte_afstanden, tweedereistijd, 'Reistijd_afstanden_12', 'Reistijd_afstanden_12bis', 'Reistijd_akkoord_afstanden_12', 'Reistijd_akkoord_afstanden_12bis', 1, 0);
      this.updateQuestionTitles5(this.TotalSeconds2, 'Reistijd_zekerheid_afstanden_23');
      this.updateQuestionTitles5(this.TotalSeconds2, 'Reistijd_zekerheid_afstanden_23bis');
    }

    else if (
      options.name === 'Reistijd_afstanden_12' ||
      options.name === 'Reistijd_afstanden_12bis'
    ) {
      this.currentSize = value;
      this.TotalSeconds3 = 0;
      this.reistijdratio3 = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds3 += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio3 = this.TotalSeconds2 / this.TotalSeconds3
      if (this.reistijdratio3 < 1) {  // throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); 
        tempTijdValidator = false;
      } else {
        tempTijdValidator = true;
      }          //Error werkt nog niet
      if (options.name === 'Reistijd_afstanden_12bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio3,
          1,
          0,
          'distance'
        );
      }
      this.updateQuestionTitles5(this.TotalSeconds3, 'Reistijd_zekerheid_afstanden_12');
      this.updateQuestionTitles5(this.TotalSeconds3, 'Reistijd_zekerheid_afstanden_12bis');
    }

    else if (
      options.name === 'Groottes_23' ||                                    //TRIGGER VISUALISATIE VAN GROOTTE VRAGEN
      options.name === 'Groottes_23bis'
    ) {
      const value = options.value;
      this.currentSize = value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Groottes_23bis');
      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Groottes_23bis', value);
      }

      this.currentSize = value;
      if (options.name === 'Groottes_23bis') {
        changeGlobal5(value)
        if (this.surveyModel.currentPage?.name === 'page14') {
          this.visualisationService.triggerVisualisation(
            this.currentSize, 
            aardestussen,
            0,
            'size1'
          );
        }
      }
    }

    else if (
      options.name === 'Groottes_12' ||
      options.name === 'Groottes_12bis'
    ) {
      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Groottes_12bis');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Groottes_12bis', value);
      }

      this.currentSize = value;
      if (options.name === 'Groottes_12bis') {
        changeGlobal5(value)
        if (this.surveyModel.currentPage?.name === 'page17') {
          console.log('yess')
          this.visualisationService.triggerVisualisation(
            this.currentSize,
            aardestussen,
            0,
            'size2'
          );
        }
      }
    }

    else if (
      options.name === 'First_variation_moondistance' ||
      options.name === 'Second_variation_moondistance'
    ) {

      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Second_variation_moondistance');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Second_variation_moondistance', value);
      }

      if (options.name === 'Second_variation_moondistance') {
        changeGlobal6(value)
        if (this.surveyModel.currentPage?.name === 'second_visualisation_moondistance'){
          this.visualisationService.triggerVisualisation2(
            newsizeanswer,
            aardestussen,
            0,
            newvariationanswer,
            'size22'
          );
        }
      }
    }

    else if (
      options.name === 'First_variation_sundistance' ||
      options.name === 'Second_variation_sundistance'
    ) {
      
      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Second_variation_sundistance');

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Second_variation_sundistance', value);
      }
      if (options.name === 'Second_variation_sundistance') {
        changeGlobal6(value)
        if (this.surveyModel.currentPage?.name === 'second_visualisation_sundistance'){
          this.visualisationService.triggerVisualisation2(
            newsizeanswer,
            aardestussen,
            0,
            newvariationanswer,
            'size12'
          );
        }
      }
    }

    if (
      options.name === 'Reistijd_groottes_23' ||                         //TRIGGER VISUALISATIE VAN GROOTTE VRAGEN - REISTIJDEN
      options.name === 'Reistijd_groottes_23bis'
    ) {
      this.currentSize = value;
      changeGlobal3(value);
      this.TotalSeconds = 0;
      this.reistijdratio = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio = 86400 / this.TotalSeconds
      if (this.reistijdratio < 1) {  // throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); 
        tempTijdValidator = false;
      } else {
        tempTijdValidator = true;
      }
      if (options.name === 'Reistijd_groottes_23bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio,
          1,
          0,
          'size'
        );
      }
      this.updateQuestionTitlesRTgrts2(this.gerangschikte_groottes, derdereistijd, 'Reistijd_groottes_12', 'Reistijd_groottes_12bis', 'Reistijd_akkoord_groottes_12', 'Reistijd_akkoord_groottes_12bis', 1, 0)
      this.updateQuestionTitles5(this.TotalSeconds, 'Reistijd_zekerheid_groottes_23');
      this.updateQuestionTitles5(this.TotalSeconds, 'Reistijd_zekerheid_groottes_23bis');
    }

    if (
      options.name === 'Reistijd_groottes_12' ||                         //TRIGGER VISUALISATIE VAN GROOTTE VRAGEN - REISTIJDEN
      options.name === 'Reistijd_groottes_12bis'
    ) {
      this.currentSize = value;
      //changeGlobal3(value);
      this.TotalSeconds2 = 0;
      this.reistijdratio2 = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds2 += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio2 = this.TotalSeconds / this.TotalSeconds2
      if (this.reistijdratio2 < 1) { // throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); 
        tempTijdValidator = false;
      } else {
        tempTijdValidator = true;
      }
      if (options.name === 'Reistijd_groottes_12bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio2,
          1,
          0,
          'size'
        );
      }
      this.updateQuestionTitles5(this.TotalSeconds2, 'Reistijd_zekerheid_groottes_12');
      this.updateQuestionTitles5(this.TotalSeconds2, 'Reistijd_zekerheid_groottes_12bis');
    }

    if (this.goeie_rang === true) {                                                 //FORMULERING ZEKERHEID VRAGEN: VERIFIEER OF ZON-STER GROOTSTE IS
      if (options.name === 'Afstanden_34') {
        this.updateQuestionTitles4(value, 'Zekerheid_afstanden_34')
      }
      if (options.name === 'Afstanden_34bis') {
        this.updateQuestionTitles4(value, 'Zekerheid_afstanden_34bis')
      }
    }
    else {
      if (options.name === 'Afstanden_34') {
        this.updateQuestionTitles3(value, 'Zekerheid_afstanden_34')
      }
      if (options.name === 'Afstanden_34bis') {
        this.updateQuestionTitles3(value, 'Zekerheid_afstanden_34bis')
      }
    }


    if (options.name === 'Afstanden_23') {                                          //FORMULERING OVERIGE ZEKERHEID VRAGEN
      this.updateQuestionTitles3(value, 'Zekerheid_afstanden_23')
    } else if (options.name === 'Afstanden_23bis') {
      this.updateQuestionTitles3(value, 'Zekerheid_afstanden_23bis')
    } else if (options.name === 'Afstanden_12') {
      this.updateQuestionTitles3(value, 'Zekerheid_afstanden_12')
    } else if (options.name === 'Afstanden_12bis') {
      this.updateQuestionTitles3(value, 'Zekerheid_afstanden_12bis')
    } else if (options.name === 'First_variation_moondistance') {
      this.updateQuestionTitles30(value, 'Zekerheid_variatie_maanafstand')
    } else if (options.name === 'Second_variation_moondistance') {
      this.updateQuestionTitles30(value, 'Zekerheid_variatie_maanafstandbis')
    } else if (options.name === 'First_variation_sundistance') {
      this.updateQuestionTitles30(value, 'Zekerheid_variatie_zonafstand')
    } else if (options.name === 'Second_variation_sundistance') {
      this.updateQuestionTitles30(value, 'Zekerheid_variatie_zonafstandbis')
    } 
    
    else if (options.name === 'Groottes_23') {
      this.updateQuestionTitles_certainty_sizes23(value, 'Zekerheid_groottes_23')
    } else if (options.name === 'Groottes_23bis') {
      this.updateQuestionTitles_certainty_sizes23(value, 'Zekerheid_groottes_23bis')
    } else if (options.name === 'Groottes_12') {
      this.updateQuestionTitles_certainty_sizes12(value, 'Zekerheid_groottes_12')
    } else if (options.name === 'Groottes_12bis') {
      this.updateQuestionTitles_certainty_sizes12(value, 'Zekerheid_groottes_12bis')
    }

        else if (options.name === 'Extra_vraag_23') {
      this.updateQuestionTitles_certainty_distance23(value, 'Zekerheid_extravraag_23')
    } else if (options.name === 'Extra_vraag_23bis') {
      this.updateQuestionTitles_certainty_distance23(value, 'Zekerheid_extravraag_23bis')
    } else if (options.name === 'Extra_vraag_12') {
      this.updateQuestionTitles_certainty_distance12(value, 'Zekerheid_extravraag_12')
    } else if (options.name === 'Extra_vraag_12bis') {
      this.updateQuestionTitles_certainty_distance12(value, 'Zekerheid_extravraag_12bis')
    }
  }

  //UITSCHRIJVEN VAN AFSTANDEN VRAGEN FORMULERING
  updateQuestionTitles(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(
        question1).title = `You previously indicated that the distance '${value[value2]}' is smaller than the distance '${value[value1]}'. How many times smaller do you think the distance '${value[value2]}' is compared to the distance '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(
        question1).description = `Illustrative example: the distance 'Brussels - Antwerp' (± 50km) is about 4 times smaller than the distance 'Brussels - Amsterdam' (± 200km).`;

      this.surveyModel.getQuestionByName(
        question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How many times smaller is the distance '${value[value2]}' compared to the distance '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(
        question2).description = `Illustrative example: the distance 'Brussels - Antwerp' (± 50km) is about 4 times smaller than the distance 'Brussels - Amsterdam' (± 200km).`;

      this.surveyModel.getQuestionByName(
        question3).title = `If we draw your previous answer to scale, it looks like this. The entire line segment represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you agree with this visualization, or would you prefer to change your answer?`;

      this.surveyModel.getQuestionByName(
        question4).title = `Now that you have given a new answer, it looks like this to scale. The entire line segment still represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you now agree with this visualization? If not, adjust your answer above until you are satisfied with the drawing.`;

    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(
        question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' kleiner is dan de afstand '${value[value1]}'. Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(
        question1).description = `Voorbeeld ter verduidelijking: de afstand 'Brussel - Antwerpen' (± 50km) is ongeveer 4 keer kleiner dan de afstand 'Brussel - Amsterdam' (± 200km).`;

      this.surveyModel.getQuestionByName(
        question2).title = `Als je niet akkoord gaat met de vorige tekening op schaal, wat is dan een beter antwoord? Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}'? `;
      this.surveyModel.getQuestionByName(
        question2).description = `Voorbeeld ter verduidelijking: de afstand 'Brussel - Antwerpen' (± 50km) is ongeveer 4 keer kleiner dan de afstand 'Brussel - Amsterdam' (± 200km).`;


      this.surveyModel.getQuestionByName(
        question3).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ga je akkoord met deze voorstelling, of wil je je antwoord nog veranderen?`;

      this.surveyModel.getQuestionByName(
        question4).title = `Wanneer je een nieuw antwoord ingeeft (en op enter drukt), zie je de voorstelling hierboven veranderen. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ga je nu wel akkoord met deze voorstelling? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
    
      } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(
        question1).title = `Du angav just att avståndet '${value[value2]}' är mindre än avståndet '${value[value1]}'. Hur många gånger mindre är avståndet '${value[value2]}' än avståndet '${value[value1]}' enligt dig?`;
      this.surveyModel.getQuestionByName(
        question1).description = `Exempel för att förtydliga: Avståndet 'Rosendal - Stenhagen' (± 7 km) är ungefär 10 gånger mindre än avståndet 'Uppsala - Stockholm' (± 70 km).`;

      this.surveyModel.getQuestionByName(
        question2).title = `Om du inte håller med om att den föregående ritningen är skalenlig, vad tror du skulle vara ett bättre svar? Hur många gånger mindre är avståndet '${value[value2]}' än avståndet '${value[value1]}'? `;
      this.surveyModel.getQuestionByName(
        question2).description = `Exempel för att förtydliga: Avståndet 'Rosendal - Stenhagen' (± 7 km) är ungefär 10 gånger mindre än avståndet 'Uppsala - Stockholm' (± 70 km).`;


      this.surveyModel.getQuestionByName(
        question3).title = `Om vi plottar ditt tidigare svar i skala ser det ut så här. Hela linjesegmentet representerar avståndet '${value[value1]}'. Den del av linjesegmentet som ligger mellan den vänstra kanten och den röda linjen representerar avståndet '${value[value2]}'. Håller du med om den här visualiseringen, eller vill du ändra ditt svar?`;

      this.surveyModel.getQuestionByName(
        question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Hela linjesegmentet representerar fortfarande avståndet '${value[value1]}'. Den del av linjesegmentet som ligger mellan den vänstra kanten och den röda linjen representerar avståndet '${value[value2]}'. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
  }

  updateQuestionTitlesaantaltussen(value:any, question1:string, question2: string, value1:number, value2:number) {
    if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Hoeveer keer past de ${value[value1]} maximaal in de afstand tussen de ${value[value2]} en de ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question2).title = `Hier kan je een nieuw antwoord geven op de vraag: Hoeveer keer past de ${value[value1]} maximaal in de afstand tussen de ${value[value2]} en de ${value[value1]}?`;
    }
  }

  updateQuestionTitleslaatsteafst(value: any, question1: string, value1: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that '${value[value1]}' was the smallest distance in the list. Can you estimate how long this distance is in kilometers?`;
    }
    else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat '${value[value1]}' de kleinste afstand uit de rij was. Kan je inschatten hoe groot deze afstand is in kilometers?`;
    }
    else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du angav tidigare att '${value[value1]}' var det minsta avståndet i listan. Kan du uppskatta hur stort detta avstånd är i kilometer?`;
    }
  }

  updateQuestionTitleslaatstegrootte(value: any, question1:string, value1:number = 0) {
    if (taal === "Nederlands") {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de ${value[value1]} het kleinste object uit de rij was. Kan je inschatten hoe groot de diameter van de ${value[value1]} is in kilometers?`;
    } else if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that the ${value[value1]} was the smallest object in the list. Can you estimate how large the diameter of the ${value[value1]} in kilometers?`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du nämnde tidigare att ${value[value1]} var det minsta objektet i listan. Kan du uppskatta hur stor diametern på ${value[value1]} är i kilometer?`;
    }
  }

  updateQuestionTitlesRTafst(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    console.log(value, question1, question2, question3, question4, value1, value2, "1");
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that '${value[value1]}' was the largest distance in the list, and the distance '${value[value2]}' was the second largest. Imagine a hypothetical rocket can cover the distance '${value[value1]}' in 4 years (approximately 1500 days). How long do you think it would take for the rocket to cover the distance '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `You can express your answer in any time unit, or a combination of multiple time units. For example, you could perfectly answer '1 week, 7 hours, and 5 minutes'. Note: you don't need to "calculate" your answer. If, for instance, you want to answer 1 year, you don't need to write '1 year, 52 weeks, 365 days, etc.', as all these times would then be added together as the answer. So, it's enough to then just enter '1 year'.`;
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How long would it take the rocket to cover the distance '${value[value2]}', knowing it takes 4 years to cover the distance '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `If we convert your previous answer about the rocket's travel time into a distance and draw it to scale, it looks like this. The entire line segment represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you have given a new answer, this is what it looks like to scale. The entire line segment still represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you now agree with this visualization? If not, adjust your answer above until you are satisfied with the drawing.`;

    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat '${value[value1]}' de grootste afstand uit de rij was, en de afstand '${value[value2]}' de tweede grootste. Stel je voor dat een denkbeeldige raket de afstand '${value[value1]}' kan afleggen op 4 jaar tijd (± 1500 dagen). Hoe lang zou die raket dan doen over de afstand '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden. Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 365 dagen, ...' enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij 4 jaar doet over de afstand '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van de raket omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je voor. Ben jantwoord liever nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;

    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du angav just att '${value[value1]}' var det största avståndet från listan och att avståndet '${value[value2]}' var det näst största. Föreställ dig att en tänkt raket skulle kunna tillryggalägga avståndet  '${value[value1]}' på 4 år (± 1500 dagar). Hur lång tid skulle det då ta för den raketen att tillryggalägga avståndet '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `Du kan uttrycka ditt svar i vilken tidsenhet som helst, eller i en kombination av flera tidsenheter. Du kan t.ex. svara "1 vecka, 7 timmar och 5 minuter". Observera att du inte behöver "räkna igenom" ditt svar. Om du t.ex. vill svara 1 år behöver du inte skriva '1 år, 52 veckor, 365 dagar, ...' och så vidare, eftersom alla dessa tider kommer att adderas till ditt svar. Det räcker alltså med att bara skriva '1 år'. `
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om den tidigare skalenliga teckningen, vad skulle då vara ett bättre svar tycker du? Hur lång tid tar det för raketen att färdas avståndet '${value[value2]}', om du vet att den tar 4 år för att färdas avståndet '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi omvandlar ditt tidigare svar om raketens restid till en sträcka och ritar ut det i skala, ser det ut så här. Hela linjen representerar avståndet '${value[value1]}'. Delen av linjen mellan vänsterkanten och det röda strecket representerar avståndet  '${value[value2]}'. Håller du med om denna visualisering, eller vill du hellre ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Hela linjesegmentet representerar fortfarande avståndet '${value[value1]}'. Den del av linjesegmentet som ligger mellan den vänstra kanten och den röda linjen representerar avståndet '${value[value2]}'. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;

    }
  }

  updateQuestionTitlesRTafst2(value: any, reistijd: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    console.log(value, question1, question2, question3, question4, value1, value2, "2");
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that the distance '${value[value2]}' was even smaller than the distance '${value[value1]}'. Imagine your previous answer was exactly correct, and the hypothetical rocket can cover the distance '${value[value1]}' in ${formatObject(reistijd)}. How long do you think it would then take for the rocket to cover the distance '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `You can express your answer in any time unit, or a combination of multiple time units.`;
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How long would it take the rocket to cover the distance '${value[value2]}', knowing that it takes ${formatObject(reistijd)} to cover the distance '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `If we convert your previous answer about the rocket's travel time into a distance and draw it to scale, it looks like this. The entire line segment represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you have given a new answer, this is what it looks like to scale. The entire line segment still represents the distance '${value[value1]}'. The part of the line segment between the left edge and the red stripe represents the distance '${value[value2]}'. Do you now agree with this visualization? If not, adjust your answer above until you are satisfied with the drawing.`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' nog kleiner was dan de afstand '${value[value1]}'. Stel je voor dat je vorige antwoord exact juist was, en dat de denkbeeldige raket de afstand '${value[value1]}' dus kan afleggen op ${formatObject(reistijd)}. Hoe lang zou die raket dan doen over de afstand '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden.`; //Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 365 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij ${formatObject(reistijd)} doet over de afstand '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van de raket omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du nämnde nyss att avståndet '${value[value2]}' var mindre än avståndet '${value[value1]}'. Tänk dig att ditt tidigare svar var exakt korrekt, och att den hypotetiska raketen kan färdas avståndet '${value[value1]}' på ${formatObject(reistijd)}. Hur lång tid skulle den raketen då ta för att färdas avståndet '${value[value2]}'?`;
      this.surveyModel.getQuestionByName(question1).description = `Du kan uttrycka ditt svar i vilken tidsenhet som helst, eller i en kombination av flera tidsenheter.`; //Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 365 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om den tidigare skalenliga teckningen, vad skulle då vara ett bättre svar tycker du? Hur lång tid tar det för raketen att färdas avståndet '${value[value2]}', om du vet att den tar ${formatObject(reistijd)} för att färdas avståndet '${value[value1]}'?`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi omvandlar ditt tidigare svar om raketens restid till en sträcka och ritar ut det i skala, ser det ut så här. Hela linjen representerar avståndet '${value[value1]}'. Delen av linjen mellan vänsterkanten och det röda strecket representerar avståndet '${value[value2]}'. Håller du med om denna visualisering, eller vill du hellre ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Hela linjesegmentet representerar fortfarande avståndet '${value[value1]}'. Den del av linjesegmentet som ligger mellan den vänstra kanten och den röda linjen representerar avståndet '${value[value2]}'. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
  }

  updateQuestionTitlesRTgrts(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously ranked the ${value[value2]} as a smaller celestial body than the ${value[value1]}. Imagine that a hypothetical airplane can fly a full circle around the ${value[value1]} in 1 day (24 hours). How long would it take the airplane to fly a full circle around the ${value[value2]}?`;
      this.surveyModel.getQuestionByName(question1).description = `The airplane always flies just above the surface of the celestial bodies, so you don't need to account for extra distance due to the altitude of the flight.`;
      //this.surveyModel.getQuestionByName(question1).description += `You can express your answer in any time unit, or a combination of multiple time units. For example, you could perfectly answer '1 week, 7 hours, and 5 minutes'. Note: you don't need to "calculate" your answer. If, for instance, you want to answer 1 year, you don't need to write '1 year, 52 weeks, 365 days, etc.', as all these times would be added together as the answer. So, it's enough to just enter '1 year'.`
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How long would it take the airplane to fly around the ${value[value2]}, knowing that it takes 1 day to fly around the ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `If we convert your previous answer about the airplane's travel time into a size and draw it to scale, it looks like this. The large sphere on the right represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you've given a new answer, this is what it looks like to scale. The large sphere on the right still represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je rangschikte daarnet de ${value[value2]} als een kleiner hemellichaam dan de ${value[value1]}. Stel je voor dat een denkbeeldig vliegtuig een volledig toertje rond de ${value[value1]} kan vliegen op 1 dag tijd (24 uur). Hoe lang zou dat vliegtuig er dan over doen om een volledig toertje rond de ${value[value2]} te vliegen?`;
      this.surveyModel.getQuestionByName(question1).description = `Het vliegtuig vliegt steeds vlak boven het oppervlak van de hemellichamen, dus je hoeft geen rekening te houden met extra afstand vanwege de hoogte van de vlucht.`
      //this.surveyModel.getQuestionByName(question1).description += `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden. Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 356 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet het vliegtuig over een toertje rond de ${value[value2]}, als je weet dat hij 1 dag doet over een toertje rond de ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van het vliegtuig omrekenen naar een grootte en op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du rangordnade tidigare ${value[value2]} som en mindre himlakropp än ${value[value1]}. Anta att ett hypotetiskt flygplan kan flyga ett helt varv runt ${value[value1]} på 1 dag (24 timmar). Hur lång tid skulle det flygplanet då ta för att flyga ett helt varv runt ${value[value2]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Eftersom flygplanet flyger precis ovanför ytan av himlakropparna behöver du inte ta hänsyn till extra avstånd på grund av flyghöjden.`
      //this.surveyModel.getQuestionByName(question1).description += `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden. Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 356 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om den tidigare skalenliga teckningen, vad skulle då vara ett bättre svar tycker du? Hur lång tid tar flygplanet att flyga ett varv runt ${value[value2]}, om du vet att det tar 1 dag för att flyga ett varv runt ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi omvandlar ditt tidigare svar om flygplansrestiden till en storlek och ritar ut det i skala, ser det ut så här. Den stora sfären till höger representerar ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du med om denna visualisering, eller vill du hellre ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Här representerar den stora sfären till höger fortfarande ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
  }
  updateQuestionTitlesRTgrts2(value: any, reistijd: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that the ${value[value2]} was even smaller than the ${value[value1]}. Imagine your previous answer was exactly correct, and that the hypothetical airplane can fly a full circle around the ${value[value1]} in ${formatObject(reistijd)}. How long would it take for the airplane to fly a full circle around the ${value[value2]}?`;
      this.surveyModel.getQuestionByName(question1).description = `The airplane always flies just above the surface of the celestial bodies, so you don't need to account for extra distance due to the altitude of the flight.`;
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How long would it take the airplane to fly around the ${value[value2]}, knowing that it takes ${formatObject(reistijd)} to fly around the ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `If we convert your previous answer about the airplane's travel time into a size and draw it to scale, it looks like this. The large sphere on the right represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you've given a new answer, this is what it looks like to scale. The large sphere on the right still represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de ${value[value2]} nog kleiner was dan de ${value[value1]}. Stel je voor dat je vorige antwoord exact juist was, en dat het denkbeeldige vliegtuig dus een toertje rond de ${value[value1]} kan vliegen op ${formatObject(reistijd)}. Hoe lang zou het vliegtuig dan doen over een toertje rond de ${value[value2]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Het vliegtuig vliegt steeds vlak boven het oppervlak van de hemellichamen, dus je hoeft geen rekening te houden met extra afstand vanwege de hoogte van de vlucht.`
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet het vliegtuig over een toertje rond de ${value[value2]}, als je weet dat hij ${formatObject(reistijd)} doet over een toertje rond de ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van het vliegtuig omrekenen naar een grootte en op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du nämnde tidigare att ${value[value2]} var mindre än ${value[value1]}. Tänk dig att ditt tidigare svar var exakt korrekt, och att det hypotetiska flygplanet kan flyga ett varv runt ${value[value1]} på ${formatObject(reistijd)}. Hur lång tid skulle flygplanet då ta för att flyga ett varv runt ${value[value2]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Eftersom flygplanet flyger precis ovanför ytan av himlakropparna behöver du inte ta hänsyn till extra avstånd på grund av flyghöjden.`
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om den tidigare skalenliga teckningen, vad skulle då vara ett bättre svar tycker du? Hur lång tid tar flygplanet att flyga ett varv runt ${value[value2]}, om du vet att det tar ${formatObject(reistijd)} för att flyga ett varv runt ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi omvandlar ditt tidigare svar om flygplansrestiden till en storlek och ritar ut det i skala, ser det ut så här. Den stora sfären till höger representerar ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du med om denna visualisering, eller vill du hellre ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Här representerar den stora sfären till höger fortfarande ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
  }

  //UITSCHRIJVEN VAN GROOTTE VRAGEN FORMULERING
  updateQuestionTitles2(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that the ${value[value2]} is smaller than the ${value[value1]}. How many times smaller is the diameter of the ${value[value2]} than the diameter of the ${value[value1]} according to you?`;
      this.surveyModel.getQuestionByName(question1).description = `Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).`;
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How many times smaller is the diameter of the ${value[value2]} than the diameter of the ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question2).description = `Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).`;
      this.surveyModel.getQuestionByName(question3).title = `If we draw your previous answer to scale, it looks like this. The large sphere on the right represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you've given a new answer, this is what it looks like to scale. The large sphere on the right still represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.`;

      } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de ${value[value2]} kleiner is dan de ${value[value1]}. Hoeveel keer kleiner is de diameter van de ${value[value2]} dan de diameter van de ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Voorbeeld ter verduidelijking: de diameter van een tennisbal (± 6cm) is ongeveer 4 keer kleiner dan de diameter van een basketbal (± 24cm).`;
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord gaat met de vorige tekening op schaal, wat is dan een beter antwoord? Hoeveel keer kleiner is de diameter van de ${value[value2]} dan de diameter van de ${value[value1]}? `;
      this.surveyModel.getQuestionByName(question2).description = `Voorbeeld ter verduidelijking: de diameter van een tennisbal (± 6cm) is ongeveer 4 keer kleiner dan de diameter van een basketbal (± 24cm).`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoorden op schaal uittekenen, dan ziet dat er zo uit. De gele bol rechts stelt hier de ${value[value1]} voor, en de blauwe bol links stelt de ${value[value2]} voor. Zowel de groottes van de bollen als de afstand ertussen zijn op schaal getekend. Ga je akkoord met deze voorstelling, of wil je je antwoorden nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Wanneer je een nieuw antwoord ingeeft (en op enter drukt), zie je de voorstelling hierboven veranderen. De gele bol rechts stelt hier nog steeds de ${value[value1]} voor, en de blauwe bol links stelt de ${value[value2]} voor. Zowel de groottes van de bollen als de afstand ertussen zijn op schaal getekend. Ga je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoorden hierboven aan totdat je tevreden bent over de tekening.`;
    
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du angav nyss att ${value[value2]} är mindre än ${value[value1]}. Enligt dig, hur många gånger mindre är diametern på ${value[value2]} än diametern på ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Exempel för att förtydliga: diametern på en tennisboll (± 6 cm) är ungefär 4 gånger mindre än diametern på en basketboll (± 24 cm).`;
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om att den föregående ritningen är skalenlig, vad tror du skulle vara ett bättre svar? Hur många gånger mindre är diametern på ${value[value2]} än diametern på ${value[value1]}? `;
      this.surveyModel.getQuestionByName(question2).description = `Exempel för att förtydliga: diametern på en tennisboll (± 6 cm) är ungefär 4 gånger mindre än diametern på en basketboll (± 24 cm).`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi plottar ditt tidigare svar i skala ser det ut så här. Här representerar den stora sfären till höger ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du med om denna visualisering, eller skulle du vilja ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Här representerar den stora sfären till höger fortfarande ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
    }

    updateQuestionTitles20(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You previously indicated that the ${value[value2]} is smaller than the ${value[value1]}. How many times smaller is the diameter of the ${value[value2]} than the diameter of the ${value[value1]} according to you?`;
      this.surveyModel.getQuestionByName(question1).description = `Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).`;
      this.surveyModel.getQuestionByName(question2).title = `If you do not agree with the previous scaled drawing, what do you think would be a better answer? How many times smaller is the diameter of the ${value[value2]} than the diameter of the ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question2).description = `Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).`;
      this.surveyModel.getQuestionByName(question3).title = `If we draw your previous answer to scale, it looks like this. The large sphere on the right represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you agree with this visualization, or would you prefer to change your answer?`;
      this.surveyModel.getQuestionByName(question4).title = `Now that you've given a new answer, this is what it looks like to scale. The large sphere on the right still represents the ${value[value1]}, and the smaller sphere on the left represents the ${value[value2]}. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.`;

      } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de ${value[value2]} kleiner is dan de ${value[value1]}. Hoeveel keer kleiner is de diameter van de ${value[value2]} dan de diameter van de ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Voorbeeld ter verduidelijking: de diameter van een tennisbal (± 6cm) is ongeveer 4 keer kleiner dan de diameter van een basketbal (± 24cm).`;
      this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat is dan een beter antwoord? Hoeveel keer kleiner is de diameter van de ${value[value2]} dan de diameter van de ${value[value1]}? `;
      this.surveyModel.getQuestionByName(question2).description = `Voorbeeld ter verduidelijking: de diameter van een tennisbal (± 6cm) is ongeveer 4 keer kleiner dan de diameter van een basketbal (± 24cm).`;
      this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoorden op schaal uittekenen, dan ziet dat er zo uit. De blauwe bol rechts stelt hier de ${value[value1]} voor, en de grijze bol links stelt de ${value[value2]} voor. Zowel de groottes van de bollen als de afstand ertussen zijn op schaal getekend. Ga je akkoord met deze voorstelling, of wil je je antwoorden nog veranderen?`;
      this.surveyModel.getQuestionByName(question4).title = `Wanneer je een nieuw antwoord ingeeft (en op enter drukt), zie je de voorstelling hierboven veranderen. De blauwe bol rechts stelt hier nog steeds de ${value[value1]} voor, en de grijze bol links stelt de ${value[value2]} voor. Zowel de groottes van de bollen als de afstand ertussen zijn op schaal getekend. Ga je nu wel akkoord met deze voorstelling? Zo niet, pas dan je antwoorden hierboven aan totdat je tevreden bent over de tekening.`;
    
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du angav nyss att ${value[value2]} är mindre än ${value[value1]}. Enligt dig, hur många gånger mindre är diametern på ${value[value2]} än diametern på ${value[value1]}?`;
      this.surveyModel.getQuestionByName(question1).description = `Exempel för att förtydliga: diametern på en tennisboll (± 6 cm) är ungefär 4 gånger mindre än diametern på en basketboll (± 24 cm).`;
      this.surveyModel.getQuestionByName(question2).title = `Om du inte håller med om att den föregående ritningen är skalenlig, vad tror du skulle vara ett bättre svar? Hur många gånger mindre är diametern på ${value[value2]} än diametern på ${value[value1]}? `;
      this.surveyModel.getQuestionByName(question2).description = `Exempel för att förtydliga: diametern på en tennisboll (± 6 cm) är ungefär 4 gånger mindre än diametern på en basketboll (± 24 cm).`;
      this.surveyModel.getQuestionByName(question3).title = `Om vi plottar ditt tidigare svar i skala ser det ut så här. Här representerar den stora sfären till höger ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du med om denna visualisering, eller skulle du vilja ändra ditt svar?`;
      this.surveyModel.getQuestionByName(question4).title = `Nu när du har gett ett nytt svar ser det ut så här i skala. Här representerar den stora sfären till höger fortfarande ${value[value1]}, och den mindre sfären till vänster representerar ${value[value2]}. Håller du nu med om denna visualisering? Om inte, justera ditt svar ovan tills du är nöjd med ritningen.`;
    }
    }

  updateQuestionTitles3(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered ${value} to the previous question. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

    updateQuestionTitles_certainty_sizes12(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered that the diameter of the Moon is ${value} times smaller than the diameter of the Earth. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net dat de diameter van de Maan ${value} keer kleiner is dan die van de Aarde. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

    updateQuestionTitles_certainty_distance12(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered that the Earth maximally fits ${value} times in the distance between the Earth and the Moon. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net dat de Aarde maximaal ${value} keer in de afstand tussen de Aarde en de Maan past. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

      updateQuestionTitles_certainty_sizes23(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered that the diameter of the Earth is ${value} times smaller than the diameter of the Sun. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net dat de diameter van de Aarde ${value} keer kleiner is dan die van de Zon. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

    updateQuestionTitles_certainty_distance23(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered that the Sun maximally fits ${value} times in the distance between the Earth and the Sun. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net dat de Zon maximaal ${value} keer in de afstand tussen de Aarde en de Zon past. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }
  updateQuestionTitles30(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    let maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : Number((value * 1.5).toFixed(1)));
    if (maxValue > 100) {maxValue = 100}
    if (maxValue === 0) {maxValue = 2}
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered ${value} to the previous question. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
      //this.surveyModel.getQuestionByName(question1).title = 'Hoe zeker ben je van deze antwoorden?';  //THIS IS FOR 2026 VERSION, SWITCH BACK 
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

  updateQuestionTitles4(value: number, question1: string) {          //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    const minValue = (value * 0.1 % 1 === 0 ? (value * 0.1) : (value * 0.1).toFixed(1));
    const maxValue = (value * 10 % 1 === 0 ? (value * 10) : (value * 10).toFixed(1));
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered ${value} to the previous question. How certain are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade just ${value} på den föregående frågan. Hur säker är du på att det exakt rätta svaret ligger mellan ${minValue} och ${maxValue}?`;
    }
  }

  updateQuestionTitles5(value: number, question1: string) { 
    //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered ${formatObject(convertSeconds(value))} to the previous question. How certain are you that the exact correct answer is more than ${formatObject(convertSeconds(value * 0.5))}, but less than ${formatObject(convertSeconds(value * 1.5))}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net ${formatObject(convertSeconds(value))} op de vorige vraag. Hoe zeker ben je ervan dat het juiste antwoord meer is dan ${formatObject(convertSeconds(value * 0.5))}, maar minder is dan ${formatObject(convertSeconds(value * 1.5))}?`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade precis ${formatObject(convertSeconds(value))} på föregående fråga. Hur säker är du på att det exakta svaret är mer än ${formatObject(convertSeconds(value * 0.5))}, men mindre än ${formatObject(convertSeconds(value * 1.5))}?`;
    }        
  }

  updateQuestionTitles6(value: number, question1: string) {
    //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    if (taal === "English") {
      this.surveyModel.getQuestionByName(question1).title = `You just answered ${formatObject(convertSeconds(value))} to the previous question. How certain are you that the exact correct answer is more than ${formatObject(convertSeconds(value * 0.1))}, but less than ${formatObject(convertSeconds(value * 10))}?`;
    } else if (taal === "Nederlands") {
      this.surveyModel.getQuestionByName(question1).title = `Je antwoordde net ${formatObject(convertSeconds(value))} op de vorige vraag. Hoe zeker ben je ervan dat het juiste antwoord meer is dan ${formatObject(convertSeconds(value * 0.1))}, maar minder is dan ${formatObject(convertSeconds(value * 10))}?`;
    } else if (taal === "Swedish") {
      this.surveyModel.getQuestionByName(question1).title = `Du svarade precis ${formatObject(convertSeconds(value))} på föregående fråga. Hur säker är du på att det exakta svaret är mer än ${formatObject(convertSeconds(value * 0.1))}, men mindre än ${formatObject(convertSeconds(value * 10))}?`;
    }  
  }


  handleAfterRenderPage(options: any) {
    //UPDATEN VISUALISATIES OP BASIS VAN PAGINAS
    const object = options.page.jsonObj;
    if (object.name === 'page4' || object.name === 'page7' || object.name === 'page10') {      
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        1,
        0,
        'distance'
      );
    }

    if (object.name === 'Initial_explanation_page_moon' || object.name === 'Initial_explanation_page_sun') {
      console.log('test1')
      setTimeout(() => this.initializeCanvas(), 0);
    }

    if (object.name === 'page19') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        1,
        0,
        'distance'
      );
    }
    if (object.name === 'page22') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        1,
        0,
        'distance'
      );
    }
    if (object.name === 'page25') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio3,
        1,
        0,
        'distance'
      );
    }
    if (object.name === 'page13' || object.name == 'page14') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        aardestussen,
        0,
        'size1'
      )
    }
    if (object.name === 'page16' || object.name === 'page17') {
      this.visualisationService.triggerVisualisation(
        //this.currentSize,
        newsizeanswer,
        aardestussen,
        0,
        'size2',
      )
      console.log(newsizeanswer, aardestussen)
    }


    if (object.name === 'page28') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        aardestussen,
        0,
        'size'
      )
    }
    if (object.name === 'page31') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        aardestussen,
        0,
        'size'
      )
    }

    if (object.name === 'variation_moon_inputpage') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        aardestussen,
        0,
        'size2'
      )
    }

    if (object.name === 'variation_sun_inputpage') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        aardestussen,
        0,
        'size1'
      )
    }

    if (object.name === 'first_visualisation_moondistance' || object.name === 'second_visualisation_moondistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (object.name === 'first_visualisation_sundistance' || object.name === 'second_visualisation_sundistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size12'
      )
    }
      

    if (object.name !== 'page4' && object.name !== 'page7' && object.name !== 'page10' && object.name !== 'page13' && object.name !== 'page14' && object.name !== 'page16' && object.name !== 'page17' && object.name !== 'page19' && object.name !== 'page22' && object.name !== 'page25' && object.name !== 'page28' && object.name !== 'page31' && object.name !== 'variation_moon_inputpage' && object.name !== 'variation_sun_inputpage') {
      this.visualisationService.triggerHideVisualisation();
    }
    

    if (object.name === 'first_visualisation_moondistance'|| object.name === 'second_visualisation_moondistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (object.name === 'first_visualisation_sundistance' || object.name === 'second_visualisation_sundistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size12'
      )
    }
      

    if (object.name !== 'page4' && object.name !== 'page7' && object.name !== 'page10' && object.name !== 'page13' && object.name !== 'page14' && object.name !== 'page16' && object.name !== 'page17' && object.name !== 'page19' && object.name !== 'page22' && object.name !== 'page25' && object.name !== 'page28' && object.name !== 'page31' && object.name !== 'first_visualisation_moondistance' && object.name !== 'second_visualisation_moondistance' && object.name !== 'first_visualisation_sundistance' && object.name !== 'second_visualisation_sundistance' && object.name !== 'variation_moon_inputpage' && object.name !== 'variation_sun_inputpage') {
      this.visualisationService.triggerHideVisualisation();
    }
  }

  

// get showImage(): boolean {
//   const pageName = this.surveyModel?.currentPage?.name;
//   return pageName === 'Image_page' || pageName === 'second_evaluation' || pageName === 'third_evaluation';
// }

// get showImage2(): boolean {
//   const pageName = this.surveyModel?.currentPage?.name;
//   return pageName === 'Image_page' || pageName ==='Image_page2' || pageName === 'second_evaluation2' || pageName === 'third_evaluation2';
// }


  handleAfterRenderQuestion(options: any) {
    if (options.question.jsonObj.name === 'Akkoord_afstanden_34bis' || options.question.jsonObj.name === 'Akkoord_afstanden_23bis' || options.question.jsonObj.name === 'Akkoord_afstanden_12bis') {               //waarom is er geen analoog van deze code voor sizes??
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        1,
        0,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_34bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        1,
        0,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_23bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        1,
        0,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_12bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio3,
        1,
        0,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_groottes_23bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        1,
        0,
        'size'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_groottes_12bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        1,
        0,
        'size'
      );
    }

    if (options.question.jsonObj.name === 'uitleg_conceptcartoon_Sun2' || options.question.jsonObj.name === 'Second_image_equator_evaluation_sun' || options.question.jsonObj.name === 'Second_image_hemisphere_evaluation' || options.question.jsonObj.name === 'Second_image_elliptic_evaluation_sun' || options.question.jsonObj.name === 'Second_image_refraction_evaluation_sun' || options.question.jsonObj.name === 'Second_otherexplanation_apparentsun') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size12'
      )
    }

      if (options.question.jsonObj.name === 'uitleg_conceptcartoon2' || options.question.jsonObj.name === 'Second_image_equator_evaluation' || options.question.jsonObj.name === 'Second_image_horizon_evaluation' || options.question.jsonObj.name === 'Second_image_elliptic_evaluation' || options.question.jsonObj.name === 'Second_image_refraction_evaluation' || options.question.jsonObj.name === 'Second_otherexplanation_apparentmoon') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        aardestussen,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (options.question.jsonObj.name === 'uitleg_conceptcartoon3' || options.question.jsonObj.name === 'Third_image_equator_evaluation' || options.question.jsonObj.name === 'Third_image_horizon_evaluation' || options.question.jsonObj.name === 'Third_image_elliptic_evaluation' || options.question.jsonObj.name === 'Third_image_refraction_evaluation' || options.question.jsonObj.name === 'Third_otherexplanation_apparentmoon') {
      this.visualisationService.triggerVisualisation2(
        3.67,
        31.8,
        2,
        10.4,
        'size22'
      )
    }

    if (options.question.jsonObj.name === 'uitleg_conceptcartoon_Sun3' || options.question.jsonObj.name === 'Third_image_equator_evaluation_sun' || options.question.jsonObj.name === 'Third_image_hemisphere_evaluation' || options.question.jsonObj.name === 'Third_image_elliptic_evaluation_sun' || options.question.jsonObj.name === 'Third_image_refraction_evaluation_sun' || options.question.jsonObj.name === 'Third_otherexplanation_apparentsun') {
      this.visualisationService.triggerVisualisation2(
        109,
        109.2,
        1,
        3.3,
        'size12'
      )
    }      
  }

}

