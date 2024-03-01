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
                    "title": "Rangschik van kleinste (1) naar grootste (4) hemellichaam",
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
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                            "isRequired": true,
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
                                }
                            ]
                        },
                        {
                            "name": "maanden",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "maanden",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                                    "minValue": 0,
                                    "text": "Voer een getal groter dan 0 in."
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
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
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
    "allowResizeComment": false
}