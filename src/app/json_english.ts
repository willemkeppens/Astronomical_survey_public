export const json = {
    "logoPosition": "right",
    "pages": [

        {
            "name": "page1",
            "elements": [
                {
                    "type": "expression",
                    "name": "Info_scherm_start",
                    "title": "In this survey, we would like to assess your estimations on sizes and distances in space. The results of this test are strictly anonymous, so your name will never be mentioned. There are no wrong answers, as long as you enter what you really think. It is very well possible that you really don't know the answer to some questions, and that you have to make a random guess. That is totally fine. If so, we always give you the opportunity to indicate that a certain answer was a guess. If some things are not clear throughout the test, please don't hesitate to ask the supervisor for clarification.",
                  },
                {
                    "type": "text",
                    "name": "Naam",
                    "title": "Name:",
                    //"isRequired": true
                },
                {
                    "type": "text",
                    "name": "Leeftijd",
                    "title": "Age (years):",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter an age greater than 1."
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
                        "F",
                        "X",
                        "I would rather not say",
                    ],
                    "otherText": "F",
                    //"isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "To which school are you going?",
                    //"isRequired": true
                },
                {
                    "type": "text",
                    "name": "Richting",
                    "title": "Which program do you follow at school?",
                    //"isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Did you ever learn about astronomy at school? If so, when was that and what did you learn?",
                    //"isRequired": true
                }
            ],
            "description": "Introduction",
            "title": "Survey: Astronomical sizes and distances"
        },
        //RANKING QUESTIONS
        {
            "name": "page2",
            "elements": [
                {
                    "type": "ranking",
                    "name": "rangschikking_afstanden",
                    "title": "Rank the following distances from smallest (1) to largest (4) by dragging them up or down the screen.",
                    "description": "By 'Next star', we mean the star that is closest to the Sun of all stars in the universe.",
                    "choices": [
                        "Sun - Earth",
                        "Sun - Neptune",
                        "Sun - Next star",
                        "Earth - Moon"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                },
                {
                    "type": "ranking",
                    "name": "rangschikking_groottes",
                    "title": "Rank the following objects in space from smallest (1) to largest (4) in the same way as before.",
                    "choices": [
                        "Earth",
                        "Moon",
                        "Sun",
                        "Next star"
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
              "title": "In the following questions, we zoom in on your previous ranking of the different distances in space. You will often get the chance to reconsider an answer or to indicate that a certain answer was a complete guess. If your answer was not a completely random guess but rather a (rough) estimate, you will always get the opportunity to indicate how certain you are of your answer.",
              "description": "By 'guess', we mean that your answer was completely random, so that you just said anything without any idea or reasoning behind it. As soon as you follow some reasoning, it is no longer a guess. An example of a reasoning is also: 'I remember that we once learned in class that distance X was much greater than distance Y, but I forgot how much greater exactly so I just entered a large number'."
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
                            "text": "Please enter a number greater than 1."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true && {Gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34bis",
                    "visibleIf": "{Afstanden_34bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true && {Gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true && {Gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23bis",
                    "visibleIf": "{Afstanden_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true && {Gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true && {Gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12bis",
                    "visibleIf": "{Afstanden_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true && {Gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
              "title": "In the next few questions, we leave the distances for what they are and instead zoom in on your previous ranking of the sizes of different objects in space. As before, you will regularly have the chance to reconsider an answer and to indicate whether a certain answer was a random guess. If your answer was no guess but rather a (rough) estimate, then you will always have the chance to indicate how certain you are of your answer.",
              "description": "By 'guess', we mean that your answer was completely random, so that you just said anything without any idea or reasoning behind it. As soon as you follow some reasoning, it is no longer a guess. An example of a reasoning is also: 'I remember that we once learned in class that object X was much greater than object Y, but I forgot how much greater exactly so I just entered a large number."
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
                            "text": "Please enter a number greater than 1."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true && {Gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_23bis",
                    "visibleIf": "{Groottes_23bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true && {Gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Please enter a number greater than 1."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true && {Gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "text": "Pleas enter a number greater than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_groottes_12bis",
                    "visibleIf": "{Groottes_12bis} notempty",
                    "title": "Wordt geformuleerd in app.component.ts",
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true && {Gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
              "title": "In the next few questions, we will do some sort of thought experiment. It always involves an imaginary spaceship travelling between different objects in space. It is important to know that you can forget all your previous answers; you don't have to recalculate any previous answers into terms of a travel time. You can simply make a new estimation for every question. As before, you will regularly get the chance to reconsider an answer and to indicate whether an answer was a random guess. If an answer was not a random guess but rather a (rough) estimation, you will always have the chance to indicate how certain you are of your answer.",
              "description": "By 'guess', we mean that your answer was completely random, so that you just said anything without any idea or reasoning behind it. As soon as you follow some reasoning, it is no longer a guess. An example of a reasoning is also: 'I remember that we once learned in class that distance X was much greater than distance Y, but I forgot how much greater exactly so I just entered a small travel time."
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34} = true && {Reistijd_gok_afstanden_34} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_34bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_34bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_34bis} = true && {Reistijd_gok_afstanden_34bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23} = true && {Reistijd_gok_afstanden_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_23bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_23bis} = true && {Reistijd_gok_afstanden_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12} = true && {Reistijd_gok_afstanden_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "days",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "days",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "weeks",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "weeks",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "years",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "years",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_afstanden_12bis",
                    "visibleIf": "{Reistijd_akkoord_afstanden_12bis} = true && {Reistijd_gok_afstanden_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
              "title": "In the next few questions, we will do a new but similar thought experiment. It always involves an imaginary airplane travelling around different objects in space. It is important to know that you can forget all your previous answers; you don't have to recalculate any previous answers into terms of a travel time. You can simply make a new estimation for every question. As before, you will regularly get the chance to reconsider an answer and to indicate whether an answer was a random guess. If an answer was not a random guess but rather a (rough) estimation, you will always have the chance to indicate how certain you are of your answer.",
              "description": "By 'guess', we mean that your answer was completely random, so that you just said anything without any idea or reasoning behind it. As soon as you follow some reasoning, it is no longer a guess. An example of a reasoning is also: 'I remember that we once learned in class that object X was much greater than object Y, but I forgot how much greater exactly so I just entered a small travel time."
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23",
                    "visibleIf": "{Reistijd_akkoord_groottes_23} = true && {Reistijd_gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_23bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_23bis} = true && {Reistijd_gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12",
                    "visibleIf": "{Reistijd_akkoord_groottes_12} = true && {Reistijd_gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
                            "name": "seconds",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "seconds",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text": "The total travel time you entered is larger than the time mentioned in the question statement. That is contradictory to your previous ranking. Please enter a smaller travel time."
                                }
                            ]
                        },
                        {
                            "name": "minutes",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "minutes",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
                                },
                                {
                                    "type": "expression",
                                    "expression": "validateTime()",
                                    "text":" "
                                }
                            ]
                        },
                        {
                            "name": "hours",
                            "placeholder": "0",
                            "inputType": "number",
                            "title": "hours",
                            "validators": [
                                {
                                    "type": "numeric",
                                    "minValue": 1e-100,
                                    "text": "Enter a number greater than 0, or leave this box empty."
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
                    "description": "By 'Agree', we mean that this drawing is a realistic representation to scale in your opinion.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Please adjust your answer above until you are satisfied with the visualization. Then select 'Agree' for this question.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Reistijd_akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Reistijd_gok_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true",
                    "title": "Would you say that your answer was a completely random guess or rather a reasoned estimation?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimation",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Reistijd_zekerheid_groottes_12bis",
                    "visibleIf": "{Reistijd_akkoord_groottes_12bis} = true && {Reistijd_gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "How certain are you of your answer?",
                    "description": "(Left = very uncertain, Right = very certain)",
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
    "pageNextText": "Next",
    "completeText": "Complete"
}