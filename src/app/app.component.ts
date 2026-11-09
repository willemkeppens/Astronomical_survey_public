import { DatabaseService } from './services/database.service';
import { VisualisationService } from './services/visualisation.service';                  //INITIALIZING THE SURVEY
import { Component, OnInit } from '@angular/core';
import { Model, FunctionFactory } from 'survey-core';
import { json } from './json_2026';

const taal: String = "English";

let newdistanceanswer = 0;                        //DEFINE SOME GLOBAL VARIABLES FOR THE VISUALIZATIONS
let newsizeanswer = 0;
let newvariationanswer = 0;


function changeGlobal4(newVal: any) {                //FUNCTIONS THE CHANGE VALUES OF GLOBAL VARIABLES
  newdistanceanswer = newVal;
}

function changeGlobal5(newVal: any) {
  newsizeanswer = newVal;
}

function changeGlobal6(newVal: any) {
  newvariationanswer = newVal
}



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',           //INTRODUCING SUPPORTING .HTML AND .SCSS FILES
  styleUrls: ['./app.component.scss'],
})


export class AppComponent implements OnInit {
  lastDrawingDataUrl: string | null = null;            
  title = 'My First Survey';
  currentSize = 0;       //SET STARTING VALUES OF LOCAL VARIABLES
  currentvariation = 0;
  surveyModel!: Model;

  ranked_sizes = 0;
  constructor(public visualisationService: VisualisationService, public databaseService: DatabaseService) { }

  ngOnInit() {
    this.initializeSurvey();
    this.surveyModel.onCurrentPageChanged.add(() => {
      this.scrollToTop(); //STRESS THAT EACH PAGE SHOULD BE LOADED AT THE TOP, SO THAT VISALUZATION ARE CERTAINLY VISIBLE
    });
  }

  scrollToTop() {         //DEFINE SCROLL TO TOP FUNCTION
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
    survey.onValueChanged.add((sender: any, options: any) => {           //ALLOW QUESTIONS AND VISUALS TO BE RENDERED THROUGHOUT THE SURVEY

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

  get showCanvas(): boolean {                                         //DESIGN THE BLANC CANVAS ON WHICH STUDENTS CAN DRAW IN THE OPEN-ENDED QUESTIONS ON APPARENT SIZE VARIATIONS TO ILLUSTRATE THEIR ANSWERS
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

      // This now updates the correct variable in your class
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
  }                                                             //END OF CANVAS-RELATED

  currentQuestionName: string = '';

  handleValueChanged(options: any) {
    //console.log('handleValueChanged fired', options);

    const value = options.value;
  

    if (options.name === 'ranking_sizes') {
      let value2 = value.slice();

      this.ranked_sizes = value2;
      if (value2[0] === 'Moon' && value2[1] === 'Earth') {
        this.surveyModel.setVariable('correct_ranking_sizes', true)                //DECIDE WHETHER STUDENTS CORRECTLY RANKED MOON, EARTH AND SUN TO INCREASING SIZES, IMPORTANT FOR FURTHER SURVEY LOGIC
      }
      else {
        this.surveyModel.setVariable('correct_ranking_sizes', false)
      }

    }



    else if (
      options.name === 'Distance_Earth_Moon'
    ) {
      const value = options.value
      changeGlobal4(value)

      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Distance_Earth_Moon_bis');         //ADOPT VARIABLE OF EARTH-MOON DISTANCE DPENDING ON STUDENTS' ANSWERS

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Distance_Earth_Moon_bis', value);
      }
    }

    else if (
      options.name === 'Distance_Earth_Sun'
    ) {
      const value = options.value
      changeGlobal4(value)

      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Distance_Earth_Sun_bis');          //ADOPT VARIABLE OF EARTH-SUN DISTANCE DPENDING ON STUDENTS' ANSWERS

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Distance_Earth_Sun_bis', value);
      }
    }

    else if (options.name === 'Distance_Earth_Sun_bis') {
      changeGlobal4(value)
      if (this.surveyModel.currentPage?.name === 'page14') {                      //TRIGGER VISUALIZATION OF EARTH-SUN SYSTEM
        this.visualisationService.triggerVisualisation(
          newsizeanswer,
          newdistanceanswer,
          0,
          'size1'
        );
      }
    }

    else if (options.name === 'Distance_Earth_Moon_bis') {
      changeGlobal4(value)
      if (this.surveyModel.currentPage?.name === 'page17') {                  //TRIGGER VISUALIZATION OF EARTH-MOON SYSTEM
        this.visualisationService.triggerVisualisation(
          newsizeanswer,
          newdistanceanswer,
          0,
          'size2'
        );
      }
    }


    else if (
      options.name === 'Sizes_Earth_Sun' ||                                    
      options.name === 'Sizes_Earth_Sun_bis'
    ) {
      const value = options.value;
      this.currentSize = value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Sizes_Earth_Sun_bis');            //ADOPT VARIABLE OF EARTH-MOON SIZE CONTRAST DPENDING ON STUDENTS' ANSWERS
      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Sizes_Earth_Sun_bis', value);
      }

      this.currentSize = value;
      if (options.name === 'Sizes_Earth_Sun_bis') {
        changeGlobal5(value)
        if (this.surveyModel.currentPage?.name === 'page14') {                       //TRIGGER VISUALIZATION OF EARTH-SUN SYSTEM
          this.visualisationService.triggerVisualisation(
            this.currentSize,
            newdistanceanswer,
            0,
            'size1'
          );
        }
      }
    }

    else if (
      options.name === 'Sizes_Earth_Moon' ||
      options.name === 'Sizes_Earth_Moon_bis'
    ) {
      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Sizes_Earth_Moon_bis');              //ADOPT VARIABLE OF EARTH-MOON SIZE CONTRAST DPENDING ON STUDENTS' ANSWERS

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Sizes_Earth_Moon_bis', value);
      }

      this.currentSize = value;
      if (options.name === 'Sizes_Earth_Moon_bis') {
        changeGlobal5(value)
        if (this.surveyModel.currentPage?.name === 'page17') {
          this.visualisationService.triggerVisualisation(                          //TRIGGER VISUALIZATION OF EARTH-MOON SYSTEM
            this.currentSize,
            newdistanceanswer,
            0,
            'size2'
          );
        }
      }
    }

