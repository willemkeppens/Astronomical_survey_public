export const json = {
    "logoPosition": "right",
    "pages": [

        {
            "name": "page1",
            "elements": [
                {
                    "type": "expression",
                    "name": "Info_scherm_start",
                    "title": "I den här undersökningen vill vi mäta dina uppskattningar av storlekar och avstånd i rymden. Resultaten av detta test är helt anonyma. Ditt namn kommer alltså aldrig att nämnas. Det finns inte heller några felaktiga svar, så länge du anger vad du själv tycker. Det är mycket möjligt att du verkligen inte vet svaret på vissa frågor och att du därför måste gissa. Det är inte alls något problem. Vi ger dig regelbundet möjlighet att ange om ett visst svar var en slumpmässig gissning. Om vissa saker är oklara under hela provet kan du alltid be provledaren om hjälp.",
                  },
                {
                    "type": "text",
                    "name": "Naam",
                    "title": "Namn:",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Leeftijd",
                    "title": "Ålder (år):",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true

                },
                {
                    "type": "radiogroup",
                    "name": "Gender",
                    "title": "Genus:",
                    "choices": [
                        "M",
                        "K",
                        "X",
                        "Jag vill helst inte säga",
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "Vilken skola går du i?",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Richting",
                    "title": "Vilken utbildningsinriktning har du?",
                    "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Har du någonsin lärt dig något om astronomi i skolan? Om ja, vad och när?",
                    "isRequired": true
                }
            ],
            "description": "Introduktion",
            "title": "Undersökning: Astronomiska storlekar och avstånd"
        },
        //RANKING QUESTIONS
        {
            "name": "page2",
            "elements": [
                {
                    "type": "ranking",
                    "name": "rangschikking_afstanden",
                    "title": "Rangordna följande avstånd från minsta (1) till största (4) genom att dra dem uppåt eller nedåt.",
                    "description": "Med ”Nästa stjärna” menar vi den stjärna som är närmast solen av alla stjärnor i universum.",
                    "choices": [
                        "Sol - Jord",
                        "Sol - Neptunus",
                        "Sol - Nästa stjärna",
                        "Jord - Måne"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                },
                {
                    "type": "ranking",
                    "name": "rangschikking_groottes",
                    "title": "Rangordna följande objekt i rymden från minst (1) till störst (4) på samma sätt.",
                    "choices": [
                        "Jorden",
                        "Månen",
                        "Solen",
                        "Nästa stjärna"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                }
            ],
            "description": "Rangordningsfrågor",
            "title": "Undersökning: Astronomiska storlekar och avstånd"
        },
        {
            "name": "page200",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_afstanden_fracties",
              "title": "I följande frågor kommer vi att gå lite djupare in på din tidigare rangordning av avstånd mellan olika objekt i rymden. Du kommer regelbundet att få möjlighet att revidera ett svar och ange om ditt svar var en gissning. Om ditt svar inte var en gissning utan snarare en (grov) uppskattning, ger vi dig alltid chansen att ange hur säker du är på ditt svar.",
              "description": "Med en gissning menar vi alltid att ditt svar var helt slumpmässigt, att du bara sa något utan någon idé eller resonemang bakom det. Så snart du för ett resonemang är det inte längre en gissning. Ett resonemang kan till exempel vara: 'Jag minns att vi en gång lärde oss på lektionen att avståndet X var mycket större än avståndet Y, men jag glömde exakt hur mycket större så jag skrev bara ett stort tal'."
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
                            "text": "Ange ett tal större än 1."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true && {Gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34bis",
                    "visibleIf": "{Afstanden_34bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true && {Gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true && {Gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23bis",
                    "visibleIf": "{Afstanden_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true && {Gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true && {Gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12bis",
                    "visibleIf": "{Afstanden_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true && {Gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
              "title": "I följande frågor lämnar vi avstånden för ett ögonblick och går in lite mer i detalj på din tidigare rangordning av storleken på olika föremål i rymden. Du kommer återigen att få regelbundna möjligheter att revidera ett svar och att ange om ditt svar var en gissning. Om ditt svar inte var en gissning utan snarare en (grov) uppskattning, kommer vi återigen att ge dig chansen att ange hur säker du är på ditt svar.",
              "description": "Med en gissning menar vi alltid att ditt svar var helt slumpmässigt, att du bara sa något utan någon idé eller resonemang bakom det. Så snart du för ett resonemang är det inte längre en gissning. Ett resonemang är till exempel: 'Jag minns att jag en gång läste att objekt X är mycket större än objekt Y, men jag glömde exakt hur mycket större så jag skrev bara ett stort tal'."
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
                            "text": "Ange ett tal större än 1."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true && {Gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_23bis",
                    "visibleIf": "{Groottes_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true && {Gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true && {Gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_12bis",
                    "visibleIf": "{Groottes_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true && {Gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
              "name": "Info_scherm_afstanden_reistijd",
              "title": "I de kommande frågorna gör vi ett slags tankeexperiment. Varje fråga handlar om en påhittad raket som gör en resa mellan olika objekt i rymden. Det är viktigt att notera att du kan glömma alla dina tidigare svar; så du behöver inte försöka omvandla dina tidigare svar till en restid. Du kan helt enkelt ge ett nytt svar, utan att ta alltför stor hänsyn till dina tidigare svar. Du kommer återigen att få regelbundna möjligheter att revidera ett svar och ange om ditt svar var en gissning. Om ditt svar inte var en gissning utan snarare en (grov) uppskattning, kommer vi gång på gång att ge dig chansen att ange hur säker du är på ditt svar.",
              "description": "Med en gissning menar vi alltid att ditt svar var helt slumpmässigt, att du bara sa något utan någon idé eller resonemang bakom det. Så snart du för ett resonemang är det inte längre en gissning. Ett resonemang kan till exempel vara: 'Jag minns att jag såg i en film en gång att avståndet Y är mycket mindre än avståndet X, men jag glömde exakt hur mycket mindre, så jag skrev bara in en liten restid'."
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true && {Reistijd_gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ],
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_34bis",
                    "visibleIf": "{Reistijd_afstanden_34bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true && {Reistijd_gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
            "name": "page22",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_23",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true && {Reistijd_gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ],
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_23bis",
                    "visibleIf": "{Reistijd_afstanden_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true && {Reistijd_gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
            "name": "page25",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_12",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true && {Reistijd_gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "dagar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "dagar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "veckor",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "veckor",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "år",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "år",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        }
                    ],
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_akkoord_afstanden_12bis",
                    "visibleIf": "{Reistijd_afstanden_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true && {Reistijd_gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
              "title": "I de kommande frågor kommer vi att genomföra ett nytt men liknande tankeexperiment. Det handlar nu om ett hypotetiskt flygplan som gör en resa runt olika objekt i rymden. Precis som tidigare får du glömma alla dina tidigare svar; du behöver alltså inte försöka omvandla dina tidigare svar till en restid. Du kan ge ett nytt svar utan att ta hänsyn till dina tidigare svar. Du kommer återigen att få möjligheten att revidera ett svar och att ange om ditt svar var en gissning. Om ditt svar inte var en gissning utan snarare en (grov) uppskattning, får du återigen chansen att ange hur säker du är på ditt svar.",
              "description": "Med en gissning menar vi alltid att ditt svar var helt slumpmässigt, att du helt enkelt sa något utan någon idé eller resonemang bakom. Så snart du för ett resonemang är det alltså inte längre en gissning. Ett möjligt resonemang kan vara: 'Jag minns att vi en gång i skolan lärde oss att objekt Y är mycket mindre än objekt X, men jag har glömt hur mycket mindre exakt, så jag angav bara en kort restid'."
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true && {Reistijd_gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true && {Reistijd_gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true && {Reistijd_gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
                            "name": "sekunder",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "sekunder",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "Den totala tid du angav är längre än den tid som nämns i uppgiften. Det stämmer inte överens med din tidigare rangordning. Ange en kortare restid."
                                }
                            ]
                        },
                        {
                            "name": "minuter",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minuter",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "timmar",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "timmar",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Ange ett tal större än 0, eller lämna denna ruta tom."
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
                    "description": "Med 'håller med' menar vi här att du anser att denna ritning är en realistisk representation i rätt skala.",
                    "labelTrue": "Håller med",
                    "labelFalse": "Ändra",
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Justera ditt svar ovan tills du är nöjd med visualiseringen. Välj sedan 'Håller med' på denna fråga.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true",
                    "title": "Skulle du säga att ditt svar var en helt slumpmässig gissning eller snarare en välgrundad uppskattning?",
                    "labelTrue": "Gissning",
                    "labelFalse": "Uppskattning",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true && {Reistijd_gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Vänster = mycket osäker, Höger = mycket säker)",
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
        //VANAF HIER DELETEN VOOR AFNAME BIJ KLASSEN ZONDER OPVOLG-INTERVIEW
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
                            "text": "Ange ett tal större än 1."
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
                            "text": "Ange ett tal större än 1."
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
                    "title": "I Sverige upplever vi olika årstider under året. Vad är den viktigaste orsaken till detta?",
                    "choices": [
                        "Avståndet från jorden till solen förändras under året",
                        "Jordens fart i sin bana runt solen förändras under året",
                        "På grund av den lutande axeln på jorden befinner sig Sverige ibland närmare och ibland längre bort från solen under året",
                        "På grund av den lutande axeln på jorden förändras den maximala höjd som solen når under en dag under året",
                        "Under vintern finns det fler moln än under sommaren, vilket gör att jorden kan värmas mindre under vintern",
                        "Jag vet inte"
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "checkbox",
                    "name": "oorzaak_maanfasen",
                    "title": "Varför verkar formen på månen, som vi ser den från jorden, förändras över tid? Flera svar är möjliga.",
                    "choices": [
                      {
                        "value": "object",
                        "text": "Ibland blockerar vissa objekt vår sikt på (en del av) månen"
                      },
                      {
                        "value": "schaduw_zon",
                        "text": "Ibland ligger månen (delvis) i skuggan av solen"
                      },
                      {
                        "value": "schaduw_aarde",
                        "text": "Ibland ligger månen (delvis) i skuggan av jorden"
                      },
                      {
                        "value": "relatieve_positie_maan",
                        "text": "Månens position i förhållande till jorden och solen förändras över tid"
                      },
                      {
                        "value": "rotatie",
                        "text": "Månen har en ljus och en mörk sida och roterar kring sin axel"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Jag vet inte"
                    }
                    ],
                    "isRequired": true
                  },
            ]
        },
        { 
            "name": "lastpage",
            "elements": 
            [
                {
                    "type": "text",
                    "name": "Aardes_tussen_AM",
                    "title": "Hur många gånger får jorden plats i avståndet mellan jorden och månen?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Ange ett tal större än 1."
                        }
                    ],
                    "isRequired": true

                },
            ],
            "title": "Undersökning: Astronomiska storlekar och avstånd"
        },
        //TOT HIER DELETEN
    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Nästa",
    "completeText": "Avsluta"
}