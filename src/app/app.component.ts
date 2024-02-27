import { VisualisationService } from './services/visualisation.service';
import { Component, OnInit } from '@angular/core';
import { Model } from 'survey-core';
import { json } from './json';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'My First Survey';
  currentSize = 0;
  surveyModel!: Model;

  constructor(public visualisationService: VisualisationService) {}

  ngOnInit() {
    this.initializeSurvey();
  }
  

  initializeSurvey() {
    const survey = new Model(json);
    survey.focusFirstQuestionAutomatic = false;

    survey.onValueChanged.add((sender: any, options: any) => {
      console.log("changed");
      this.handleValueChanged(options);
    });

    survey.onAfterRenderPage.add((sender: any, options: any) => {
      this.handleAfterRenderPage(options);
    });

    survey.onAfterRenderQuestion.add((sender: any, options: any) => {
      this.handleAfterRenderQuestion(options);
    });

    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
  }

  handleValueChanged(options: any) {
    const value = options.value;
    if (options.name === 'rangschikking_afstanden') {
      this.updateQuestionTitles(value, 'Afstanden_34', 'Afstanden_34bis', 3, 2);
      this.updateQuestionTitles(value, 'Afstanden_23', 'Afstanden_23bis', 2, 1);
      this.updateQuestionTitles(value, 'Afstanden_12', 'Afstanden_12bis', 1, 0);
    } else if (
      options.name === 'Afstanden_34' ||
      options.name === 'Afstanden_34bis'
    ) {
      this.currentSize = value;
      if (options.name === 'Afstanden_34bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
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
          'distance'
        );
    }
     
    } else if (
      options.name === 'Afstanden_12' ||
      options.name === 'Afstanden_12bis'
    ) {
      this.currentSize = value;
      if (options.name === 'Afstanden_12bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          'distance'
        );
    }
     
    } else if (options.name === 'rangschikking_groottes') {
      this.updateQuestionTitles2(value, 'Groottes_23', 'Groottes_23bis', 'Akkoord_groottes_23', 'Akkoord_groottes_23bis', 2, 1);
      this.updateQuestionTitles2(value, 'Groottes_12', 'Groottes_12bis', 'Akkoord_groottes_12', 'Akkoord_groottes_12bis', 1, 0);
    }
  }

  

  updateQuestionTitles(value: any, question1: string, question2: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1
    ).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' kleiner is dat de afstand '${value[value1]}'. Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}' denk je?`;
    this.surveyModel.getQuestionByName(
      question1
    //).description = `Bijvoorbeeld: 2 betekent dat '${value[value2]}' de helft is van '${value[value1]}', 10 betekent dat het 1/10e is, enzovoort.`;
    ).description = `Voorbeeld ter verduidelijking: de afstand 'Brussel - Antwerpen' (± 50km) is ongeveer 4 keer kleiner dan de afstand 'Brussel - Amsterdam' (± 200km).`;

    this.surveyModel.getQuestionByName(
      question2
    ).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}'? `;
    this.surveyModel.getQuestionByName(
      question2
    ).description = `Bijvoorbeeld: 2 betekent dat '${value[value2]}' de helft is van '${value[value1]}', 10 betekent dat het 1/10e is, enzovoort.`;
  }

  updateQuestionTitles2(value: any, question1: string, question2: string, question3: string, question4: string,  value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1
    ).title = `Je gaf daarnet aan dat de ${value[value2]} kleiner is dan de ${value[value1]}. Hoeveel keer kleiner is de straal van de ${value[value2]} dan de straal van de ${value[value1]} denk je?`;
    this.surveyModel.getQuestionByName(
      question1
    ).description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value[value2]} de helft is van die van de ${value[value1]}, 10 betekent dat het 1/10e is, enzovoort.`;

    this.surveyModel.getQuestionByName(
      question2
    ).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de straal van de ${value[value2]} dan de straal van de ${value[value1]}? `;
    this.surveyModel.getQuestionByName(
      question2
    ).description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value[value2]} de helft is van die van de ${value[value1]}, 10 betekent dat het 1/10e is, enzovoort.`;

    this.surveyModel.getQuestionByName(
      question3
    ).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;

    this.surveyModel.getQuestionByName(
      question4
    ).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;
  }

  handleAfterRenderPage(options: any) {
    const object = options.page.jsonObj;
    if (object.name === 'page4' || object.name === 'page7' || object.name === 'page10') {
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'distance'
      );
    }
    if (object.name !== 'page4' && object.name !== 'page7' && object.name !== 'page10') {
      this.visualisationService.triggerHideVisualisation();
    }
  }

  handleAfterRenderQuestion(options: any) {
    if (options.question.jsonObj.name === 'Akkoord_afstanden_34bis' || options.question.jsonObj.name === 'Akkoord_afstanden_23bis' || options.question.jsonObj.name === 'Akkoord_afstanden_12bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'distance'
      );
    }
  }


  alertResults(sender: { data: any }) {
    const results = JSON.stringify(sender.data);
    alert(results);
  }
}