    else if (
      options.name === 'Variation_moondistance' ||
      options.name === 'Variation_moondistance_bis'
    ) {

      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Variation_moondistance_bis');                  //ADOPT VARIABLE OF EARTH-MOON DISTANCE VARIATION DPENDING ON STUDENTS' ANSWERS

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Variation_moondistance_bis', value);
      }

      if (options.name === 'Variation_moondistance_bis') {
        changeGlobal6(value)
        if (this.surveyModel.currentPage?.name === 'second_visualisation_moondistance') {
          this.visualisationService.triggerVisualisation2(                                   //TRIGGER VISUALIZATION OF EARTH-MOON SYSTEM
            newsizeanswer,
            newdistanceanswer,
            0,
            newvariationanswer,
            'size22'
          );
        }
      }
    }

    else if (
      options.name === 'Variation_sundistance' ||
      options.name === 'Variation_sundistance_bis'
    ) {

      const value = options.value;
      this.currentSize = value;

      const q2 = this.surveyModel.getQuestionByName('Variation_sundistance_bis');                          //ADOPT VARIABLE OF EARTH-SUN DISTANCE DPENDING ON STUDENTS' ANSWERS

      if (q2 && !q2['isModified']) {
        this.surveyModel.setValue('Variation_sundistance_bis', value);
      }
      if (options.name === 'Variation_sundistance_bis') {
        changeGlobal6(value)
        if (this.surveyModel.currentPage?.name === 'second_visualisation_sundistance') {
          this.visualisationService.triggerVisualisation2(                                  //TRIGGER VISUALIZATION OF EARTH-SUN SYSTEM
            newsizeanswer,
            newdistanceanswer,
            0,
            newvariationanswer,
            'size12'
          );
        }
      }
    }


   if (options.name === 'Variation_moondistance') {
      this.updateQuestionTitles30(value, 'Certainty_variation_moondistance')                    //CUSTOMIZE FORMULATION OF QUESTIONS ON CERTAINTY LEVELS
    } else if (options.name === 'Variation_moondistance_bis') {
      this.updateQuestionTitles30(value, 'Certainty_variation_moondistance_bis')
    } else if (options.name === 'Variation_sundistance') {
      this.updateQuestionTitles30(value, 'Certainty_variation_sundistance')
    } else if (options.name === 'Variation_sundistance_bis') {
      this.updateQuestionTitles30(value, 'Certainty_variation_sundistance_bis')
    }

    else if (options.name === 'Sizes_Earth_Sun') {
      this.updateQuestionTitles_certainty_sizes23(value, 'Certainty_sizes_Earth_Sun')
    } else if (options.name === 'Sizes_Earth_Sun_bis') {
      this.updateQuestionTitles_certainty_sizes23(value, 'Certainty_sizes_Earth_Sun_bis')
    } else if (options.name === 'Sizes_Earth_Moon') {
      this.updateQuestionTitles_certainty_sizes12(value, 'Certainty_sizes_Earth_Moon')
    } else if (options.name === 'Sizes_Earth_Moon_bis') {
      this.updateQuestionTitles_certainty_sizes12(value, 'Certainty_sizes_Earth_Moon_bis')
    }

    else if (options.name === 'Distance_Earth_Sun') {
      this.updateQuestionTitles_certainty_distance23(value, 'Certainty_distance_Earth_Sun')
    } else if (options.name === 'Distance_Earth_Sun_bis') {
      this.updateQuestionTitles_certainty_distance23(value, 'Certainty_distance_Earth_Sun_bis')
    } else if (options.name === 'Distance_Earth_Moon') {
      this.updateQuestionTitles_certainty_distance12(value, 'Certainty_distance_Earth_Moon')
    } else if (options.name === 'Distance_Earth_Moon_bis') {
      this.updateQuestionTitles_certainty_distance12(value, 'Certainty_distance_Earth_Moon_bis')
    }
  }


  updateQuestionTitles_certainty_sizes12(value: number, question1: string) {                           //SPECIFY THE EXACT FORMULATION OF EACH CERAINTY-ASSESSMENT QUESTION
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    this.surveyModel.getQuestionByName(question1).title = `You just answered that the diameter of the Moon is ${value} times smaller than the diameter of the Earth. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
  }

  updateQuestionTitles_certainty_distance12(value: number, question1: string) {        
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    this.surveyModel.getQuestionByName(question1).title = `You just answered that the Earth maximally fits ${value} times in the distance between the Earth and the Moon. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
  }

  updateQuestionTitles_certainty_sizes23(value: number, question1: string) {        
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    this.surveyModel.getQuestionByName(question1).title = `You just answered that the diameter of the Earth is ${value} times smaller than the diameter of the Sun. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
  }

  updateQuestionTitles_certainty_distance23(value: number, question1: string) {        
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    this.surveyModel.getQuestionByName(question1).title = `You just answered that the Sun maximally fits ${value} times in the distance between the Earth and the Sun. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
  }

  updateQuestionTitles30(value: number, question1: string) {        
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    let maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : Number((value * 1.5).toFixed(1)));
    if (maxValue > 100) { maxValue = 100 }
    if (maxValue === 0) { maxValue = 2 }
    this.surveyModel.getQuestionByName(question1).title = `You just answered ${value} to the previous question. How sure are you that the exact correct answer lies between ${minValue} and ${maxValue}?`;
  }


  handleAfterRenderPage(options: any) {                             //UPDATING OF VISUALIZATIONS BASED ON PAGE NUMBERS/NAMES
    const object = options.page.jsonObj;

    if (object.name === 'Initial_explanation_page_moon' || object.name === 'Initial_explanation_page_sun') {
      setTimeout(() => this.initializeCanvas(), 0);
    }

    
    if (object.name === 'page13' || object.name == 'page14') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        newdistanceanswer,
        0,
        'size1'
      )
    }
    if (object.name === 'page16' || object.name === 'page17') {
      this.visualisationService.triggerVisualisation(
        //this.currentSize,
        newsizeanswer,
        newdistanceanswer,
        0,
        'size2',
      )
    }


    if (object.name === 'variation_moon_inputpage') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        newdistanceanswer,
        0,
        'size2'
      )
    }

    if (object.name === 'variation_sun_inputpage') {
      this.visualisationService.triggerVisualisation(
        newsizeanswer,
        newdistanceanswer,
        0,
        'size1'
      )
    }

    if (object.name === 'first_visualisation_moondistance' || object.name === 'second_visualisation_moondistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (object.name === 'first_visualisation_sundistance' || object.name === 'second_visualisation_sundistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size12'
      )
    }


    if (object.name !== 'page13' && object.name !== 'page14' && object.name !== 'page16' && object.name !== 'page17' && object.name !== 'page19' && object.name !== 'page22' && object.name !== 'page25' && object.name !== 'page28' && object.name !== 'page31' && object.name !== 'variation_moon_inputpage' && object.name !== 'variation_sun_inputpage') {
      this.visualisationService.triggerHideVisualisation();
    }


    if (object.name === 'first_visualisation_moondistance' || object.name === 'second_visualisation_moondistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (object.name === 'first_visualisation_sundistance' || object.name === 'second_visualisation_sundistance') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size12'
      )
    }


    if (object.name !== 'page13' && object.name !== 'page14' && object.name !== 'page16' && object.name !== 'page17' && object.name !== 'page19' && object.name !== 'page22' && object.name !== 'page25' && object.name !== 'page28' && object.name !== 'page31' && object.name !== 'first_visualisation_moondistance' && object.name !== 'second_visualisation_moondistance' && object.name !== 'first_visualisation_sundistance' && object.name !== 'second_visualisation_sundistance' && object.name !== 'variation_moon_inputpage' && object.name !== 'variation_sun_inputpage') {
      this.visualisationService.triggerHideVisualisation();
    }
  }



  handleAfterRenderQuestion(options: any) {
    if (options.question.jsonObj.name === 'explanation_conceptcartoon_Sun2' || options.question.jsonObj.name === 'Second_image_equator_evaluation_sun' || options.question.jsonObj.name === 'Second_image_hemisphere_evaluation' || options.question.jsonObj.name === 'Second_image_elliptic_evaluation_sun' || options.question.jsonObj.name === 'Second_image_refraction_evaluation_sun' || options.question.jsonObj.name === 'Second_otherexplanation_apparentsun') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size12'
      )
    }

    if (options.question.jsonObj.name === 'explanation_conceptcartoon2' || options.question.jsonObj.name === 'Second_image_equator_evaluation' || options.question.jsonObj.name === 'Second_image_horizon_evaluation' || options.question.jsonObj.name === 'Second_image_elliptic_evaluation' || options.question.jsonObj.name === 'Second_image_refraction_evaluation' || options.question.jsonObj.name === 'Second_otherexplanation_apparentmoon') {
      this.visualisationService.triggerVisualisation2(
        newsizeanswer,
        newdistanceanswer,
        0,
        newvariationanswer,
        'size22'
      )
    }

    if (options.question.jsonObj.name === 'explanation_conceptcartoon3' || options.question.jsonObj.name === 'Third_image_equator_evaluation' || options.question.jsonObj.name === 'Third_image_horizon_evaluation' || options.question.jsonObj.name === 'Third_image_elliptic_evaluation' || options.question.jsonObj.name === 'Third_image_refraction_evaluation' || options.question.jsonObj.name === 'Third_otherexplanation_apparentmoon') {
      this.visualisationService.triggerVisualisation2(
        3.67,
        31.8,
        2,
        10.4,
        'size22'
      )
    }

    if (options.question.jsonObj.name === 'explanation_conceptcartoon_Sun3' || options.question.jsonObj.name === 'Third_image_equator_evaluation_sun' || options.question.jsonObj.name === 'Third_image_hemisphere_evaluation' || options.question.jsonObj.name === 'Third_image_elliptic_evaluation_sun' || options.question.jsonObj.name === 'Third_image_refraction_evaluation_sun' || options.question.jsonObj.name === 'Third_otherexplanation_apparentsun') {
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

