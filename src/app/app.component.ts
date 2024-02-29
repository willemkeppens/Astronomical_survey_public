import { VisualisationService } from './services/visualisation.service';
import { Component, OnInit } from '@angular/core';
import { Model } from 'survey-core';
import { json } from './json';

let eerstereistijd = {"seconds": 2, "hours": 5, "months": 3};   //RANDOM EERSTE REISTIJD INSTELLEN ALS GLOBAL VARIABLE
function changeGlobal(newVal: any) {
  eerstereistijd = newVal;
}

function formatObject(obj: { [key: string]: number }): string {      //FUNCTIE OM REISTIJDEN NETJES UIT TE SCHRIJVEN IN VRAAGSTELLINGEN
  const parts: string[] = [];
  for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
          parts.push(`${obj[key]} ${key}`);
      }
  }
  const formattedString = parts.join(', ');
  const lastIndex = formattedString.lastIndexOf(',');
  if (lastIndex !== -1) {
      return `${formattedString.slice(0, lastIndex)} and${formattedString.slice(lastIndex + 1)}`;
  }
  return formattedString;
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
    "maanden": 2628000,
    "jaren": 31536000
  };
  TotalSeconds = 0;
  TotalSeconds2 = 0;
  reistijdratio = 0;
  reistijdratio2 = 0;
  gerangschikte_afstanden = 0;
  //eerstereistijd = 0;
  constructor(public visualisationService: VisualisationService) { }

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

    survey.onAfterRenderQuestion.add((sender: any, options: any) => {
      this.handleAfterRenderQuestion(options);
    });

    survey.onComplete.add(this.alertResults);
    this.surveyModel = survey;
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
      let index = value.indexOf('Volgende ster');
      value.splice(index, 1);
      this.updateQuestionTitles2(value, 'Groottes_23', 'Groottes_23bis', 'Akkoord_groottes_23', 'Akkoord_groottes_23bis', 2, 1);        //FORMULERING VAN GROOTTE VRAGEN
      this.updateQuestionTitles2(value, 'Groottes_12', 'Groottes_12bis', 'Akkoord_groottes_12', 'Akkoord_groottes_12bis', 1, 0);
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
      if (this.reistijdratio < 1) { throw new Error("De reistijd kan niet groter zijn dan 4 jaar. Geef een nieuwe, kleinere reistijd in."); }            //Error werkt nog niet
      if (options.name === 'Reistijd_afstanden_34bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio,
          'distance'
        );
      }
      this.updateQuestionTitlesRTafst2(this.gerangschikte_afstanden, 'Reistijd_afstanden_23', 'Reistijd_afstanden_23bis', 'Reistijd_akkoord_afstanden_23', 'Reistijd_akkoord_afstanden_23bis', 2, 1)
    }

    else if (
      options.name === 'Reistijd_afstanden_23' ||
      options.name === 'Reistijd_afstanden_23bis'
    ) {
      this.currentSize = value;
      this.TotalSeconds2 = 0;
      this.reistijdratio2 = 0;
      Object.entries(this.currentSize).forEach(([unit, value]) => {
        if (this.conversionFactors.hasOwnProperty(unit)) {
          this.TotalSeconds2 += value * this.conversionFactors[unit];
        }
      });
      this.reistijdratio2 = this.TotalSeconds / this.TotalSeconds2
      if (this.reistijdratio2 < 1) { throw new Error("De reistijd kan niet groter zijn dan de vorige. Geef een nieuwe, kleinere reistijd in."); }            //Error werkt nog niet
      if (options.name === 'Reistijd_afstanden_23bis') {
        this.visualisationService.triggerVisualisation(
          this.reistijdratio2,
          'distance'
        );
      }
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
      question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' kleiner is dan de afstand '${value[value1]}'. Hoeveel keer kleiner is de afstand '${value[value2]}' dan de afstand '${value[value1]}' denk je?`;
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
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij 4 jaar doet over de afstand '${value[value1]}'?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  updateQuestionTitlesRTafst2(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(question1).title = `Je gaf daarnet aan dat de afstand '${value[value2]}' nog kleiner was dan de afstand'${value[value1]}'. Stel je voor dat je vorige antwoord exact juist was, en dat de denkbeeldige raket de afstand '${value[value1]}' dus kan afleggen op ${formatObject(eerstereistijd)}. Hoe lang zou die raket dan doen over de afstand '${value[value2]}'?`;
    this.surveyModel.getQuestionByName(question2).title = `Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoe lang doet de raket over de afstand '${value[value2]}', als je weet dat hij ${formatObject(eerstereistijd)} doet over de afstand '${value[value1]}'?`;
    this.surveyModel.getQuestionByName(question3).title = `Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Het volledige lijnstuk stelt de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je akkoord met deze visualisatie, of zou je je antwoord liever nog veranderen?`;
    this.surveyModel.getQuestionByName(question4).title = `Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Het volledige lijnstuk stelt nog steeds de afstand '${value[value1]}' voor. Het deel van het lijnstuk tussen de linkergrens en de rode streep stelt de afstand '${value[value2]}' voor. Ben je nu wel akkoord met deze visualisatie? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.`;
  }

  //UITSCHRIJVEN VAN GROOTTE VRAGEN FORMULERING
  updateQuestionTitles2(value: any, question1: string, question2: string, question3: string, question4: string, value1: number = 0, value2: number = 0) {
    this.surveyModel.getQuestionByName(
      question1).title = `Je gaf daarnet aan dat de ${value[value2]} kleiner is dan de ${value[value1]}. Hoeveel keer kleiner is de straal van de ${value[value2]} dan de straal van de ${value[value1]} denk je?`;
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
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord tussen ${value * 0.5} en ${value * 1.5} ligt?`;
  }

  updateQuestionTitles4(value: number, question1: string) {          //UITSCHRIJVEN VAN ZEKERHEID VRAAG ALS ZON-STER GROOTSTE IS
    this.surveyModel.getQuestionByName(
      question1).title = `Je antwoordde net ${value} op de vorige vraag. Hoe zeker ben je ervan dat het exact juiste antwoord tussen ${value * 0.1} en ${value * 10} ligt?`;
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
    if (object.name === 'page13' || object.name === 'page16') {
      this.visualisationService.triggerVisualisation(
        this.currentSize,
        'size'
      )
    }
    if (object.name !== 'page4' && object.name !== 'page7' && object.name !== 'page10' && object.name !== 'page13' && object.name !== 'page16' && object.name !== 'page19' && object.name !== 'page22') {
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
  }



  alertResults(sender: { data: any }) {
    const results = JSON.stringify(sender.data);
    alert(results);
  }
}
