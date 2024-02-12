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
  surveyModel!: Model;
  alertResults(sender: { data: any; }) {
    const results = JSON.stringify(sender.data);
    alert(results);
  }
  ngOnInit() {
    const survey = new Model(surveyJson);
    survey.focusFirstQuestionAutomatic = false;

    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
  }
}
