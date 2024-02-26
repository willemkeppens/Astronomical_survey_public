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
      this.updateQuestionTitles(value, 'Afstanden_23', 'Afstanden_23bis', 3, 2);
      this.updateQuestionTitles(value, 'Afstanden_12', 'Afstanden_12bis', 3, 2);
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
    } else if (options.name === 'rangschikking_groottes') {
      this.updateQuestionTitles(value, 'Groottes_23', 'Groottes_23bis', 3, 2);
      this.updateQuestionTitles(value, 'Groottes_12', 'Groottes_12bis', 3, 2);
    }
  }

  

  updateQuestionTitles(value: any, question1: string, question2: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1
    ).title = `Je gaf daarnet aan dat de afstand '${value[value1]}' de grootste was, en '${value[value2]}' de tweede grootste. Hoeveel keer kleiner is de afstand '${value[value2]}' dan afstand '${value[value1]}' denk je?`;
    this.surveyModel.getQuestionByName(
      question1
    ).description = `Bijvoorbeeld: 2 betekent dat '${value[value2]}' de helft is van '${value[value1]}', 10 betekent dat het 1/10e is, enzovoort.`;

    this.surveyModel.getQuestionByName(
      question2
    ).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}'? `;
    this.surveyModel.getQuestionByName(
      question2
    ).description = `Bijvoorbeeld: 2 betekent dat '${value[value2]}' de helft is van '${value[value1]}', 10 betekent dat het 1/10e is, enzovoort.`;
  }

  handleAfterRenderPage(options: any) {
    const object = options.page.jsonObj;
    if (object.name === 'page4') {
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'distance'
      );
    }
    if (object.name !== 'page4') {
      this.visualisationService.triggerHideVisualisation();
    }
  }

  handleAfterRenderQuestion(options: any) {
    if (options.question.jsonObj.name === 'Akkoord_afstanden_34bis') {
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
