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
                    //"isRequired": true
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
                    //"isRequired": true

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
                    //"isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "Naar welke school ga je?",
                    //"isRequired": true
                },
                {
                    "type": "text",
                    "name": "Richting",
                    "title": "Welke richting volg je op school?",
                    //"isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Heb je ooit iets over sterrenkunde geleerd op school? Zo ja, wat en wanneer?",
                    //"isRequired": true
                }
            ],
            "description": "Inleiding",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
        {
            "name":"Initial_input_page",
            "elements": [
                {
              "type": "comment",
              "name": "Initial_question",
              "title": "Stel je even voor dat je een volle Maan aan de hemel ziet. Ziet die volle Maan er dan altijd even groot uit? Of zou dat kunnen variëren afhankelijk van wanneer je naar de Maan kijkt, of van waar je kijkt, of van waar aan de hemel je de Maan ziet? Leg je antwoord uit, en maak eventueel een tekening in het canvas hieronder.",
              "description": "Het gaat hier natuurlijk niet over de fysieke grootte van de Maan, maar wel over hoe groot hij eruit ziet voor ons aan de hemel. We noemen dit ook wel de 'schijnbare grootte' van de Maan.",
            },
            {
                "type": "html",
                "name": "canvas_question",
                "html": "<div id='canvas-container'></div>"
            }
            ]
        },
        {
            "name": "Image_page",
            "elements": [
                {
                    "type": "radiogroup",
                    "name": "First_image_equator_evaluation",
                    "title": "De tekening hieronder (tekening A) illustreert het antwoord van een eerdere student op de vorige vraag. De student argumenteerde dat de Maan er groter uitziet naarmate je dichter bij de Evenaar staat, omdat je dan fysiek dichter bij de Maan bent dan wanneer je dichter bij de Noordpool (of Zuidpool) staat. Wat vind je van dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_first_image_equator",
                    "visibleIf": "{First_image_equator_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{First_image_equator_evaluation} = 'klopt_niet'  or {First_image_equator_evaluation} = 'weet_niet'",
                    "name": "First_image_equator_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "first_image_equator",
                    "html": "<img src='assets/afstandsmodel_sweden_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "First_image_horizon_evaluation",
                    "title": "De tekening hieronder (tekening B) illustreert het antwoord van een andere student op de vorige vraag. De student argumenteerde dat de Maan er groter uitziet als je hem hoog aan de hemel ziet, omdat hij dan fysiek dichter bij je staat dan wanneer je hem laag boven de horizon ziet. Wat vind je van dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_first_image_horizon",
                    "visibleIf": "{First_image_horizon_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{First_image_horizon_evaluation} = 'klopt_niet'  or {First_image_horizon_evaluation} = 'weet_niet'",
                    "name": "First_image_horizon_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "first_image_horizon",
                    "html": "<img src='assets/afstandsmodel_horizon_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "First_image_elliptic_evaluation",
                    "title": "De tekening hieronder (tekening C) illustreert het antwoord van een andere student op de vorige vraag. De student argumenteerde dat de Maan op een elliptische baan rond de Aarde draait, en er dus groter uitziet wanneer hij dichter bij de Aarde staat dan wanneer hij verder weg staat. Wat vind je van dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_first_image_elliptic",
                    "visibleIf": "{First_image_elliptic_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{First_image_elliptic_evaluation} = 'klopt_niet'  or {First_image_elliptic_evaluation} = 'weet_niet'",
                    "name": "First_image_elliptic_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "first_image_elliptic",
                    "html": "<img src='assets/apparent_eccentric_moon_2.png' style='max-width:100%;' />"
                },
            ]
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

        /*
        {
            "name": "page200",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_afstanden_fracties",
              "title": "In de volgende vragen gaan we wat dieper in op je vorige rangschikking over afstanden tussen verschillende objecten in de ruimte. Je krijgt regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een idee of redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een redenering is bijvoorbeeld ook: 'Ik herinner me dat we ooit in de klas hebben geleerd dat afstand X veel groter was dan afstand Y, maar ik ben vergeten hoeveel groter precies dus ik heb gewoon een groot getal ingegeven'."
            },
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

        */
        {
            "name": "page300",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_groottes_fracties",
              "title": "In de volgende vragen gaan we wat dieper in op je vorige rangschikking over de groottes van verschillende objecten in de ruimte. Je krijgt regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je weer steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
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
                },
                {
                    "type": "text",
                    "name": "Extra_vraag_23",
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
                    "type": "text",
                    "name": "Extra_vraag_23bis",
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
                    "visibleIf": "{Groottes_23bis} notempty && {Extra_vraag_23bis} notempty",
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
                },
                {
                    "type": "text",
                    "name": "Extra_vraag_12",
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
                    "type": "text",
                    "name": "Extra_vraag_12bis",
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
            "name":"second_evaluation",
            //"visibleIf": "{Image_evaluation} = klopt",
            "elements": [
            {
                    "type": "radiogroup",
                    "name": "Second_image_equator_evaluation",
                    "title": "We hernemen even het antwoord van de vorige student over een variabele grootte van de Maan, afhankelijk van je positie op Aarde (zie tekening A hieronder). Denk opnieuw na over dit argument, terwijl je de relatieve groottes van Aarde en Maan mee in gedachten houdt. We blijven het Aarde-Maan systeem hierboven ook tonen als geheugensteuntje. Wat denk je nu over dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_second_image_equator",
                    "visibleIf": "{Second_image_equator_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneeembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Second_image_equator_evaluation} = 'klopt_niet'  or {Second_image_equator_evaluation} = 'weet_niet'",
                    "name": "Second_image_equator_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "second_image_equator",
                    "html": "<img src='assets/afstandsmodel_sweden_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "Second_image_horizon_evaluation",
                    "title": "We hernemen nu ook even het antwoord van de vorige student over een variabele grootte van de Maan, afhankelijk van waar de Maan aan de hemel staat (zie tekening B hieronder). Denk opnieuw na over dit argument, terwijl je de relatieve groottes van Aarde en Maan mee in gedachten houdt. Wat denk je nu over dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_second_image_horizon",
                    "visibleIf": "{Second_image_horizon_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneeembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Second_image_horizon_evaluation} = 'klopt_niet'  or {Second_image_horizon_evaluation} = 'weet_niet'",
                    "name": "Second_image_horizon_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "second_image_horizon",
                    "html": "<img src='assets/afstandsmodel_horizon_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "Second_image_elliptic_evaluation",
                    "title": "We hernemen nu ook even het antwoord van de vorige student over een variabele grootte van de Maan, afhankelijk van waar de Maan in haar elliptische baan staat (zie tekening C hieronder). Denk opnieuw na over dit argument, terwijl je de relatieve groottes van Aarde en Maan mee in gedachten houdt. Wat vind je van dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_second_image_elliptic",
                    "visibleIf": "{Second_image_elliptic_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Second_image_elliptic_evaluation} = 'klopt_niet'  or {Second_image_elliptic_evaluation} = 'weet_niet'",
                    "name": "Second_image_elliptic_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "second_image_elliptic",
                    "html": "<img src='assets/apparent_eccentric_moon_2.png' style='max-width:100%;' />"
                },
            ]
        },

        {
            "name":"third_evaluation",
            //"visibleIf": "{Image_evaluation} = klopt",
            "elements": [
            {
                    "type": "radiogroup",
                    "name": "Third_image_equator_evaluation",
                    "title": "Hierboven geven we nu het Aarde-Maan systeem weer met de juiste schaalverhoudingen (rechts is de Aarde, links de Maan). Denk opnieuw na over het argument van de vorige student over een variabele grootte van de Maan, afhankelijk van je positie op Aarde (zie tekening A hieronder), terwijl je dit wetenschappelijk correcte schaalmodel van de Aarde en de Maan mee in gedachten houdt. Wat denk je nu over dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_third_image_equator",
                    "visibleIf": "{Third_image_equator_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneeembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Third_image_equator_evaluation} = 'klopt_niet'  or {Third_image_equator_evaluation} = 'weet_niet'",
                    "name": "Third_image_equator_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "third_image_equator",
                    "html": "<img src='assets/afstandsmodel_sweden_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "Third_image_horizon_evaluation",
                    "title": "We hernemen nu ook even het antwoord van de vorige student over een variabele grootte van de Maan, afhankelijk van waar de Maan aan de hemel staat (zie tekening B hieronder). Denk opnieuw na over het argument hieronder, terwijl je het wetenschappelijk correcte schaalmodel van de Aarde en de Maan mee in gedachten houdt. Wat denk je nu over dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_third_image_horizon",
                    "visibleIf": "{Third_image_horizon_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneeembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Third_image_horizon_evaluation} = 'klopt_niet'  or {Third_image_horizon_evaluation} = 'weet_niet'",
                    "name": "Second_image_horizon_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "third_image_horizon",
                    "html": "<img src='assets/afstandsmodel_horizon_2.png' style='max-width:100%;' />"
                },
                {
                    "type": "radiogroup",
                    "name": "Third_image_elliptic_evaluation",
                    "title": "We hernemen nu ook even het antwoord van de vorige student over een variabele grootte van de Maan, afhankelijk van waar de Maan in haar elliptische baan staat (zie tekening C hieronder). Denk opnieuw na over het argument hieronder, terwijl je het wetenschappelijk correcte schaalmodel van de Aarde en de Maan mee in gedachten houdt. Wat vind je van dit argument?",
                    "choices": [ 
                        {
                            "value": "klopt",
                            "text": "Ik denk dat dit argument klopt."
                        },
                        {
                            "value": "klopt_niet",
                            "text": "Ik denk dat dit argument niet klopt.",
                        },
                        {
                            "value": "snap_niet",
                            "text": "Ik snap deze uitleg niet"
                        },
                        {
                            "value": "weet_niet",
                            "text":  "Ik weet het niet"
                        }
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Effect_size_third_image_elliptic",
                    "visibleIf": "{Third_image_elliptic_evaluation} = klopt",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe groot denk je dat het verschil tussen de twee manen in schijnbare grootte is?",
                    "description": "(Links = Nauwelijks waarneembaar, Rechts = Heel groot)",
                    "inputType": "range",
                    "min": "0",
                    "max": "7",
                    "isRequired": true,
                    "startText": "Nauwelijks waarneembaar",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel groot"
                },
                {
                    "type": "comment",
                    "visibleIf": "{Third_image_elliptic_evaluation} = 'klopt_niet'  or {Third_image_elliptic_evaluation} = 'weet_niet'",
                    "name": "Third_image_elliptic_comment",
                    "title": "Leg hieronder je antwoord uit.",
                    "isRequired": true
                },
                {
                    "type": "html",
                    "name": "third_image_elliptic",
                    "html": "<img src='assets/apparent_eccentric_moon_2.png' style='max-width:100%;' />"
                },
            ]
        },

        {
            "name": "pagespecial",
            "elements": [
                {
                    "type": "text",
                    "name": 'kleinste_afstand_km',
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
                    "type": "text",
                    "name": 'kleinste_grootte_km',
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
            ]

        },
        {
            "name": "page18",
            "elements": [
                  {
                    "type": "radiogroup",
                    "name": "oorzaak_seizoenen",
                    "title": "In België ervaren we verschillende seizoenen doorheen het jaar. Wat is de belangrijkste oorzaak hiervan?",
                    "choices": [
                        "De afstand van de Aarde tot de Zon verandert doorheen het jaar",
                        "De snelheid van de Aarde op haar baan rond de Zon verandert doorheen het jaar",
                        "Door de schuine stand van de aardas bevindt België zich soms korter en soms verder van de Zon doorheen het jaar",
                        "Door de schuine stand van de aardas verandert de maximumhoogte die de Zon bereikt op een dag doorheen het jaar",
                        "Tijdens de winter zijn er meer wolken dan tijdens de zomer, waardoor de Aarde minder kan opwarmen tijdens de winter",
                        "Ik weet het niet"
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "checkbox",
                    "name": "oorzaak_maanfasen",
                    "title": "Waarom lijkt de vorm van de Maan, zoals we die zien vanop Aarde, te veranderen doorheen de tijd? Meerdere antwoorden zijn mogelijk.",
                    "choices": [
                      {
                        "value": "object",
                        "text": "Soms blokkeren bepaalde objecten ons zicht op (een deel van) de Maan"
                      },
                      {
                        "value": "schaduw_zon",
                        "text": "Soms ligt de Maan (gedeeltelijk) in de schaduw van de Zon"
                      },
                      {
                        "value": "schaduw_aarde",
                        "text": "Soms ligt de Maan (gedeeltelijk) in de schaduw van de Aarde"
                      },
                      {
                        "value": "relatieve_positie_maan",
                        "text": "De positie van de Maan relatief tot die van de Aarde en de Zon verandert doorheen de tijd"
                      },
                      {
                        "value": "rotatie",
                        "text": "De Maan heeft een lichte en een donkere kant en draait rond zijn as"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het niet"
                    }
                    ],
                    "isRequired": true
                  },
            ]
        },
    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Volgende",
    "completeText": "Voltooien"
}