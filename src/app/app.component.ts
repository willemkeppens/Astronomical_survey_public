import { VisualisationService } from './services/visualisation.service';
import { Component, OnInit } from "@angular/core";
import { Model } from "survey-core";
import { json } from "./json";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent implements OnInit {
  title = "My First Survey";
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
      this.handleValueChanged(options);
    });

    survey.onAfterRenderPage.add((sender: any, options: any) => {
      this.handleAfterRenderPage(options);
    });

    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
  }

  handleValueChanged(options: any) {
    const value = options.value;
    if (options.name === "rangschikking_afstanden") {
      this.updateQuestionTitles(value, "Afstanden_34", "Afstanden_34bis");
      this.updateQuestionTitles(value, "Afstanden_23", "Afstanden_23bis");
      this.updateQuestionTitles(value, "Afstanden_12", "Afstanden_12bis");
    } else if (options.name === "Afstanden_34") {
      this.currentSize = value;
    } else if (options.name === "rangschikking_groottes") {
      this.updateQuestionTitles(value, "Groottes_23", "Groottes_23bis");
      this.updateQuestionTitles(value, "Groottes_12", "Groottes_12bis");
    }
  }

  updateQuestionTitles(value: any, question1: string, question2: string) {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de afstand '${value[3]}' de grootste was, en '${value[2]}' de tweede grootste. Hoeveel keer kleiner is de afstand '${value[2]}' dan afstand '${value[3]}' denk je?`;
    this.surveyModel.getQuestionByName(question1).description = `Bijvoorbeeld: 2 betekent dat '${value[2]}' de helft is van '${value[3]}', 10 betekent dat het 1/10e is, enzovoort.`;

    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[2]}' dan de afstand '${value[3]}'? `;
    this.surveyModel.getQuestionByName(question2).description = `Bijvoorbeeld: 2 betekent dat '${value[2]}' de helft is van '${value[3]}', 10 betekent dat het 1/10e is, enzovoort.`;
  }

  handleAfterRenderPage(options: any) {
    const object = options.page.jsonObj;
    if (object.name === "page4") {
      this.visualisationService.triggerVisualisation(this.currentSize, 'size');
    }
  }

  alertResults(sender: { data: any }) {
    const results = JSON.stringify(sender.data);
    alert(results);
  }
}
