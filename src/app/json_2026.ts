export const json = {
    "logoPosition": "right",
    "widthMode": "static",
    "width": "900px",
    "pages": [
        {
            "name": "consentpage",
            "elements": [
                
                {
                "type": "html",
                "name": "consentpage",
                "html": "<iframe src='assets/consent.html' style='width:100%; height:80vh; border:none;'></iframe>"                
                },

                {
                    "type": "radiogroup",
                    "name": "contactinfo",
                    "title": "I would like to stay informed about the progress of this research.",
                    "choices": ["Yes", "No"]
                },

                {
                    "type" : "text",
                    "name" : "email",
                    "title" : "Enter your email adress below. This email adress will only be used to communicate the results of this research.",
                    "visibleIf": "{contactinfo} contains Yes",
                },

                {
                    "type" : "checkbox",
                    "name" : "Consent",
                    "title" : "I have read and understood the information above, and I have received answers to all my questions regarding this study. I agree to participate.",
                    "choices" : ["I agree"],
                    "isRequired": true,
                }

            ]
        },

        {
            "name": "page1",
            "elements": [
                {
                    "type": "expression",
                    "name": "Info_screen_start",
                    "title": "In this survey, we would like to assess your knowledge of astronomy. The results will be processed completely anonymously; your name will never be shared, not even with your teacher. For this test, we are only interested in your own thoughts. If anything is unclear, you can always ask the supervisor for help."
                  },
                {
                    "type": "text",
                    "name": "Name",
                    "title": "Name:",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Age",
                    "title": "Age:",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter an age lager than 0."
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
                        "F",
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
                    "name": "Study_program",
                    "title": "Which study program do you follow at school?",
                    "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomy",
                    "title": "Have you ever learned something about astronomy at school? If so, what and when?",
                    "isRequired": true
                }
            ],
            "description": "Introduction",
            "title": "Survey: Astronomical knowledge of secondary school students"
        },
        {
            "name":"Initial_input_page_moon",
            "elements": [
                {
              "type": "checkbox",
              "name": "Initial_question_apparentmoon",
              "title": "Imagine that you're looking at a full Moon. Does the full Moon always appear to be the same size, regardless of where you are? Select one or more answers below.",
              "description": "Of course, we're not talking about the actual, physical size of the Moon, but rather about how large it appears to us in the sky. We also refer to this as the 'apparent size' of the Moon.",
              "choices": [
                "Yes, the Moon looks the same size, always and everywhere",
                "No, it varies through time",
                "No, it varies depending where you are on Earth",
                "No, it depends on where in the sky you see the Moon",
                "No, for another reason",
                "I really don't know"
              ],
              "isRequired": true
            }
            ]
        },
        {
            "name": "Initial_explanation_page_moon",
            "visibleIf": "{Initial_question_apparentmoon} contains 'No, it varies through time' || {Initial_question_apparentmoon} contains 'No, it varies depending where you are on Earth' || {Initial_question_apparentmoon} contains 'No, it depends on where in the sky you see the Moon' || {Initial_question_apparentmoon} contains 'No, for another reason'",
            "elements": [
            {
                "type": "comment",
                "name": "Initial_question_apparentmoon_explain",
                "title": "Explain your previous answer: why does the apparent size of the Moon vary? You may include a sketch in the canvas below.",
                "visibleIf": "{Initial_question_apparentmoon} notempty",
                "isRequired": true
            },
            {
                "type": "html",
                "name": "canvas_question_apparentmoon",
                "html": "<div id='canvas-container'></div>",
                //"visibleIf": "{Initial_question_apparentmoon} notempty",  //DOES NOT WORK, TO FI
            }

            ],
            "description": "Part 1/4"

        },
       {
            "name":"Initial_input_page_sun",
            "elements": [
                {
              "type": "checkbox",
              "name": "Initial_question_apparentsun",
              "title": "Now imagine that you're looking directly at the Sun (while using appropriate eye protection). Does the Sun appear to be the same size, always and everywhere? Select one or more answers below.",
              "description": "Of course, we're not talking about the actual, physical size of the Sun, but rather about how large it appears to us in the sky. We also refer to this as the 'apparent size' of the Sun.",
              "choices": [
                "Yes, the Sun looks the same size, always and everywhere",
                "No, it varies through time",
                "No, it varies depending where you are on Earth",
                "No, it depends on where in the sky you see the Sun",
                "No, for another reason",
                "I really don't know"
              ],
              "isRequired": true
            },
        ],
    },
    {
        "name": "Initial_explanation_page_sun",
        "visibleIf": "{Initial_question_apparentsun} contains 'No, it varies through time' || {Initial_question_apparentsun} contains 'No, it varies depending where you are on Earth' || {Initial_question_apparentsun} contains 'No, it depends on where in the sky you see the Sun' || {Initial_question_apparentsun} contains 'No, for another reason'",
        "elements": [
            {
                "type": "comment",
                "name": "Initial_question_apparentsun_explain",
                "title": "Explain your previous answer: why does the apparent size of the Sun vary? You may include a sketch in the canvas below.",
                "visibleIf": "{Initial_question_apparentsun} notempty",
                "isRequired": true
            },
            {
                "type": "html",
                "name": "canvas_question_apparentsun",
                //"visibleIf": "count({Initial_question_apparentsun}) > 0",
                "html": "<div id='canvas-container'></div>",
            }
            ],
            "description": "Part 1/4",
        },

        {
            "name": "Concept_cartoon_apparentMoon1",
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon1",
                "title": "In another class, a teacher also asked the students whether they thought the Moon appeared to be the same size always and everywhere. She also asked them to illustrate their answers with a sketch, noting that they did not need to worry about the accuracy of the scale in their drawings. Alex (A), Bob (B), Celine (C), Dirk (D), Els (E), and Finn (F) each provided a different answer. Read the students' responses below and examine their sketches (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "first_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentmoonsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_moonsize_variation1",
                    "title": "Who do you think is right in the drawing above? You may select multiple answers.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "horizon",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "dont_know",
                        "text": "I really don't know"
                    }
                    ],
                    "isRequired": true
                  },
            ],
        "description": "Deel 2/4"

        },
        {
            "name": "Evaluation_apparentmoon1",
            "elements": [
                {
                    "type": "html",
                    "name": "first_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'equator'",
                    "html": "<img src='assets/maan_evenaar.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Moon thus appears larger as you are closer to the equator (because you are then physically closer to the Moon). Above, we show Alex's sketch once again. Note that Alex is not accounting for scale; the purpose of this sketch is simply to illustrate the effect. How many times larger do you think the Moon appears when viewed from the equator compared to when viewed from the North Pole (due to this effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "No observable difference (with the naked eye)" },
                        { "value": 1, "text": "1,2 times larger diameter" },
                        { "value": 2, "text": "1,5 times larger diameter" },
                        { "value": 3, "text": "2 times larger diameter" },
                        { "value": 4, "text": "4 times larger diameter" },
                        { "value": 5, "text": "6 times larger diameter" },
                        { "value": 6, "text": "8 times larger diameter" },
                        { "value": 7, "text": "10 times larger diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_equator_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Iemand op de evenaar zou de rechtse grootte zien wanneer iemand op de noordpool de linkse grootte ziet.",
                    "hideNumber": true,
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'horizon'",
                    "html": "<img src='assets/maan_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'horizon'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Maan er dus groter uitziet als ze hoog aan de hemel staat dan wanneer ze laag boven de horizon staat (omdat de afstand tot de Maan kleiner is wanneer ze hoog aan de hemel staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet hoog aan de hemel vergeleken met laag boven de horizon (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_horizon_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou hoog aan de hemel te zien zijn en de linkse Maan laag boven de horizon."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_horizon_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_elliptic",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'elliptic'",
                    "html": "<img src='assets/maan_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze dichter bij de Aarde staat in haar elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer ze dichterbij staat vergeleken met wanneer ze verder weg staat (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_elliptic_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou te zien zijn wanneer ze dicht bij de Aarde staat en de linkse Maan wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_refraction",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'refraction'",
                    "html": "<img src='assets/maan_atmosfeer.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_refraction_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou laag boven de horizon te zien zijn en de linkse Maan hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "First_otherexplanation_apparentmoon",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Maan varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'other_variation'",
                    "isRequired": true, 
                },

                {
                     "type": "rating",
                    "name": "First_image_other_evaluation",
                    "visibleIf": "{First_otherexplanation_apparentmoon} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Maan varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Maan kan worden omwille van deze reden?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_other_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Maan op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 
            ],
        "description": "Deel 2/4"

        },
        {
            "name": "Concept_cartoon_apparentSun1",
            "elements": [
                {
                "type": "expression",
                "name": "uitleg_conceptcartoon_Sun1",
                "title": "De leerkracht vroeg de leerlingen ook of ze dachten dat de Zon er altijd en overal even groot uitzag. Ze vroeg hen ook om hun antwoord met een schets te verduidelijken. Ze moesten zich daarbij geen zorgen maken over de juistheid van de schaal in de schets. Alex (A), Bob (B), Celine (C), Dirk (D), Els (E) en Finn (F) gaven elk een ander antwoord. Lees de antwoorden van de leerlingen hieronder en bekijk de schetsen (zoom in indien nodig)."
                },
                {
                    "type": "html",
                    "name": "first_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentsunsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation1",
                    "title": "Wie denk je dat gelijk heeft in bovenstaande tekening? Je mag meerdere antwoorden aanduiden.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "hemisphere",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het echt niet"
                    }
                    ],
                    "isRequired": true
                  },
            ],
        "description": "Deel 2/4",
        },
        {
            "name": "Evaluation_apparentsun1",
            "elements": [
                {
                    "type": "html",
                    "name": "first_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'equator'",
                    "html": "<img src='assets/apparentsun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'equator'",
                    "title": "Je gaf net aan dat Alex (A) gelijk heeft, en dat de Zon er dus 's middags groter uitziet dan bij zonsopgang (omdat je 's middags fysiek dichter bij de Zon bent dan tijdens zonsopgang). Hierboven tonen we de bijhorende schets van Alex nog eens. Merk op dat Alex geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon er 's middags uitziet vergeleken met tijdens zonsopgang (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_equator_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou dan 's middags te zien zijn en de linkse Zon tijdens zonsopgang.",
                    "hideNumber": true,
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_hemisphere",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'hemisphere'",
                    "html": "<img src='assets/apparentsun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'hemisphere'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Zon er dus groter uitziet vanop het ene halfrond dan vanop het andere (omdat de Aardas gekanteld is en het ene halfrond dus dichter bij de Zon staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet vanop het ene halfrond vergeleken met het andere halfrond (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_hemisphere_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou vanop het dichtere halfrond te zien zijn en de linkse Zon vanop het verdere halfrond."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_elliptic_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'elliptic'",
                    "html": "<img src='assets/apparentsun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Zon er dus groter uitziet naarmate de Aarde dichter bij staat in zijn elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer de Aarde dichterbij staat vergeleken met wanneer ze verder weg staat (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou te zien zijn wanneer ze dicht bij de Aarde staat en de linkse Zon wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "first_image_refraction_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'refraction'",
                    "html": "<img src='assets/apparentsun_refraction.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Zon er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effect)?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_refraction_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou laag boven de horizon te zien zijn en de linkse Zon hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "First_otherexplanation_apparentsun",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Zon varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'other_variation'",
                    "isRequired": true, 
                },

                {
                     "type": "rating",
                    "name": "First_image_other_evaluation_sun",
                    "visibleIf": "{First_otherexplanation_apparentsun} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Zon varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Zon kan worden omwille van deze reden?",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{First_image_other_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Zon op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 
            ],
        "description": "Deel 2/4"

        },

        //RANKING QUESTIONS
        {
            "name": "page2",
            "elements": [

                /*
                {
                    "type": "radiogroup",
                    "name": "rangschikking_afstanden",
                    "title": "Welke van de twee onderstaande afstanden is het grootst?",
                    //"description": "Met 'Volgende ster' bedoelen we de ster die het dichtst bij de Zon staat van alle sterren in het heelal.",
                    "choices": [
                        "Aarde - Zon",
                        //"Zon - Neptunus",
                        //"Zon - Volgende ster",
                        "Aarde - Maan"
                    ],
                    "isRequired": true,
                    "choicesOrder": "random",
                },
                */
                
                {
                    "type": "ranking",
                    "name": "rangschikking_groottes",
                    "title": "Rangschik de volgende objecten in de ruimte VAN KLEIN (1) NAAR GROOT (3) door ze naar boven of beneden te slepen.",
                    "choices": [
                        "Aarde",
                        "Maan",
                        "Zon",
                        //"Volgende ster"
                    ],
                    "isRequired": true,
                    //"choicesOrder": "random",
                }
            ],
            "description": "Deel 3/4",
        },

        
        {
            "name": "page200",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
             {
              "type": "expression",
              "name": "Info_scherm_afstanden_fracties",
              "title": "In het vervolg van de test gaan we wat dieper in op je ideeën over afstanden en groottes in de ruimte. Je krijgt regelmatig de kans om een antwoord te herzien en om aan te geven of je antwoord een gok was. Als je antwoord geen gok was maar eerder een (ruwe) inschatting, dan geven we je steeds de kans om aan te geven hoe zeker je bent van je antwoord.",
              "description": "Met een gok bedoelen we steeds dat je antwoord compleet willekeurig was, dat je dus zomaar iets gezegd hebt zonder dat er een redenering achter zit. Van zodra je wel een redenering maakt, is het dus geen gok meer. Een redenering is bijvoorbeeld ook: 'Ik herinner me dat we ooit in de klas hebben geleerd dat object X veel groter was dan object Y, maar ik ben vergeten hoeveel groter precies dus ik heb gewoon een groot getal ingegeven'."
            },
            ]
        },

        /*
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
            ],
        "description": "Deel 3/4",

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
                    "title": "Was je antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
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
            ],
        "description": "Deel 3/4",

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
                    //"setValueExpression": "{firstguess}",
                    //"setValueIf": "{Afstanden_12bis} empty or not {Afstanden_12.isModified}",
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
                            "text": "Pas je antwoord hierboven aan tot je tevreden bent met de tekening. Selecteer dan 'Akkoord' op deze vraag.",    //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_afstanden_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",
                    "title": "Was je antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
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
            ],
            "description": "Deel 3/4",
        },
        
        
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
        */

        //SIZES 1 VERSUS 2 (1)
        {
            "name": "page15",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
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
            ],
            "description": "Deel 3/4",
        },
        {
            "name": "page16",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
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
                    "title": "Was je antwoord over de relatieve groottes van de Aarde en de Maan een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12",
                    "visibleIf": "{Akkoord_groottes_12} = true && {Gok_groottes_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                },
                
                {
                    "type": "boolean",
                    "name": "Gok_extravraag_12",
                    "visibleIf": "{Akkoord_groottes_12} = true",
                    "title": "Was je antwoord over de afstand tussen de Aarde en de Maan een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_extravraag_12",
                    "visibleIf": "{Akkoord_groottes_12} = true && {Gok_extravraag_12} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }

            ],
            "description": "Deel 3/4",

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
                    //"setValueExpression": "{firstguesssize}",
                    //"setValueIf": "{Groottes_12bis} empty or not {Groottes_12.isModified}",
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
                    //"setValueExpression": "{firstguessdistance}",
                    //"setValueIf": "{Extra_vraag_12bis} empty or {Extra_vraag_12bis} = {firstguessdistance}",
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
                            "text": "Pas je antwoord hierboven aan tot je tevreden bent met de tekening. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_12bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",
                    "title": "Was je antwoord over de relatieve groottes van de Aarde en de Maan een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true && {Gok_groottes_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                },

                {
                    "type": "boolean",
                    "name": "Gok_extravraag_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true",
                    "title": "Was je antwoord over de afstand tussen de Aarde en de Maan een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_extravraag_12bis",
                    "visibleIf": "{Akkoord_groottes_12bis} = true && {Gok_extravraag_12bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",
        },


        //VARIATION IN MOON-EARTH DISTANCE
        {
            "name": "variation_moon_inputpage",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                    "type": "text",
                    "name": "First_variation_moondistance",
                    "title": "Als dit de maximale afstand tussen de Aarde en de Maan is, met hoeveel procent kan die dan afnemen (doorheen een maand) om de minimale afstand te bekomen? Als je denkt dat die afstand niet varieert, vul dan 0 in. Als je denkt dat de Maan helemaal tot tegen de Aarde kan komen, vul dan 100 in.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Voer een getal tussen 0 en 100 in."
                        }
                    ],
                    "isRequired": true
                },
            ]
        },

        {
            "name": "first_visualisation_moondistance",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_variatie_maanafstand",
                    "title": "Je vorige antwoord ziet er op schaal zo uit. De rechtse, blauwe bol stelt nog steeds de Aarde voor. De linkse donkergrijze bol is de Maan op haar maximale afstand van de Aarde. De doorzichtige bol rechts daarvan stelt de Maan voor op haar minimale afstand van de Aarde. Ga je akkoord met deze tekening op schaal, of wil je je vorige antwoord nog veranderen?",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_variatie_maanafstand",
                    "visibleIf": "{Akkoord_variatie_maanafstand} = true",
                    "title": "Was je vorige antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_variatie_maanafstand",
                    "visibleIf": "{Akkoord_variatie_maanafstand} = true && {Gok_variatie_maanafstand} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je vorige antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",

        },
        //VARIATION MOON DISTANCE (2)
        {
            "name": "second_visualisation_moondistance",
            "visibleIf": "{Akkoord_variatie_maanafstand} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Second_variation_moondistance",
                    "title": "Als je niet akkoord gaat met de vorige voorstelling, wat is dan een beter antwoord? Met hoeveel procent kan de maximale afstand tussen de Aarde en de Maan afnemen (doorheen een maand) om de minimale afstand te bekomen? Als je denkt dat die afstand niet varieert, vul dan 0 in. Als je denkt dat de Maan helemaal tot tegen de Aarde kan komen, vul dan 100 in.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Voer een getal tussen 0 en 100 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_variatie_maanafstandbis",
                    "visibleIf": "{Second_variation_moondistance} notempty",
                    "title": "Wanneer je een nieuw antwoord ingeeft (en op enter drukt), zie je de voorstelling hierboven veranderen. De rechtse, blauwe bol stelt nog steeds de Aarde voor. De linkse, donkergrijze bol is de Maan op haar maximale afstand van de Aarde. De doorzichtige bol rechts daarvan stelt de Maan voor op haar minimale afstand van de Aarde. Ga je nu wel akkoord met deze voorstelling? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas je antwoord hierboven aan tot je tevreden bent met de voorstelling. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_variatie_maanafstandbis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_variatie_maanafstandbis",
                    "visibleIf": "{Akkoord_variatie_maanafstandbis} = true",
                    "title": "Was je vorige antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_variatie_maanafstandbis",
                    "visibleIf": "{Akkoord_variatie_maanafstandbis} = true && {Gok_variatie_maanafstandbis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je vorige antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",
        },


        {
            "name": "Concept_cartoon_apparentMoon2",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                "type": "expression",
                "name": "uitleg_conceptcartoon2",
                "title": "Hierboven blijven we het schaalmodel van het Aarde-Maan systeem tonen, op basis van de relatieve afstanden en groottes die je net aangaf. We hernemen nu even de eerdere verklaringen van de leerlingen over de schijnbare grootte van de Maan. Bekijk deze verklaringen opnieuw, met je schaalmodel van de Aarde en de Maan in gedachten (zoom in indien nodig)."
                },
                {
                    "type": "html",
                    "name": "second_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentmoonsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_moonsize_variation2",
                    "title": "Wie denk je dat gelijk heeft in bovenstaande tekening? Je mag meerdere antwoorden aanduiden.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "horizon",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het echt niet"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 3/4",
        },
        {
            "name": "Evaluation_apparentmoon2",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                    "type": "html",
                    "name": "second_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'equator'",
                    "html": "<img src='assets/maan_evenaar.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'equator'",
                    "title": "Je gaf net aan dat Alex (A) gelijk heeft, en dat de Maan er dus groter uitziet naarmate je dichter bij de evenaar staat (omdat je dan fysiek dichter bij de Maan bent). Hierboven tonen we de bijhorende schets van Alex nog eens. Merk op dat Alex geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet vanop de evenaar vergeleken met vanop de noordpool (omwille van dit effect)? Neem het schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_equator_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Iemand op de evenaar zou de rechtse grootte zien wanneer iemand op de noordpool de linkse grootte ziet."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_horizon",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'horizon'",
                    "html": "<img src='assets/maan_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'horizon'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Maan er dus groter uitziet als ze hoog aan de hemel staat dan wanneer ze laag boven de horizon staat (omdat de afstand tot de Maan kleiner is wanneer ze hoog aan de hemel staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet hoog aan de hemel vergeleken met laag boven de horizon (omwille van dit effect)? Neem het schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_horizon_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou hoog aan de hemel te zien zijn en de linkse Maan laag boven de horizon."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_horizon_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_elliptic",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'elliptic'",
                    "html": "<img src='assets/maan_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze dichter bij de Aarde staat in haar elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer hij dichterbij staat vergeleken met wanneer hij verder weg staat (omwille van dit effect)? Neem het schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_elliptic_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou te zien zijn wanneer ze dichtbij de Aarde staat en de linkse Maan wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_refraction",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'refraction'",
                    "html": "<img src='assets/maan_atmosfeer.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effet)? Neem het schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_refraction_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou laag boven de horizon te zien zijn en de linkse Maan hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "Second_otherexplanation_apparentmoon",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Maan varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Second_image_other_evaluation",
                    "visibleIf": "{Second_otherexplanation_apparentmoon} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Maan varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Maan kan worden omwille van deze reden? Neem het schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_other_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Maan op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 
            ],
            "description": "Deel 3/4",
        },
