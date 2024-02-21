export const json = {
    "logoPosition": "right",
    "pages": [
        {
            "name": "page1",  
            "elements": [
                {
                    "type": "text",
                    "name": "Naam",
                    "title": "Naam:",
                    // "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Leeftijd",
                    "title": "Leeftijd:",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 1,
                          "text": "Voer een leeftijd groter dan 0 in."
                        }
                      ]
                    // "isRequired": true

                },
                {
                    "type": "radiogroup",
                    "name": "Gender",
                    "title": "Gender:",
                    "choices": [
                        "M",
                        "V",
                        "X",
                        "Zeg ik liever niet",
                    ],
                    "otherText": "F",
                    // "isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "School:",
                    // "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Astronomie geleerd op school? Wat en wanneer?",
                    // "isRequired": true
                }
            ],
            "description": "Inleiding",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
        //RANKING QUESTIONS
        {
            "name": "page2",
            "elements": [
                {
                    "type": "ranking",
                    "name": "rangschikking_afstanden",
                    "title": "Rangschik van kleinste (1) tot grootste (4) afstand",
                    "choices": [
                        "Zon - Aarde",
                        "Zon - Neptunus",
                        "Zon - Volgende ster",
                        "Aarde - Maan"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                },
                {
                    "type": "ranking",
                    "name": "rangschikking_groottes",
                    "title": "Rangschik van kleinste (1) naar grootste (3) hemellichaam",
                    "choices": [
                        "Aarde",
                        "Maan",
                        "Zon",
                        //"Volgende ster" voorlopig weggelaten omdat dat de vraagstellingen die volgen bemoeilijkt
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                }
            ],
            "description": "Rangschikkingsvragen",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
        //DISTANCES 3 VERSUS 4 (1)
        {
            "name": "page3",
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_34",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                }
            ]
        },
        {
            "name": "page4",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_34",     //Dit is de visualisatie met lijnstuk. 
                    "html": `<div id="container">container</div>`
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //DISTANCES 3 VERSUS 4 (2)
        {
            "name": "page5",
            "visibleIf": "{Akkoord_afstanden_34} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_34bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34bis",
                    "visibleIf": "{Afstanden_34bis} notempty",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie? Indien niet, pas dan je antwoord hierboven aan tot de visualisatie er realistisch uitziet voor jou.", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Ja' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_34bis",     //Dit is de hernieuwde visualisatie met lijnstuk. Leerling mag deze nu direct zien op dezelfde pagina (en kan hem 'live' updaten)
                    "html": "...",
                    "visibleIf": "{Afstanden_34bis} notempty",
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?", 
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "default": "500",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 2 VERSUS 3 (1)
        {
            "name": "page6",
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                }
            ]
        },
        {
            "name": "page7",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_23",     //Dit is de visualisatie met lijnstuk
                    "html": "..."
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?", 
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 2 VERSUS 3 (2)
        {
            "name": "page8",
            "visibleIf": "{Akkoord_afstanden_23} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_23bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23bis",
                    "visibleIf": "{Afstanden_23bis} notempty",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie? Indien niet, pas dan je antwoord hierboven aan tot de visualisatie er realistisch uitziet voor jou.", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Ja' op deze vraag.", //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_23bis",     //Dit is de hernieuwde visualisatie met lijnstuk. Leerling mag deze nu direct zien op dezelfde pagina (en kan hem 'live' updaten)
                    "html": "...",
                    "visibleIf": "{Afstanden_23bis} notempty",
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?", 
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 1 VERSUS 2 (1)
        {
            "name": "page9",
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                }
            ]
        },
        {
            "name": "page10",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_12",     //Dit is de visualisatie met lijnstuk
                    "html": "..."
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 1 VERSUS 2 (2)
        {
            "name": "page11",
            "visibleIf": "{Akkoord_afstanden_12} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_12bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12bis",
                    "visibleIf": "{Afstanden_12bis} notempty",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie? Indien niet, pas dan je antwoord hierboven aan tot de visualisatie er realistisch uitziet voor jou.", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Ja' op deze vraag.",    //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "html",
                    "name": "vis_afstanden_12bis",     //Dit is de hernieuwde visualisatie met lijnstuk. Leerling mag deze nu direct zien op dezelfde pagina (en kan hem 'live' updaten)
                    "html": "...",
                    "visibleIf": "{Afstanden_12bis} notempty"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //SIZES 2 VERSUS 3 (1)
        {
            "name": "page12",
            "elements": [
                {
                    "type": "text",
                    "name": "Groottes_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                }
            ]
        },
        {
            "name": "page13",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_23",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "vis_groottes_23",     //Dit is de visualisatie met bollen
                    "html": "..."
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //SIZES 2 VERSUS 3 (2)
        {
            "name": "page14",
            "visibleIf": "{Akkoord_groottes_23} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Groottes_23bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_23bis",
                    "visibleIf": "{Groottes_23bis} notempty",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie? Indien niet, pas dan je antwoord hierboven aan tot de visualisatie er realistisch uitziet voor jou.", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Ja' op deze vraag.",   //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "html",
                    "name": "vis_groottes_23bis",     //Dit is de hernieuwde visualisatie met bollen. Leerling mag deze nu direct zien op dezelfde pagina (en kan hem 'live' updaten)
                    "html": "...",
                    "visibleIf": "{Groottes_23bis} notempty",
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //SIZES 1 VERSUS 2 (1)
        {
            "name": "page15",
            "elements": [
                {
                    "type": "text",
                    "name": "Groottes_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                }
            ]
        },
        {
            "name": "page16",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_12",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "vis_groottes_12",     //Dit is de visualisatie met bollen
                    "html": "..."
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //SIZES 2 VERSUS 3 (2)
        {
            "name": "page17",
            "visibleIf": "{Akkoord_groottes_12} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Groottes_12bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "inputType": "number",
                    "validators": [
                        {
                          "type": "numeric",
                          "minValue": 0,
                          "text": "Voer een getal groter dan 0 in."
                        }
                      ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_12bis",
                    "visibleIf": "{Groottes_12bis} notempty",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie? Indien niet, pas dan je antwoord hierboven aan tot de visualisatie er realistisch uitziet voor jou.", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Ja' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "html",
                    "name": "vis_groottes_12bis",     //Dit is de hernieuwde visualisatie met bollen. Leerling mag deze nu direct zien op dezelfde pagina (en kan hem 'live' updaten)
                    "html": "...",
                    "visibleIf": "{Groottes_12bis} notempty"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
        }
         
    ],
    "allowResizeComment": false
}