import { DatabaseService } from './services/database.service';
import { VisualisationService } from './services/visualisation.service';
import { Component, OnInit } from '@angular/core';
import { Model, FunctionFactory } from 'survey-core';
import { json } from './json';

let tijdValidator = true;
let tempTijdValidator = tijdValidator;

const titleDivider = "||";
function updateStringComponents(_: any, options: any) {
    options.htmlElement.querySelectorAll('.sv-string-viewer').forEach((el: any) => {
        const text = el.innerText;
        if (text.indexOf(titleDivider) > -1) {
            const strings = text.split(titleDivider);
            el.title = strings[1];
            el.title += "\n" + strings[0];
        }
    });
}

let eerstereistijd = { "seconds": 2, "hours": 5, "months": 3 };   //RANDOM EERSTE REISTIJD INSTELLEN ALS GLOBAL VARIABLE
let tweedereistijd = { "seconds": 2, "hours": 5, "months": 1 };   //RANDOM TWEEDE REISTIJD INSTELLEN ALS GLOBAL VARIABLE
let derdereistijd = { "seconds": 2, "hours": 5, "months": 1 };

function changeGlobal(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  eerstereistijd = newVal;
}
function changeGlobal2(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  tweedereistijd = newVal;
}
function changeGlobal3(newVal: any) {                //FUNCTIE OM GLOBAL VARIABLES TE VERANDEREN
  derdereistijd = newVal;
}

function formatObject(obj: { [key: string]: number }): string {
  const unitOrder: string[] = ["jaren", "maanden", "weken", "dagen", "uren", "minuten", "seconden"];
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
}

const conversionFactors: { [key: string]: number } = {
  "seconden": 1,
  "minuten": 60,
  "uren": 3600,
  "dagen": 86400,
  "weken": 604800,
  "jaren": 31536000
};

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
    result["seconden"] = (result["seconden"] || 0) + parseFloat(seconds.toFixed(decimalPlaces));
  }

  return result;
}



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})


export class AppComponent implements OnInit {
  title = 'My First Survey';
  currentSize = 0;
  goeie_rang = false;
  surveyModel!: Model;

  conversionFactors: { [key: string]: number } = {
    "seconden": 1,
    "minuten": 60,
    "uren": 3600,
    "dagen": 86400,
    "weken": 604800,
    "jaren": 31536000
  };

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

