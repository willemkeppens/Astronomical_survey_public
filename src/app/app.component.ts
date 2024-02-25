import { VisualisationService } from './services/visualisation.service';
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

  constructor (public visualisationService:VisualisationService ){}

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
        survey.getQuestionByName("Afstanden_34").title = `Je gaf net aan dat '${value[3]}' de grootste afstand was, en '${value[2]}' de tweede grootste. Hoeveel keer kleiner is de afstand '${value[2]}' dan afstand '${value[3]}' denk je?`;
        survey.getQuestionByName("Afstanden_34").description = `Bijvoorbeeld: 2 betekent dat '${value[2]}' de helft is van '${value[3]}', 10 betekent dat het 1/10e is, enzovoort.`;

        survey.getQuestionByName("Afstanden_34bis").title =  `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[2]}' dan de afstand '${value[3]}'? `
        survey.getQuestionByName("Afstanden_34bis").description = `Bijvoorbeeld: 2 betekent dat '${value[2]}' de helft is van '${value[3]}', 10 betekent dat het 1/10e is, enzovoort.`;
        
        survey.getQuestionByName("Afstanden_23").title = `Je gaf daarnet ook aan dat de afstand '${value[1]}' nog kleiner is dan de afstand '${value[2]}'. Hoeveel keer kleiner is de afstand '${value[1]}' dan de afstand '${value[2]}' denk je?`;
        survey.getQuestionByName("Afstanden_23").description = `Bijvoorbeeld: 2 betekent dat '${value[1]}' de helft is van '${value[2]}', 10 betekent dat het 1/10e is, enzovoort.`;
        
        survey.getQuestionByName("Afstanden_23bis").title =  `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[1]}' dan de afstand '${value[2]}'? `
        survey.getQuestionByName("Afstanden_23bis").description = `Bijvoorbeeld: 2 betekent dat '${value[1]}' de helft is van '${value[2]}', 10 betekent dat het 1/10e is, enzovoort.`;
        
        survey.getQuestionByName("Afstanden_12").title = `Je gaf daarnet ook aan dat de afstand '${value[0]}' nog kleiner is dan de afstand '${value[1]}'. Hoeveel keer kleiner is de afstand '${value[0]}' dan de afstand '${value[1]}' denk je?`;
        survey.getQuestionByName("Afstanden_12").description = `Bijvoorbeeld: 2 betekent dat '${value[0]}' de helft is van '${value[1]}', 10 betekent dat het 1/10e is, enzovoort.`;
        
        survey.getQuestionByName("Afstanden_12bis").title =  `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[0]}' dan de afstand '${value[1]}'? `
        survey.getQuestionByName("Afstanden_12bis").description = `Bijvoorbeeld: 2 betekent dat '${value[0]}' de helft is van '${value[1]}', 10 betekent dat het 1/10e is, enzovoort.`;
        
      }
    if (options.name === "Afstanden_34") {
        let value = options.value;
        this.currentSize = value;
    }
    })

    survey.onValueChanged.add((sender:any, options:any) => {
      if (options.name === "rangschikking_groottes") {
        // Get the selected values
        let value2 = options.value;
        
        // Set the title of the text question dynamically
        survey.getQuestionByName("Groottes_23").title = `Je gaf daarnet aan dat de straal van de ${value2[1]} kleiner is dan die van de ${value2[2]}. Hoeveel keer kleiner is de straal van de ${value2[1]} dan de straal van de ${value2[2]} denk je?`;
        survey.getQuestionByName("Groottes_23").description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value2[1]} de helft is van de straal van de ${value2[2]}, 10 betekent dat het 1/10e is, enzovoort.`;

        survey.getQuestionByName("Groottes_23bis").title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de straal van de ${value2[1]} dan de straal van de ${value2[2]}?`;
        survey.getQuestionByName("Groottes_23bis").description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value2[1]} de helft is van de straal van de ${value2[2]}, 10 betekent dat het 1/10e is, enzovoort.`;

        survey.getQuestionByName("Groottes_12").title = `Je gaf daarnet aan dat de straal van de ${value2[0]} kleiner is dan die van de ${value2[1]}. Hoeveel keer kleiner is de straal van de ${value2[0]} dan de straal van de ${value2[1]} denk je?`;
        survey.getQuestionByName("Groottes_12").description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value2[0]} de helft is van de straal van de ${value2[1]}, 10 betekent dat het 1/10e is, enzovoort.`;

        survey.getQuestionByName("Groottes_12bis").title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de straal van de ${value2[0]} dan de straal van de ${value2[1]}?`;
        survey.getQuestionByName("Groottes_12bis").description = `Bijvoorbeeld: 2 betekent dat de straal van de ${value2[0]} de helft is van de straal van de ${value2[1]}, 10 betekent dat het 1/10e is, enzovoort.`;

                
        }
      if (options.name === "Groottes_23") {
          let value = options.value;
          this.currentSize = value;
      }
      })
  


    survey.onAfterRenderPage.add((sender:any, options:any) => {
      let object = options.page.jsonObj;
      if (object.name === "page4") {
        this.visualisationService.triggerVisualisation(this.currentSize);
      }
    })
    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
  }
}