//SIZES 2 VERSUS 3 (1)
        {
            "name": "page12",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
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

            ],
            "description": "Deel 3/4",
        },
        {
            "name": "page13",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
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
                    "title": "Was je antwoord over de relatieve groottes van de Aarde en de Zon een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23",
                    "visibleIf": "{Akkoord_groottes_23} = true && {Gok_groottes_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                },

                {
                    "type": "boolean",
                    "name": "Gok_extravraag_23",
                    "visibleIf": "{Akkoord_groottes_23} = true",
                    "title": "Was je antwoord over de afstand tussen de Aarde en de Zon een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_extravraag_23",
                    "visibleIf": "{Akkoord_groottes_23} = true && {Gok_extravraag_23} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",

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
                            "text": "Pas je antwoord hierboven aan tot je tevreden bent met de tekening. Selecteer dan 'Akkoord' op deze vraag.",   //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_groottes_23bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",
                    "title": "Was je antwoord over de relatieve groottes van de Aarde en de Zon een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_groottes_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true && {Gok_groottes_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                },

                {
                    "type": "boolean",
                    "name": "Gok_extravraag_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true",
                    "title": "Was je antwoord over de afstand tussen de Aarde en de Zon een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_extravraag_23bis",
                    "visibleIf": "{Akkoord_groottes_23bis} = true && {Gok_extravraag_23bis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van deze antwoorden?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",

        },

        //VARIATION IN SUN-EARTH DISTANCE
        {
            "name": "variation_sun_inputpage",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                    "type": "text",
                    "name": "First_variation_sundistance",
                    "title": "Als dit de maximale afstand tussen de Aarde en de Zon is, met hoeveel procent kan die dan afnemen (doorheen een jaar) om de minimale afstand te bekomen? Als je denkt dat die afstand niet varieert, vul dan 0 in. Als je denkt dat de Aarde helemaal tot tegen de Zon kan komen, vul dan 100 in.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Voer een getal tussen 0 en 100 in."
                        }
                    ],
                    "isRequired": true
                },
            ]
        },

        {
            "name": "first_visualisation_sundistance",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_variatie_zonafstand",
                    "title": "Je vorige antwoord ziet er op schaal zo uit. De rechtse, gele bol stelt nog steeds de Zon voor. De linkse blauwe bol is de Aarde op haar maximale afstand van de Zon. De doorzichtige bol rechts daarvan stelt de Aarde voor op haar minimale afstand van de Zon. Ga je akkoord met deze tekening op schaal, of wil je je vorige antwoord nog veranderen?",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Gok_variatie_zonafstand",
                    "visibleIf": "{Akkoord_variatie_zonafstand} = true",
                    "title": "Was je vorige antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_variatie_zonafstand",
                    "visibleIf": "{Akkoord_variatie_zonafstand} = true && {Gok_variatie_zonafstand} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je vorige antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",

        },
        //VARIATION SUN DISTANCE (2)
        {
            "name": "second_visualisation_sundistance",
            "visibleIf": "{Akkoord_variatie_zonafstand} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Second_variation_sundistance",
                    "title": "Als je niet akkoord gaat met de vorige voorstelling, wat is dan een beter antwoord? Met hoeveel procent kan de maximale afstand tussen de Aarde en de Zon afnamen (doorheen een jaar) om de minimale afstand te bekomen? Als je denkt dat die afstand niet varieert, vul dan 0 in. Als je denkt dat de Aarde helemaal tot tegen de Zon kan komen, vul dan 100 in.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Voer een getal tussen 0 en 100 in."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Akkoord_variatie_zonafstandbis",
                    "visibleIf": "{Second_variation_sundistance} notempty",
                    "title": "Wanneer je een nieuw antwoord ingeeft (en op enter drukt), zie je de voorstelling hierboven veranderen. De rechtse, gele bol stelt nog steeds de Zon voor. De linkse, blauwe bol is de Aarde op haar maximale afstand van de Zon. De doorzichtige bol rechts daarvan stelt de Aarde voor op haar minimale afstand van de Zon. Ga je nu wel akkoord met deze voorstelling? Zo niet, pas dan je antwoord hierboven aan totdat je tevreden bent over de tekening.",
                    "description": "Met 'Akkoord' bedoelen we hier dat deze tekening in jouw ogen een realistische voorstelling op schaal is.",
                    "labelTrue": "Akkoord",
                    "labelFalse": "Veranderen",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Pas je antwoord hierboven aan tot je tevreden bent met de tekening. Selecteer dan 'Akkoord' op deze vraag.",  //Uiteindelijk moet de leerling wel akkoord gaan met visualisatie.
                            "expression": "{Akkoord_variatie_zonafstandbis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Gok_variatie_zonafstandbis",
                    "visibleIf": "{Akkoord_variatie_zonafstandbis} = true",
                    "title": "Was je vorige antwoord een compleet willekeurige gok of een beredeneerde inschatting?",
                    "labelTrue": "Gok",
                    "labelFalse": "Inschatting",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Zekerheid_variatie_zonafstandbis",
                    "visibleIf": "{Akkoord_variatie_zonafstandbis} = true && {Gok_variatie_zonafstandbis} = false",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je vorige antwoord?",
                    "description": "(Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ],
            "description": "Deel 3/4",
        },
        
        {
            "name": "Concept_cartoon_apparentSun2",
            "visibleIf": "{juiste_rangschikking_groottes} = true",
            "elements": [
                {
                "type": "expression",
                "name": "uitleg_conceptcartoon_Sun2",
                "title": "Hierboven blijven we het schaalmodel van het Aarde-Zon systeem tonen, op basis van de relatieve afstanden en groottes die je net aangaf. We hernemen nu even de eerdere verklaringen van de leerlingen over de schijnbare grootte van de Zon. Bekijk deze verklaringen opnieuw, met je schaalmodel van de Aarde en de Zon in gedachten (zoom in indien nodig)."
                },
                {
                    "type": "html",
                    "name": "second_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentsunsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation2",
                    "title": "Wie denk je dat gelijk heeft in bovenstaande tekening? Je mag meerdere antwoorden aanduiden.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "hemisphere",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het echt niet"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 3/4",
        },
        {
            "name": "Evaluation_apparentsun2",
            "elements": [
                {
                    "type": "html",
                    "name": "second_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'equator'",
                    "html": "<img src='assets/apparentsun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'equator'",
                    "title": "Je gaf net aan dat Alex (A) gelijk heeft, en dat de Zon er dus 's middags groter uitziet dan bij zonsopgang (omdat je 's middags fysiek dichter bij de Zon bent dan tijdens zonsopgang). Hierboven tonen we de bijhorende schets van Alex nog eens. Merk op dat Alex geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon er 's middags uitziet vergeleken met tijdens zonsopgang (omwille van dit effect)? Neem het schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_equator_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou dan 's middags te zien zijn en de linkse Zon tijdens zonsopgang.",
                    "hideNumber": true,
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_hemisphere",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'hemisphere'",
                    "html": "<img src='assets/apparentsun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'hemisphere'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Zon er dus groter uitziet vanop het ene halfrond dan vanop het andere (omdat de Aardas gekanteld is en het ene halfrond dus dichter bij de Zon staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet vanop het ene halfrond vergeleken met het andere halfrond (omwille van dit effect)? Neem het schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_hemisphere_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou vanop het dichtere halfrond te zien zijn en de linkse Zon vanop het verdere halfrond."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_elliptic_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'elliptic'",
                    "html": "<img src='assets/apparentsun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Zon er dus groter uitziet naarmate de Aarde dichter bij staat in haar elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer de Aarde dichterbij staat vergeleken met wanneer ze verder weg staat (omwille van dit effect)? Neem het schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou te zien zijn wanneer ze dicht bij de Aarde staat en de linkse Zon wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "second_image_refraction_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'refraction'",
                    "html": "<img src='assets/apparentsun_refraction.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Zon er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effect)? Neem het schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou laag boven de horizon te zien zijn en de linkse Zon hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "Second_otherexplanation_apparentsun",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Zon varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Second_image_other_evaluation_apparentsun",
                    "visibleIf": "{Second_otherexplanation_apparentsun} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Zon varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Zon kan worden omwille van deze reden? Neem het schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Zon op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 
            ],
            "description": "Deel 3/4",
        },

        {
            "name": "Concept_cartoon_apparentMoon3",
            "elements": [
                {
                "type": "expression",
                "name": "uitleg_conceptcartoon3",
                "title": "Hierboven geven we nu het Aarde-Maan systeem weer met de JUISTE SCHAALVERHOUDINGEN (rechts is de Aarde, links de Maan op haar maximale en minimale afstanden doorheen een maand). We hernemen nu nog een laatste keer de verklaringen van de leerlingen over de schijnbare grootte van de Maan. Bekijk deze verklaringen opnieuw, terwijl je dit correcte schaalmodel van Aarde en Maan mee in gedachten houdt (zoom in indien nodig)."
                },
                {
                    "type": "html",
                    "name": "third_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentmoonsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_moonsize_variation3",
                    "title": "Wie denk je dat gelijk heeft in bovenstaande tekening? Je mag meerdere antwoorden aanduiden.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "horizon",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het echt niet"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 4/4",
            "title": "Cartoon Maan met correcte schaalmodel",

        },
        {
            "name": "Evaluation_apparentmoon3",
            "elements": [
                {
                    "type": "html",
                    "name": "third_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'equator'",
                    "html": "<img src='assets/maan_evenaar.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'equator'",
                    "title": "Je gaf net aan dat Alex (A) gelijk heeft, en dat de Maan er dus groter uitziet naarmate je dichter bij de evenaar staat (omdat je dan fysiek dichter bij de Maan bent). Hierboven tonen we de bijhorende schets van Alex nog eens. Merk op dat Alex geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet vanop de evenaar vergeleken met vanop de noordpool (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_equator_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Iemand op de evenaar zou de rechtse Maan zien wanneer iemand op de noordpool de linkse Maan ziet."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_horizon",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'horizon'",
                    "html": "<img src='assets/maan_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'horizon'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Maan er dus groter uitziet als ze hoog aan de hemel staat dan wanneer ze laag boven de horizon staat (omdat de afstand tot de Maan kleiner is wanneer ze hoog aan de hemel staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet hoog aan de hemel vergeleken met laag boven de horizon (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_horizon_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou hoog aan de hemel te zien zijn en de linkse Maan laag boven de horizon."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_horizon_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_elliptic",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'elliptic'",
                    "html": "<img src='assets/maan_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze dichter bij de Aarde staat in haar elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer ze dichterbij staat vergeleken met wanneer ze verder weg staat (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_elliptic_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou te zien zijn wanneer ze dicht bij de Aarde staat en de linkse Maan wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_refraction",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'refraction'",
                    "html": "<img src='assets/maan_atmosfeer.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Maan er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Maan eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_refraction_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Maan zou laag boven de horizon te zien zijn en de linkse Maan hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "Third_otherexplanation_apparentmoon",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Maan varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Third_image_other_evaluation",
                    "visibleIf": "{Third_otherexplanation_apparentmoon} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Maan varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Maan kan worden omwille van deze reden? Neem het correcte schaalmodel van het Aarde-Maan systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_other_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Maan op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '0'",
                    "html": "<img id = 'moons_factor1' src='assets/moons_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '1'",
                    "html": "<img id = 'moons_factor12' src='assets/moons_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '2'",
                    "html": "<img id = 'moons_factor15' src='assets/moons_factor1,5.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '3'",
                    "html": "<img id = 'moons_factor2' src='assets/moons_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '4'",
                    "html": "<img id = 'moons_factor4' src='assets/moons_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '5'",
                    "html": "<img id = 'moons_factor6' src='assets/moons_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '6'",
                    "html": "<img id = 'moons_factor8' src='assets/moons_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation} = '7'",
                    "html": "<img id = 'moons_factor10' src='assets/moons_factor10.png' style='max-width:100%;' />"
                }, 
            ],
            "description": "Deel 4/4",
            //"title": "Verklarin(en) Maan met correcte schaalmodel",

        },

        {
            "name": "Concept_cartoon_apparentSun3",
            "elements": [
                {
                "type": "expression",
                "name": "uitleg_conceptcartoon_Sun3",
                "title": "Hierboven geven we nu het Aarde-Zon systeem weer met de JUISTE SCHAALVERHOUDINGEN (rechts is de Zon, links de Aarde op zijn maximale en minimale afstanden doorheen het jaar). Zoals het tekstvak hierboven aangeeft, zou de Aarde eigenlijk nog kleiner getekend moeten worden. We hernemen nu nog een laatste keer de verklaringen van de leerlingen over de schijnbare grootte van de Zon. Bekijk deze verklaringen opnieuw, terwijl je dit correcte schaalmodel van Aarde en Zon mee in gedachten houdt (zoom in indien nodig)."
                },
                {
                    "type": "html",
                    "name": "third_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/conceptcartoon_apparentsunsize_AI6people.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation3",
                    "title": "Wie denk je dat gelijk heeft in bovenstaande tekening? Je mag meerdere antwoorden aanduiden.",
                    "choices": [
                      {
                        "value": "equator",
                        "text": "Alex (A)"
                      },
                      {
                        "value": "hemisphere",
                        "text": "Bob (B)"
                      },
                      {
                        "value": "elliptic",
                        "text": "Celine (C)"
                      },
                      {
                        "value": "refraction",
                        "text": "Dirk (D)"
                      },
                      {
                        "value": "no_variation",
                        "text": "Els (E)"
                      },
                      {
                        "value": "other_variation",
                        "text": "Finn (F)"
                      },
                      {
                        "value": "weet_niet",
                        "text": "Ik weet het echt niet"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 4/4",
            "title": "Cartoon Zon met correcte schaalmodel",

        },
        {
            "name": "Evaluation_apparentsun3",
            "elements": [
                {
                    "type": "html",
                    "name": "third_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'equator'",
                    "html": "<img src='assets/apparentsun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'equator'",
                    "title": "Je gaf net aan dat Alex (A) gelijk heeft, en dat de Zon er dus 's middags groter uitziet dan bij zonsopgang (omdat je 's middags fysiek dichter bij de Zon bent dan tijdens zonsopgang). Hierboven tonen we de bijhorende schets van Alex nog eens. Merk op dat Alex geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon er 's middags uitziet vergeleken met tijdens zonsopgang (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_equator_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou dan 's middags te zien zijn en de linkse Zon tijdens zonsopgang.",
                    "hideNumber": true,
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_hemisphere",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'hemisphere'",
                    "html": "<img src='assets/apparentsun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'hemisphere'",
                    "title": "Je gaf net aan dat Bob (B) gelijk heeft, en dat de Zon er dus groter uitziet vanop het ene halfrond dan vanop het andere (omdat de Aardas gekanteld is en het ene halfrond dus dichter bij de Zon staat). Hierboven tonen we de bijhorende schets van Bob nog eens. Merk op dat Bob geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet vanop het ene halfrond vergeleken met het andere halfrond (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_hemisphere_evaluation} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou vanop het dichtere halfrond te zien zijn en de linkse Zon vanop het verdere halfrond."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_elliptic_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'elliptic'",
                    "html": "<img src='assets/apparentsun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'elliptic'",
                    "title": "Je gaf net aan dat Celine (C) gelijk heeft, en dat de Zon er dus groter uitziet naarmate de Aarde dichter bij staat in haar elliptische baan. Hierboven tonen we de bijhorende schets van Celine nog eens. Merk op dat Celine geen rekening houdt met de schaal, ze wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer de Aarde dichterbij staat vergeleken met wanneer ze verder weg staat (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou te zien zijn wanneer ze dicht bij de Aarde staat en de linkse Zon wanneer ze verder weg staat."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "html",
                    "name": "third_image_refraction_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'refraction'",
                    "html": "<img src='assets/apparentsun_refraction.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'refraction'",
                    "title": "Je gaf net aan dat Dirk (D) gelijk heeft, en dat de Zon er dus groter uitziet naarmate ze lager aan de horizon staat (vanwege de breking van het licht door de atmosfeer). Hierboven tonen we de bijhorende schets van Dirk nog eens. Merk op dat Dirk geen rekening houdt met de schaal, hij wil met deze schets enkel het effect duidelijk maken. Hoeveel keer groter denk je dat de Zon eruitziet wanneer ze laag boven de horizon staat vergeleken met hoog aan de hemel (omwille van dit effect)? Neem het correcte schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. De rechtse Zon zou laag boven de horizon te zien zijn en de linkse Zon hoog aan de hemel."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 

                {
                    "type": "comment",
                    "name": "Third_otherexplanation_apparentsun",
                    "title": "Je gaf net aan dat Finn (F) gelijk had, en dat er dus een andere reden is waarom de schijnbare grootte van de Zon varieert. Leg hieronder uit welke reden dat is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Third_image_other_evaluation_sun",
                    "visibleIf": "{Third_otherexplanation_apparentsun} notempty",
                    "title": "Je legde net nog een andere reden uit waarom de schijnbare grootte van de Zon varieert. Hoeveel keer groter denk je dat de schijnbare grootte van de Zon kan worden omwille van deze reden? Neem het correcte schaalmodel van het Aarde-Zon systeem (hierboven) mee in rekening.",
                    "rateMin": 0,
                    "rateMax": 7,
                    "rateStep": 1,
                    "isRequired": true, 
                    "rateValues": [
                        { "value": 0, "text": "Geen waarneembaar verschil (met het blote oog)" },
                        { "value": 1, "text": "1,2 keer grotere diameter" },
                        { "value": 2, "text": "1,5 keer grotere diameter" },
                        { "value": 3, "text": "2 keer grotere diameter" },
                        { "value": 4, "text": "4 keer grotere diameter" },
                        { "value": 5, "text": "6 keer grotere diameter" },
                        { "value": 6, "text": "8 keer grotere diameter" },
                        { "value": 7, "text": "10 keer grotere diameter" }
]
                },
                {
                    "type": "expression",
                    "visibleIf": "{Third_image_other_evaluation_sun} notempty",
                    "title": "In de figuur hiernaast zie je hoe dat verschil er volgens jouw antwoord uit zou zien. Rechts staat de Zon op haar maximale grootte en links op haar minimale grootte."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor12.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor15.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '3'",
                    "html": "<img id = 'suns_factor2' src='assets/suns_factor2.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '4'",
                    "html": "<img id = 'suns_factor4' src='assets/suns_factor4.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '5'",
                    "html": "<img id = 'suns_factor6' src='assets/suns_factor6.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '6'",
                    "html": "<img id = 'suns_factor8' src='assets/suns_factor8.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '7'",
                    "html": "<img id = 'suns_factor10' src='assets/suns_factor10.png' style='max-width:100%;' />"
                }, 
            ],
            "description": "Deel 4/4",
            //"title": "Verklaring(en) Zon met correcte schaalmodel",
        },

/*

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
        */
    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Volgende",
    "completeText": "Voltooien"
}