    survey.onAfterRenderQuestion.add(updateStringComponents);
    survey.onComplete.add((sender, options) => {
        console.log(JSON.stringify(sender.data, null, 3));
    });

  }

  alertResults(sender: { data: any }) {
    const results = JSON.stringify(sender.data);
    this.databaseService.addAnswer(sender.data);
    alert(results);
  }


  handleValueChanged(options: any) {
    const value = options.value;
    if (options.name === 'rangschikking_afstanden') {
      this.updateQuestionTitles(value, 'Afstanden_34', 'Afstanden_34bis', 'Akkoord_afstanden_34', 'Akkoord_afstanden_34bis', 3, 2);     //FORMULERING VAN AFSTANDEN VRAGEN
      this.updateQuestionTitles(value, 'Afstanden_23', 'Afstanden_23bis', 'Akkoord_afstanden_23', 'Akkoord_afstanden_23bis', 2, 1);
      this.updateQuestionTitles(value, 'Afstanden_12', 'Afstanden_12bis', 'Akkoord_afstanden_12', 'Akkoord_afstanden_12bis', 1, 0);
      this.updateQuestionTitlesRTafst(value, 'Reistijd_afstanden_34', 'Reistijd_afstanden_34bis', 'Reistijd_akkoord_afstanden_34', 'Reistijd_akkoord_afstanden_34bis', 3, 2);
      this.gerangschikte_afstanden = value
      //this.updateQuestionTitlesRTafst2(value, 'Reistijd_afstanden_23', 'Reistijd_afstanden_23bis', 'Reistijd_akkoord_afstanden_23', 'Reistijd_akkoord_afstanden_23bis', 2, 1)
      if (value[3] === 'Zon - Volgende ster') {
        this.goeie_rang = true;
      }

    } else if (options.name === 'rangschikking_groottes') {
      let value2 = value.slice()
      let index = value2.indexOf('Volgende ster');
      value2.splice(index, 1);
      this.updateQuestionTitles2(value2, 'Groottes_23', 'Groottes_23bis', 'Akkoord_groottes_23', 'Akkoord_groottes_23bis', 2, 1);        //FORMULERING VAN GROOTTE VRAGEN
      this.updateQuestionTitles2(value2, 'Groottes_12', 'Groottes_12bis', 'Akkoord_groottes_12', 'Akkoord_groottes_12bis', 1, 0);
      this.updateQuestionTitlesRTgrts(value2, 'Reistijd_groottes_23', 'Reistijd_groottes_23bis', 'Reistijd_akkoord_groottes_23', 'Reistijd_akkoord_groottes_23bis', 2, 1);
      this.gerangschikte_groottes = value2
    }

   if (options.name === 'Naam') {
    console.log("Hello \nWorld")
      this.updateQuestionTitlesIntro('Info_scherm_start')
   }

    else if (
      options.name === 'Afstanden_34' ||                         //TRIGGER VISUALISATIE VAN AFSTANDEN VRAGEN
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
      console.log('test')
      this.currentSize = value;
      if (options.name === 'Groottes_23bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          'size'
        );
      }

    }

    else if (
      options.name === 'Groottes_12' ||
      options.name === 'Groottes_12bis'
    ) {
      console.log('test')
      this.currentSize = value;
      if (options.name === 'Groottes_12bis') {
        this.visualisationService.triggerVisualisation(
          this.currentSize,
          'size'
        );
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
    } else if (options.name === 'Groottes_23') {
      this.updateQuestionTitles3(value, 'Zekerheid_groottes_23')
    } else if (options.name === 'Groottes_23bis') {
      this.updateQuestionTitles3(value, 'Zekerheid_groottes_23bis')
    } else if (options.name === 'Groottes_12') {
      this.updateQuestionTitles3(value, 'Zekerheid_groottes_12')
    } else if (options.name === 'Groottes_12bis') {
      this.updateQuestionTitles3(value, 'Zekerheid_groottes_12bis')
    }
  }

  //UITSCHRIJVEN VAN AFSTANDEN VRAGEN FORMULERING
  updateQuestionTitles(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' kleiner is dan de afstand '${value[value1]}'. Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}' volgens jou?`;
    this.surveyModel.getQuestionByName(
      question1).description = `Voorbeeld ter verduidelijking: de afstand 'Brussel - Antwerpen' (± 50km) is ongeveer 4 keer kleiner dan de afstand 'Brussel - Amsterdam' (± 200km).`;

    this.surveyModel.getQuestionByName(
      question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}'? `;
    this.surveyModel.getQuestionByName(
      question2).description = `Voorbeeld ter verduidelijking: de afstand 'Brussel - Antwerpen' (± 50km) is ongeveer 4 keer kleiner dan de afstand 'Brussel - Amsterdam' (± 200km).`;


    this.surveyModel.getQuestionByName(
      question3).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;

    this.surveyModel.getQuestionByName(
      question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  updateQuestionTitlesRTafst(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat '${value[value1]}' de grootste afstand uit de rij was, en de afstand '${value[value2]}' de tweede grootste. Stel je voor dat een denkbeeldige raket de afstand '${value[value1]}' kan afleggen op 4 jaar tijd (± 1500 dagen). Hoe lang zou die raket dan doen over de afstand '${value[value2]}'?`;
    this.surveyModel.getQuestionByName(question1).description = `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden. Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 365 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij 4 jaar doet over de afstand '${value[value1]}'?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van de raket omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  updateQuestionTitlesRTafst2(value: any, reistijd: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' nog kleiner was dan de afstand '${value[value1]}'. Stel je voor dat je vorige antwoord exact juist was, en dat de denkbeeldige raket de afstand '${value[value1]}' dus kan afleggen op ${formatObject(reistijd)}. Hoe lang zou die raket dan doen over de afstand '${value[value2]}'?`;
    this.surveyModel.getQuestionByName(question1).description = `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden.`; //Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 365 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij ${formatObject(reistijd)} doet over de afstand '${value[value1]}'?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van de raket omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  updateQuestionTitlesRTgrts(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(question1).title = `Je rangschikte daarnet de ${value[value2]} als een kleiner hemellichaam dan de ${value[value1]}. Stel je voor dat een denkbeeldig vliegtuig een volledig toertje rond de ${value[value1]} kan vliegen op 1 dag tijd (24 uur). Hoe lang zou dat vliegtuig er dan over doen om een volledig toertje rond de ${value[value2]} te vliegen?`;
    this.surveyModel.getQuestionByName(question1).description = `Het vliegtuig vliegt steeds vlak boven het oppervlak van de hemellichamen, dus je hoeft geen rekening te houden met extra afstand vanwege de hoogte van de vlucht.`
    //this.surveyModel.getQuestionByName(question1).description += `Je mag je antwoord uitdrukken in eender welke tijdseenheid, of in een combinatie van meerdere tijdseenheden. Je zou bijvoorbeeld perfect '1 week, 7 uur en 5 minuten' kunnen antwoorden. Let op: je hoeft je antwoord niet "door te rekenen". Als je bijvoorbeeld 1 jaar wilt antwoorden, dan hoef je niet '1 jaar, 52 weken, 356 dagen, ..." enzovoort te schrijven, want dan worden al deze tijden opgeteld als antwoord. Het is dus voloende om dan gewoon '1 jaar' in te voeren. `
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet het vliegtuig over een toertje rond de ${value[value2]}, als je weet dat hij 1 dag doet over een toertje rond de ${value[value1]}?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van het vliegtuig omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }
  updateQuestionTitlesRTgrts2(value: any, reistijd: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de ${value[value2]} nog kleiner was dan de ${value[value1]}. Stel je voor dat je vorige antwoord exact juist was, en dat het denkbeeldige vliegtuig dus een toertje rond de ${value[value1]} kan vliegen op ${formatObject(reistijd)}. Hoe lang zou het vliegtuig dan doen over een toertje rond de ${value[value2]}?`;
    this.surveyModel.getQuestionByName(question1).description = `Het vliegtuig vliegt steeds vlak boven het oppervlak van de hemellichamen, dus je hoeft geen rekening te houden met extra afstand vanwege de hoogte van de vlucht.`
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet het vliegtuig over een toertje rond de ${value[value2]}, als je weet dat hij ${formatObject(reistijd)} doet over een toertje rond de ${value[value1]}?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord over de reistijd van het vliegtuig omrekenen naar een afstand en op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  //UITSCHRIJVEN VAN GROOTTE VRAGEN FORMULERING
  updateQuestionTitles2(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1).title = `Je gaf daarnet aan dat de ${value[value2]} kleiner is dan de ${value[value1]}. Hoeveel keer kleiner is de straal van de ${value[value2]} dan de straal van de ${value[value1]} volgens jou?`;
    this.surveyModel.getQuestionByName(
      question1).description = `Voorbeeld ter verduidelijking: de straal van een tennisbal (± 3cm) is ongeveer 4 keer kleiner dan de straal van een basketbal (± 12cm).`;

    this.surveyModel.getQuestionByName(
      question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel keer kleiner is de straal van de ${value[value2]} dan de straal van de ${value[value1]}? `;
    this.surveyModel.getQuestionByName(
      question2).description = `Voorbeeld ter verduidelijking: de straal van een tennisbal (± 3cm) is ongeveer 4 keer kleiner dan de straal van een basketbal (± 12cm).`;

    this.surveyModel.getQuestionByName(
      question3).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. De grote bol rechts stelt hier de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever toch nog veranderen?`;

    this.surveyModel.getQuestionByName(
      question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. De grote bol rechts stelt hier nog steeds de ${value[value1]} voor, en de kleinere bol links stelt de ${value[value2]} voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  updateQuestionTitles3(value: number, question1: string) {        //UITSCHRIJVEN VAN ZEKERHEID VRAAG 
    const minValue = (value * 0.5 % 1 === 0 ? (value * 0.5) : (value * 0.5).toFixed(1));
    const maxValue = (value * 1.5 % 1 === 0 ? (value * 1.5) : (value * 1.5).toFixed(1));
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
  }

  updateQuestionTitles4(value: number, question1: string) {          //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    const minValue = (value * 0.1 % 1 === 0 ? (value * 0.1) : (value * 0.1).toFixed(1));
    const maxValue = (value * 10 % 1 === 0 ? (value * 10) : (value * 10).toFixed(1));
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord tussen ${minValue} en ${maxValue} ligt?`;
  }

  updateQuestionTitles5(value: number, question1: string) {          //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${formatObject(convertSeconds(value))} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord meer is dan ${formatObject(convertSeconds(value * 0.5))}, maar minder is dan ${formatObject(convertSeconds(value * 1.5))}?`;
  }

  updateQuestionTitles6(value: number, question1: string) {          //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${formatObject(convertSeconds(value))} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord meer is dan ${formatObject(convertSeconds(value * 0.1))}, maar minder is dan ${formatObject(convertSeconds(value * 10))}?`;
  }

updateQuestionTitlesIntro(question: string) {
  this.surveyModel.getQuestionByName(
    question).title = "In deze enquête willen we graag \r\n jouw inschattingen over groottes en afstanden in de ruimte meten. <br />"  ;
  this.surveyModel.getQuestionByName(
    question).title += "                                                                    ";
    this.surveyModel.getQuestionByName(
      question).title += `De resultaten van deze test zijn volstrekt anoniem. Jouw naam zal dus nooit genoemd worden.`;
}


  handleAfterRenderPage(options: any) {                         //UPDATEN VISUALISATIES OP BASIS VAN PAGINAS
    const object = options.page.jsonObj;
    if (object.name === 'page4' || object.name === 'page7' || object.name === 'page10') {      
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'distance'
      );
    }
    if (object.name === 'page19') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        'distance'
      );
    }
    if (object.name === 'page22') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        'distance'
      );
    }
    if (object.name === 'page25') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio3,
        'distance'
      );
    }
    if (object.name === 'page13' || object.name === 'page16') {
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'size'
      )
    }
    if (object.name === 'page28') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        'size'
      )
    }
    if (object.name === 'page31') {
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        'size'
      )
    }

    if (object.name !== 'page4' && object.name !== 'page7' && object.name !== 'page10' && object.name !== 'page13' && object.name !== 'page16' && object.name !== 'page19' && object.name !== 'page22' && object.name !== 'page25' && object.name !== 'page28' && object.name !== 'page31') {
      this.visualisationService.triggerHideVisualisation();
    }
  }

  handleAfterRenderQuestion(options: any) {
    if (options.question.jsonObj.name === 'Akkoord_afstanden_34bis' || options.question.jsonObj.name === 'Akkoord_afstanden_23bis' || options.question.jsonObj.name === 'Akkoord_afstanden_12bis') {               //waarom is er geen analoog van deze code voor sizes??
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_34bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_23bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_afstanden_12bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio3,
        'distance'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_groottes_23bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio,
        'size'
      );
    }
    if (options.question.jsonObj.name === 'Reistijd_akkoord_groottes_12bis') {
      console.log(options.question.jsonObj);
      this.visualisationService.triggerVisualisation(
        this.reistijdratio2,
        'size'
      );
    }
  }  
}
