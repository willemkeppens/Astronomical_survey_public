import { Component, OnInit } from "@angular/core";
import { Model } from "survey-core";
import {json} from "./json";

const surveyJson = json;

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent implements OnInit {
  title = "My First Survey";
  currentSize = 0;
  surveyModel!: Model;
  alertResults(sender: { data: any; }) {
    const results = JSON.stringify(sender.data);
    alert(results);
  }
  ngOnInit() {
    const survey = new Model(surveyJson);
    survey.focusFirstQuestionAutomatic = false;

    survey.onValueChanged.add((sender:any, options:any) => {
      if (options.name === "rangschikking_afstanden") {
        // Get the selected values
        let value = options.value;

        // Set the title of the text question dynamically
        survey.getQuestionByName("Afstanden_34").title = `Je gaf net aan dat ${value[3]} de grootste afstand was, en ${value[2]} de tweede grootste. Hoeveel keer kleiner is afstand ${value[2]} dan afstand ${value[3]}?`;
    }
    if (options.name === "Afstanden_34") {
        let value = options.value;
        this.currentSize = value;
    }
    })
    survey.onAfterRenderPage.add((sender:any, options:any) => {
      let object = options.page.jsonObj;
      if (object.name === "page4") {
        console.log(this.currentSize);
      }
    })
    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
  }
}
