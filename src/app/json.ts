export const json = {
    "logoPosition": "right",
    "pages": [

        {
            "name": "page1",
            "elements": [
                {
                    "type": "expression",
                    "name": "Info_scherm_start",
                    "title": "In deze enquête willen we graag jouw inschattingen over groottes en afstanden in de ruimte meten. De resultaten van deze test zijn volstrekt anoniem. Jouw naam zal dus nooit genoemd worden. Er zijn ook geen foute antwoorden, zolang je maar aangeeft wat je zelf denkt. Het is goed mogelijk dat je het antwoord op sommige vragen echt niet weet, en dat je dus moet gokken. Dat is helemaal niet erg.\n\nWe geven je regelmatig de kans om aan te geven of een bepaald antwoord een willekeurige gok was. Als er bepaalde zaken niet duidelijk zijn doorheen de test, kan je altijd om hulp vragen aan de toezichthouder."
                  },
                {
                    "type": "text",
                    "name": "Naam",
                    "title": "Naam:",
                    "isRequired": true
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
                    ],
                    "isRequired": true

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
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "Naar welke school ga je?",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Richting",
                    "title": "Welke richting volg je op school?",
                    "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Heb je ooit iets over sterrenkunde geleerd op school? Zo ja, wat en wanneer?",
                    "isRequired": true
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
                    "title": "Rangschik de volgende afstanden van kleinste (1) naar grootste (4) door ze naar boven of beneden te slepen.",
                    "description": "Met 'Volgende ster' bedoelen we de ster die het dichtst bij de Zon staat van alle sterren in het heelal.",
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
                    "title": "Rangschik de volgende objecten in de ruimte van kleinste (1) naar grootste (4) op dezelfde manier.",
                    "choices": [
                        "Aarde",
                        "Maan",
                        "Zon",
                        "Volgende ster"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                }
            ],
            "description": "Rangschikkingsvragen",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
        {
            "name": "page200",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_afstanden_fracties",
              "title": "In de volgende vragen gaan we wat dieper in op je vorige rangschikking over afstanden tussen verschillende objecten in de ruimte. Je krijgt regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een idee of redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een redenering is bijvoorbeeld ook: 'Ik herinner me dat we ooit in de klas hebben geleerd dat afstand X veel groter was dan afstand Y, maar ik ben vergeten hoeveel groter precies dus ik heb gewoon een groot getal ingegeven'."
             }
            ]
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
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
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true && {Gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "defaultValue": 464,
                    "inputType": "range",
                    "min": 1,
                    "max": 1000,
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34bis",
                    "visibleIf": "{Afstanden_34bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true && {Gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "defaultValue": 464,
                    "inputType": "range",
                    "min": 1,
                    "max": 1000,
                    "isRequired": true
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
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
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true && {Gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23bis",
                    "visibleIf": "{Afstanden_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.", //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true && {Gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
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
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true && {Gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12bis",
                    "visibleIf": "{Afstanden_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",    //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true && {Gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
        {
            "name": "page300",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_groottes_fracties",
              "title": "In de volgende vragen laten we de afstanden even voor wat ze zijn en gaan we wat dieper in op je vorige rangschikking over de groottes van verschillende objecten in de ruimte. Je krijgt weer regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je weer steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een idee of redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een redenering is bijvoorbeeld ook: 'Ik herinner me dat ik ooit heb gelezen dat object X veel groter is dan object Y, maar ik ben vergeten hoeveel groter precies dus ik heb gewoon een groot getal ingegeven'."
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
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
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true && {Gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_23bis",
                    "visibleIf": "{Groottes_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",   //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true && {Gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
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
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true && {Gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
        //SIZES 1 VERSUS 2 (2)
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
                            "minValue": 1,
                            "text": "Voer een getal groter dan 1 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_12bis",
                    "visibleIf": "{Groottes_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true && {Gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
        {
            "name": "page400",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_groottes_reistijd",
              "title": "In de volgende paar vragen doen we een soort gedachte-experiment. Het gaat telkens over een denkbeeldige raket die een reis maakt tussen verschillende objecten in de ruimte. Het is belangrijk om te weten dat je al je vorige antwoorden mag vergeten; je hoeft dus niet te proberen om je vorige antwoorden om te rekenen naar een reistijd. Je mag gewoon een nieuw antwoord geven, zonder al te veel rekening te houden met je eerdere antwoorden. Je krijgt weer regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je weer steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een idee of redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een redenering is bijvoorbeeld: 'Ik herinner me dat ik ooit in een filmpje heb gezien dat afstand Y veel kleiner is dan afstand X, maar ik ben vergeten hoeveel kleiner precies dus ik heb gewoon een kleine reistijd ingegeven'."
             }
            ]
        },
        //AFSTANDEN MET REISTIJDEN
        //REISTIJD AFSTANDEN 34 (1)
        {
            "name": "page18",
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_34",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je eerdere rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ],
                }
            ]
        },
        {
            "name": "page19",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_34",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true && {Reistijd_gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "defaultValueExpression": 500,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //REISTIJD AFSTANDEN 34 (2)
        {
            "name": "page20",
            "visibleIf": "{Reistijd_akkoord_afstanden_34} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_34bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_34bis",
                    "visibleIf": "{Reistijd_afstanden_34bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true && {Reistijd_gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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

        //REISTIJD AFSTANDEN 23 (1)
        {
            "name": "page21",
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "name": "page22",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true && {Reistijd_gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "defaultValueExpression": 500,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //REISTIJD AFSTANDEN 23 (2)
        {
            "name": "page23",
            "visibleIf": "{Reistijd_akkoord_afstanden_23} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_23bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_23bis",
                    "visibleIf": "{Reistijd_afstanden_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true && {Reistijd_gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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

        //REISTIJD AFSTANDEN 12 (1)
        {
            "name": "page24",
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "name": "page25",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true && {Reistijd_gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "defaultValueExpression": 500,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //REISTIJD AFSTANDEN 12 (2)
        {
            "name": "page26",
            "visibleIf": "{Reistijd_akkoord_afstanden_12} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_afstanden_12bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagen",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagen",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weken",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weken",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "jaren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "jaren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_12bis",
                    "visibleIf": "{Reistijd_afstanden_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true && {Reistijd_gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
        {
            "name": "page500",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_groottes_fracties",
              "title": "In de volgende paar vragen doen we een nieuw maar gelijkaardig gedachte-experiment. Het gaat nu telkens over een denkbeeldig vliegtuig dat een reis maakt rond verschillende objecten in de ruimte. Net zoals daarnet mag je al je vorige antwoorden vergeten; je hoeft dus niet te proberen om je vorige antwoorden om te rekenen naar een reistijd. Je mag gewoon een nieuw antwoord geven, zonder al te veel rekening te houden met je eerdere antwoorden. Je krijgt weer regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je weer de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een idee of redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een mogelijke redenering kan zijn: 'Ik herinner me dat we ooit in de klas hebben geleerd dat object Y veel kleiner is dan object X, maar ik ben vergeten hoeveel kleiner precies dus ik heb gewoon een kleine reistijd ingegeven'."
             }
            ]
        },
        //REISTIJD GROOTTES 23 (1)
        {
            "name": "page27",
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_groottes_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                    ]
                }
            ]
        },
        {
            "name": "page28",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_groottes_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true && {Reistijd_gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "defaultValueExpression": 500,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //REISTIJD GROOTTES 23 (2)
        {
            "name": "page29",
            "visibleIf": "{Reistijd_akkoord_groottes_23} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_groottes_23bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_groottes_23bis",
                    "visibleIf": "{Reistijd_groottes_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true && {Reistijd_gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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

        //REISTIJD GROOTTES 12 (1)
        {
            "name": "page30",
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_groottes_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                    ]
                }
            ]
        },
        {
            "name": "page31",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_groottes_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true && {Reistijd_gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord?",   //De tekst binnen de haakjes zou er niet hoeven te staan als de startTekst en endTekst zouden werken
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "defaultValueExpression": 500,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker",
                    "isRequired": true
                }
            ]
        },
        //REISTIJD GROOTTES 12 (2)
        {
            "name": "page32",
            "visibleIf": "{Reistijd_akkoord_groottes_12} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "multipletext",
                    "name": "Reistijd_groottes_12bis",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "isRequired": true,
                    "items": [
                        {
                            "name": "seconden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":"De totale tijd die je ingaf is groter dan de tijd die vermeld wordt in de opgave. Dat komt niet overeen met je rangschikking. Voer een kleinere reistijd in."
                                }
                            ]
                        },
                        {
                            "name": "minuten",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuten",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "uren",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "uren",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Voer een getal groter dan 0 in, of laat dit vakje leeg."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_groottes_12bis",
                    "visibleIf": "{Reistijd_groottes_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas uw antwoord hierboven aan tot u tevreden bent met de visualisatie. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true",
                    "title": "Zou je zeggen dat je antwoord een compleet willekeurige gok was of eerder een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true && {Reistijd_gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Volgende",
    "completeText": "Voltooien"
}