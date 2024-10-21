export const json = {
    "logoPosition": "right",
    "pages": [

        {
            "name": "page1",
            "elements": [
                {
                    "type": "expression",
                    "name": "Info_scherm_start",
                    "title": "In this survey, we would like to assess your estimations on sizes and distances in space. The results of this test are strictly anonymous, so your name will never be mentioned. There are no wrong answers, as long as you enter what you really think. It is possible that you really don't know the answer to some questions, and that you have to make a random guess. That is totally fine. If so, we always give you the opportunity to indicate that a certain answer was a guess. If some things are not clear throughout the test, please ask the supervisor for clarification. "
                  },
                {
                    "type": "text",
                    "name": "Naam",
                    "title": "Name:",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Leeftijd",
                    "title": "Age:",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Enter an age greater than 0."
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
                        "I would rather not say",
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "School",
                    "title": "To which school are you going?",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Richting",
                    "title": "Which program do you follow at school?",
                    "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Did you ever learn about astronomy at school? If so, when was that and what did you learn?",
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
                    "title": "Rank the following distances from smallest (1) to largest (4) by dragging them up or down.",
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
              "description": "By 'guess', we mean that your answer was completely random, so that you just said anything without any idea or reasoning behind it. As soon as you follow some reasoning, it is no longer a guess. An example of a reasoning is also: 'I remember that we once learned in class that distance X was much greater than distance Y, but I forgot how much greater exactly so I just entered a large number’. "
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
                            "text": "Enter a number greater than 1."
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
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Left = very uncertain, right = very certain)",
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
                            "text": "Enter a number greater than 1."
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
                    "title": "Hoe zeker ben je van je antwoord?",
                    "description": "(Left = very uncertain, right = very certain)",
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
                            "text": "Enter a number greater than 0."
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
                            "text": "Enter a number greater than 0."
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
                    "title": "In Belgium we experience different seasons throughout the year. What is the most important reason for this?",
                    "choices": [
                        "The distance between the Sun and the Earth changes throughout the year",
                        "The velocity of the Earth in its orbit around the Sun changes throughout the year",
                        "Due to the tilt of the Earth's axis, Belgium is sometimes closer and sometimes further from the Sun",
                        "Due to the tilt of the Earth's axis, the maximum height the Sun reaches in a day changes throughout the year",
                        "During the winter there are more clouds, so that the Earth can warm up less during winter",
                        "I really don't know"
                    ],
                    "otherText": "F",
                    "isRequired": true
                },
                {
                    "type": "checkbox",
                    "name": "oorzaak_maanfasen",
                    "title": "Why does the Moon, as seen from Earth, appear to change shape over time? Multiple answers are possible.",
                    "choices": [
                      {
                        "value": "object",
                        "text": "Sometimes certain objects block our sight on (a part of) the Moon"
                      },
                      {
                        "value": "schaduw_zon",
                        "text": "Sometimes the Moon is (partly) in the shadow of the Sun"
                      },
                      {
                        "value": "schaduw_aarde",
                        "text": "Sometimes the Moon is (partly) in the shadow of the Earth"
                      },
                      {
                        "value": "relatieve_positie_maan",
                        "text": "The position of the Moon relative to those of the Earth and the Sun changes over time"
                      },
                      {
                        "value": "rotatie",
                        "text": "The Moon has a bright and a dark side and rotates around its axis"
                      },
                      {
                        "value": "weet_niet",
                        "text": "I really don't know"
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
                    "title": "How many times does the Earth fit in the distance between the Earth and the Moon?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Enter a number greater than 0."
                        }
                    ],
                    "isRequired": true

                },
            ],
            "description": "Inleiding",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Volgende",
    "completeText": "Voltooien"
}