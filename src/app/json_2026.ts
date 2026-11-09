export const json = {
    "logoPosition": "right",
    "widthMode": "static",
    "width": "900px",
    "pages": [
        {
            "name": "consentpage",    //INFORMED CONSENT PAGE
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
                    "title" : "Enter your email adress below. This email adress will only be used to communicate the results of this research.",               //OPTIONAL: LEAVE EMAIL ADRESS FOR UPDATES ABOUT THE STUDY
                    "visibleIf": "{contactinfo} contains Yes",
                },

                {
                    "type" : "checkbox",
                    "name" : "Consent",
                    "title" : "I have read and understood the information above, and I have received answers to all my questions regarding this study. I agree to participate.",   //MANDATORY TO GIVE CONSENT BEFORE STARTING THE SURVEY
                    "choices" : ["I agree"],
                    "isRequired": true,
                }

            ]
        },

        {
            "name": "page1",                    //INTRODUCTORY PAGE WITH DEMOGRAPHIC QUESTIONS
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
            "name":"Initial_input_page_moon",  //INITIAL MULTIPLE-CHOICE QUESTION ON APPARENT MOON SIZE. 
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
            "name": "Initial_explanation_page_moon",       //IF STUDENTS INDICATED THAT THE APPARENT MOON SIZE VARIES, THEY CAN EXPLAIN AND DRAW THEIR REASONING HERE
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
            }

            ],
            "description": "Part 1/4"

        },
       {
            "name":"Initial_input_page_sun",     //INITIAL MULTIPLE-CHOICE QUESTION ON APPARENT SUN SIZE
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
        "name": "Initial_explanation_page_sun",                         //IF STUDENTS INDICATED THAT THE APPARENT SUN SIZE VARIES, THEY CAN EXPLAIN AND DRAW THEIR REASONING HERE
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
                "html": "<div id='canvas-container'></div>",
            }
            ],
            "description": "Part 1/4",
        },

        {
            "name": "Concept_cartoon_apparentMoon1",              //FIRST ITERATION OF THE MOON CONCEPT CARTOON
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon1",
                "title": "In another class, a teacher also asked the students whether they thought the Moon appeared to be the same size always and everywhere. She also asked them to illustrate their answers with a sketch, noting that they did not need to worry about the accuracy of the scale in their drawings. Alex (A), Bob (B), Celine (C), Dirk (D), Els (E), and Finn (F) each provided a different answer. Read the students' responses below and examine their sketches (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "first_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_moon_english.png' class='fullwidth-image' /></div>"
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
            "name": "Evaluation_apparentmoon1",                   //QUANTIFY THE SELECTED OPTIONS FROM THE FIRST MOON CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
            "elements": [
                {
                    "type": "html",
                    "name": "first_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'equator'",
                    "html": "<img src='assets/moon_equator.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Moon thus appears larger as you are closer to the equator (because you are then physically closer to the Moon). Above, we show Alex's sketch once again. Note that Alex does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when viewed from the equator compared to when viewed from the North Pole (due to this effect)?",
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
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. Someone on the equator would see the Moon on the right when someone on the North pole would see the Moon on the left.",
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
                    "html": "<img src='assets/moon_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'horizon'",
                    "title": "You just indicated that Bob (B) is right, and that the Moon thus looks larger when it's highly elevated in the sky than when it's low above the horizon (because the distance to the Moon is shorter when it's highly elevated in the sky). Above, we show Bob's sketch again. Note that Bob does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon looks when it's high in the sky compared to low above the horizon (due to this effect)?",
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
                    "visibleIf": "{First_image_horizon_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon on the right would be visible high in the sky, and the Moon on the left would be visible low above the horizion."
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
                    "html": "<img src='assets/moon_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Moon thus appears larger when it is closer to the Earth in its elliptical orbit. Above, we show Celine's sketch again. Note that Celine does not take scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Moon appears when it is closer, compared to when it is further away (due to this effect)?",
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
                    "visibleIf": "{First_image_elliptic_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible when it's close to Earth and the Moon to the left when it's further away."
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
                    "html": "<img src='assets/moon_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Moon thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when it is low above the horizon compared to when it is high in the sky (due to this effect)?",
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
                    "visibleIf": "{First_image_refraction_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible low above the horizon and the Moon to the left high in the sky."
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Moon varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation1} contains 'other_variation'",
                    "isRequired": true, 
                },

                {
                     "type": "rating",
                    "name": "First_image_other_evaluation",
                    "visibleIf": "{First_otherexplanation_apparentmoon} notempty",
                    "title": "You just explained another reason why the apparent size of the Moon varies. How many times larger do you think the apparent size of the Moon can be due to this effect?",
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
                    "visibleIf": "{First_image_other_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. To the right is the Moon at its maximal apparent size and to the left at its minimal apparent size."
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
        "description": "Part 2/4"

        },
        {
            "name": "Concept_cartoon_apparentSun1",                                            //FIRST ITERATION OF THE SUN CONCEPT CARTOON
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon_Sun1",
                "title": "The teacher also asked the students whether they thought the Sun appeared to be the same size always and everywhere. She also asked them to illustrate their answers with a sketch, noting that they did not need to worry about the accuracy of the scale in their drawings. Alex (A), Bob (B), Celine (C), Dirk (D), Els (E), and Finn (F) each provided a different answer. Read the students' responses below and examine their sketches (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "first_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_sun_english.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation1",
                    "title": "Who do you think is right in the drawing above? You may select multiple answers.",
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
                        "value": "dont_know",
                        "text": "I really don't know"
                    }
                    ],
                    "isRequired": true
                  },
            ],
        "description": "Part 2/4",
        },
        {
            "name": "Evaluation_apparentsun1",                                                    //QUANTIFY THE SELECTED OPTIONS FROM THE FIRST SUN CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
            "elements": [
                {
                    "type": "html",
                    "name": "first_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'equator'",
                    "html": "<img src='assets/sun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Sun thus looks bigger at noon than at sunrise (because you are physically closer to the Sun at noon than at sunrise). Above we show Alex's accompanying sketch again. Note that Alex does not take the scale into account; with this sketch, he just wants to illustrate the effect. How much bigger do you think the Sun looks at noon compared to at sunrise (because of this effect)?",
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
                    "visibleIf": "{First_image_equator_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible at noon and the Sun to the left at sunrise.",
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
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'hemisphere'",
                    "title": "You just indicated that Bob (B) is right, and that the Sun thus appears larger from one hemisphere than from the other (because the Earth's axis is tilted and therefore one hemisphere is closer to the Sun). Above, we show Bob's sketch once again. Note that Bob does not take the scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears from one hemisphere compared to the other (due to this effect)?",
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
                    "visibleIf": "{First_image_hemisphere_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible from the closer hemisphere, and the Sun to the left from the more distant hemisphere."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Sun thus appears larger when the Earth is closer to it in its elliptical orbit. Above, we show Celine's sketch once again. Note that Celine does not take the scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Sun appears when the Earth is closer, compared to when it is further away (due to this effect)?",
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
                    "visibleIf": "{First_image_elliptic_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible when it's closer to Earth, and the Sun to the left when it's further away."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "First_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Sun thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears when it is low above the horizon compared to when it is high in the sky (due to this effect)?",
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
                    "visibleIf": "{First_image_refraction_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible low above the horizon and the Sun to the left high in the sky."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Sun varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation1} contains 'other_variation'",
                    "isRequired": true, 
                },

                {
                     "type": "rating",
                    "name": "First_image_other_evaluation_sun",
                    "visibleIf": "{First_otherexplanation_apparentsun} notempty",
                    "title": "You just explained another reason why the apparent size of the Sun varies. How many times larger do you think the apparent size of the Sun can be due to this effect?",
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
                    "visibleIf": "{First_image_other_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer.  To the right is the Sun at its maximal apparent size and to the left at its minimal apparent size."
                },
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{First_image_other_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
        "description": "Part 2/4"

        },

        //RANKING QUESTION
        {
            "name": "page2",
            "elements": [
                
                {
                    "type": "ranking",
                    "name": "ranking_sizes",
                    "title": "Rank the following objects in space from SMALLEST (1) TO LARGEST (3) by dragging them up or down.",
                    "choices": [
                        "Earth",
                        "Moon",
                        "Sun",
                    ],
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",
        },

        
        {
            "name": "page200",                                                    //RANKING QUESTION OF MOON, EARTH AND SUN. SELECTIVE QUESTION FOR ALL OTHER SCALE-RELATED QUESTIONS.
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
             {
              "type": "expression",
              "name": "Info_page_scales",
              "title": "In the next part of the test, we will explore your ideas regarding distances and sizes in space in greater depth. You will frequently have the opportunity to revise an answer and to indicate whether a given answer was a random guess. If your answer was not a guess but rather a (rough) estimate, you will also have the chance to specify how certain you are of that answer.",
            "description": "By a ''guess'',  we always mean that your answer was completely random, so that you simply stated something without any reasoning behind it. As soon as you employ some form of reasoning, it is no longer a guess. For example, the following counts as reasoning: ''I recall learning in class that object X was much larger than object Y but I forgot exactly how much larger, so I just entered a large number''."
            },
            ]
        },

        //SIZES AND DISTANCE MOON AND EARTH (1)
        {
            "name": "page15",
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "text",
                    "name": "Sizes_Earth_Moon",
                    "title": "You previously indicated that the Moon is smaller than the Earth. How many times smaller is the diameter of the Moon than the diameter of the Earth according to you?",
                    "description": "Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter a number larger than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Distance_Earth_Moon",
                    "title": "How many times does the Earth maximally fit in the distance between the Earth and the Moon?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Please enter a number larger than 0."
                        }
                    ],
                    "isRequired": true
                },
            ],
            "description": "Part 3/4",
        },
        {
            "name": "page16",                                               //VISUALIZATION OF EARTH-MOON SCALE MODEL. IF STUDENTS AGREE, ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Agree_sizes_Earth_Moon",
                    "title": "If we draw your previous answer to scale, it looks like this. The blue sphere on the right represents the Earth, and the smaller gray sphere on the left represents the Moon. Both the sizes of the spheres and the distance between them are drawn to scale. Do you agree with this visualization, or would you prefer to change your answer?",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Guess_sizes_Earth_Moon",
                    "visibleIf": "{Agree_sizes_Earth_Moon} = true",
                    "title": "Was your answer about the relative sizes of the Earth and the Moon a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_sizes_Earth_Moon",
                    "visibleIf": "{Agree_sizes_Earth_Moon} = true && {Guess_sizes_Earth_Moon} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                },
                
                {
                    "type": "boolean",
                    "name": "Guess_distance_Earth_Moon",
                    "visibleIf": "{Agree_sizes_Earth_Moon} = true",
                    "title": "Was your answer about the distance between the Earth and the Moon a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_distance_Earth_Moon",
                    "visibleIf": "{Agree_sizes_Earth_Moon} = true && {Guess_distance_Earth_Moon} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }

            ],
            "description": "Part 3/4",

        },
        //SIZES AND DISTANCE MOON AND EARTH (2)
        {
            "name": "page17",
            "visibleIf": "{Agree_sizes_Earth_Moon} = false",                           //IF STUDENTS DID NOT AGREE WITH PREVIOUS VISUALIZATION, THEY CAN ENTER NEW ANSWERS HERE
            "elements": [
                {
                    "type": "text",
                    "name": "Sizes_Earth_Moon_bis",
                    "title": "If you do not agree with the previous scaled drawing, what do you think would be a better answer? How many times smaller is the diameter of the Moon than the diameter of the Earth?",
                    "description": "Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter a number larger than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Distance_Earth_Moon_bis",
                    "title": "Here, you can enter a new answer to the question: how many times does the Earth maximally fit in the distance between the Earth and the Moon?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Please enter a number larger than 0."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Agree_sizes_Earth_Moon_bis",                         //NEW VISUALIZATION, STUDENTS CAN CONTINUE ADJUSTING ANSWERS TO SEE THE IMAGE CHANGE IN REAL-TIME.
                    "visibleIf": "{Sizes_Earth_moon_bis} notempty",
                    "title": "Now that you've given a new answer, this is what it looks like to scale. The blue sphere on the right still represents the Earth, and the smaller gray sphere on the left represents the Moon. Both the sizes of the spheres and the distance between them are drawn to scale. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Adjust your answer above until you are satisfied with the drawing. Then select 'Agree' to this question.",      //EVENTUALLY, STUDENTS ARE OBLIGED TO AGREE WITH THE VISUALIZATION BEFORE MOVING ON.
                            "expression": "{Agree_sizes_Earth_Moon_bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Guess_sizes_Earth_Moon_bis",
                    "visibleIf": "{Agree_sizes_Earth_Moon_bis} = true",                    //ASSESSMENTS OF GUESS/ESTIMATE AND CERTAINTY LEVEL AFTER STUDENTS (EVENTUALLY) AGREED WITH VISUALIZATION
                    "title": "Was your answer about the relative sizes of the Earth and the Moon a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_sizes_Earth_Moon_bis",
                    "visibleIf": "{Agree_sizes_Earth_Moon_bis} = true && {Guess_sizes_Earth_Moon_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                },

                {
                    "type": "boolean",
                    "name": "Guess_distance_Earth_Moon_bis",
                    "visibleIf": "{Agree_sizes_Earth_Moon_bis} = true",
                    "title": "Was your answer about the distance between the Earth and the Moon a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_distance_Earth_Moon_bis",
                    "visibleIf": "{Agree_sizes_Earth_Moon_bis} = true && {Guess_distance_Earth_Moon_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",
        },


        //VARIATION IN MOON-EARTH DISTANCE (1)
        {
            "name": "variation_moon_inputpage",
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "text",                                              //ASSESSMENT OF STUDENTS ESTIMATES OF THE VARIATION IN DISTANCE BETWEEN EARTH AND MOON (EXPRESSED IN A PERCENTAGE)
                    "name": "Variation_moondistance",
                    "title": "If this is the maximum distance between the Earth and the Moon, by what percentage can it decrease (over the course of a month) to reach the minimum distance? If you believe the distance does not vary, enter 0. If you believe the Moon can approach the Earth entirely, enter 100.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Please enter a number between 0 and 100."
                        }
                    ],
                    "isRequired": true
                },
            ]
        },

        {
            "name": "first_visualisation_moondistance",
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {                                                           //NEW VISUALIZATION, ADDING A SECOND MOON TO SHOW VARIATION IN DISTANCE OVER THE COURSE OF A MONTH
                    "type": "boolean",
                    "name": "Agree_variation_moondistance",
                    "title": "Your previous answer looks like this when drawn to scale. The blue sphere on the right still represents the Earth. The dark grey sphere on the left represents the Moon at its maximum distance from the Earth. The transparent sphere to the right of that represents the Moon at its minimum distance from the Earth. Do you agree with this drawing to scale, or would you rather like to reconsider your previous answer?",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",                                     //IF STUDENTS AGREE WITH THE VISUALIZATION, ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
                    "name": "Guess_variation_moondistance",
                    "visibleIf": "{Agree_variation_moondistance} = true",
                    "title": "Was your previous answer a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_variation_moondistance",
                    "visibleIf": "{Agree_variation_moondistance} = true && {Guess_variation_moondistance} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",

        },
        //VARIATION MOON-EARTH DISTANCE (2)
        {
            "name": "second_visualisation_moondistance",
            "visibleIf": "{Agree_variation_moondistance} = false",                   //IF STUDENTS DID NOT AGREE WITH PREVIOUS VISLUALIZATION, THEY CAN ENTER A NEW ANSWER HERE ON THE VARIATION IN EARTH-MOON DISTANCE
            "elements": [
                {
                    "type": "text",
                    "name": "Variation_moondistance_bis",
                    "title": "If you do not agree with the previous representation, what would be a better answer? By what percentage can the maximum distance between the Earth and the Moon decrease (over the course of a month) to reach the minimum distance? If you believe that this distance does not vary, enter 0. If you believe the Moon can approach the Earth entirely, enter 100.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Please enter a number between 0 and 100."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Agree_variation_moondistance_bis",                         //NEW VISUALIZATION SHOWING THE NEW ANSWER OF VARIATION IN EARTH-MOON DISTANCE
                    "visibleIf": "{Variation_moondistance_bis} notempty",
                    "title": "When you enter a new answer (and press Enter), you will see the representation above change. The blue sphere on the right still represents the Earth. The dark-grey sphere on the left represents the Moon at its maximum distance from the Earth. The transparent sphere to the right of that represents the Moon at its minimum distance from the Earth. Do you now agree with this representation? If not, adjust your answer above until you are satisfied with the drawing.",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Adjust your answer above until you are satisfied with the drawing. Then select 'Agree' to this question.",      //EVENTUALLY, STUDENTS MUST AGREE WITH THE VISUALIZATION BEFORE MOVING ON.
                            "expression": "{Agree_variation_moondistance_bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Guess_variation_moondistance_bis",                        //WHEN STUDENTS (EVENTUALLY) AGREED WITH THE VISUALIZATION: ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
                    "visibleIf": "{Agree_variation_moondistance_bis} = true",
                    "title": "Was your previous answer a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_variation_moondistance_bis",
                    "visibleIf": "{Agree_variation_moondistance_bis} = true && {Guess_variation_moondistance_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",
        },


        {
            "name": "Concept_cartoon_apparentMoon2",                            //SECOND ITERATION OF MOON CONCEPT CARTOON, SIMULTANEOUSLY SHOWING THE STUDENTS' PERSONAL SCALE MODEL OF THE EARTH-MOON SYSTEM
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon2",
                "title": "Above, we continue to display the scale model of the Earth-Moon system, based on the relative distances and sizes you just specified. Let's revisit the earlier explanations provided by the students regarding the apparent size of the Moon. Review these explanations once more, keeping your scale model of the Earth and the Moon in mind (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "second_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_moon_english.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_moonsize_variation2",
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
            "description": "Deel 3/4",
        },
        {
            "name": "Evaluation_apparentmoon2",
            "visibleIf": "{correct_ranking_sizes} = true",                               //QUANTIFY THE SELECTED OPTIONS FROM THE SECOND MOON CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
            "elements": [
                {
                    "type": "html",
                    "name": "second_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'equator'",
                    "html": "<img src='assets/moon_equator.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Moon thus appears larger as you are closer to the equator (because you are then physically closer to the Moon). Above, we show Alex's sketch once again. Note that Alex does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when viewed from the equator compared to when viewed from the North Pole (due to this effect)? Take into account the scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_equator_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. Someone on the equator would see the Moon on the right when someone on the North pole would see the Moon on the left.",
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
                    "html": "<img src='assets/moon_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'horizon'",
                    "title": "You just indicated that Bob (B) is right, and that the Moon thus looks larger when it's highly elevated in the sky than when it's low above the horizon (because the distance to the Moon is shorter when it's highly elevated in the sky). Above, we show Bob's sketch again. Note that Bob does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon looks when it's high in the sky compared to low above the horizon (due to this effect)? Take into account the scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_horizon_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon on the right would be visible high in the sky, and the Moon on the left would be visible low above the horizion."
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
                    "html": "<img src='assets/moon_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Moon thus appears larger when it is closer to the Earth in its elliptical orbit. Above, we show Celine's sketch again. Note that Celine does not take scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Moon appears when it is closer, compared to when it is further away (due to this effect)? Take into account the scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_elliptic_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible when it's close to Earth and the Moon to the left when it's further away."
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
                    "html": "<img src='assets/moon_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Moon thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when it is low above the horizon compared to when it is high in the sky (due to this effect)? Take into account the scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_refraction_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible low above the horizon and the Moon to the left high in the sky."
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Moon varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation2} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Second_image_other_evaluation",
                    "visibleIf": "{Second_otherexplanation_apparentmoon} notempty",
                    "title": "You just explained another reason why the apparent size of the Moon varies. How many times larger do you think the apparent size of the Moon can be due to this effect? Take into account the scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_other_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. To the right is the Moon at its maximal apparent size and to the left at its minimal apparent size."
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
            "description": "Part 3/4",
        },


//SIZES AND DISTANCE SUN AND EARTH (1)
        {
            "name": "page12",
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [

                {
                    "type": "text",                                             //ESTIMATES OF THE RELATIVE SIZES AND DISTANCE BETWEEN THE EARTH AND THE SUN
                    "name": "Sizes_Earth_Sun",
                    "title": "You previously indicated that the Earth is smaller than the Sun. How many times smaller is the diameter of the Earth than the diameter of the Sun according to you?",
                    "description": "Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter a number larger than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Distance_Earth_Sun",
                    "title": "How many times does the Sun maximally fit in the distance between the Sun and the Earth?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Please enter a number larger than 0."
                        }
                    ],
                    "isRequired": true
                },

            ],
            "description": "Part 3/4",
        },
        {
            "name": "page13",                                            //VISUALIZATION OF THE EARTH AND THE SUN ACCORDING TO THE SCALE ESTIMATES OF THE STUDENTS
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Agree_sizes_Earth_Sun",
                    "title": "If we draw your previous answer to scale, it looks like this. The yellow sphere on the right represents the Sun, and the smaller blue sphere on the left represents the Earth. Both the sizes of the spheres and the distance between them are drawn to scale. Do you agree with this visualization, or would you prefer to change your answer?",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",                                    //IF STUDENTS AGREE WITH THE VISUALIZATION: ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
                    "name": "Guess_sizes_Earth_Sun",
                    "visibleIf": "{Agree_sizes_Earth_Sun} = true",
                    "title": "Was your answer about the relative sizes of the Earth and the Sun a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_sizes_Earth_Sun",
                    "visibleIf": "{Agree_sizes_Earth_Sun} = true && {Guess_sizes_Earth_Sun} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                },

                {
                    "type": "boolean",
                    "name": "Guess_distance_Earth_Sun",
                    "visibleIf": "{Agree_sizes_Earth_Sun} = true",
                    "title": "Was your answer about the distance between the Earth and the Sun a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_distance_Earth_Sun",
                    "visibleIf": "{Agree_sizes_Earth_Sun} = true && {Guess_distance_Earth_Sun} = false",   
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",

        },

        //SIZES AND DISTANCE SUN AND EARTH (2)
        {
            "name": "page14",
            "visibleIf": "{Agree_sizes_Earth_Sun} = false",  
            "elements": [

                {
                    "type": "text",                                            //IF STUDENTS DID NOT AGREE WITH THE PREVIOUS VISUALIZATION, THEY CAN ENTER NEW ANSWERS TO THE RELATIVE SIZES AND DISTANCE BETWEEN THE EARTH AND THE SUN
                    "name": "Sizes_Earth_Sun_bis",
                    "title": "If you do not agree with the previous scaled drawing, what do you think would be a better answer? How many times smaller is the diameter of the Earth than the diameter of the Sun?",
                    "description": "Illustrative example: the diameter of a tennis ball (± 6cm) is about 4 times smaller than the diameter of a basketball (± 24cm).",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 1,
                            "text": "Please enter a number larger than 1."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Distance_Earth_Sun_bis",
                    "title": "Here, you can enter a new answer to the question: how many times does the Earth maximally fit in the distance between the Earth and the Moon?",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "text": "Please enter a number larger than 0."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",                                                     //NEW VISUALIZATION OF THE EARTH-SUN SYSTEM, SHOWING THE NEW ANSWERS OF THE STUDENTS. STUDENTS CAN CONTINUE CHANGING THEIR ANSWERS AND SEE THE SCALE MODEL ADOPT IN REAL-TIME.
                    "name": "Agree_sizes_Earth_Sun_bis",
                    "visibleIf": "{Sizes_Earth_Sun_bis} notempty && {Distance_Earth_Sun_bis} notempty",
                    "title": "Now that you've given a new answer, this is what it looks like to scale. The yellow sphere on the right still represents the Sun, and the smaller blue sphere on the left represents the Earth. Both the sizes of the spheres and the distance between them are drawn to scale. Do you now agree with this visualization? If not, adjust your answer above until you're satisfied with the drawing.",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Adjust your answer above until you are satisfied with the drawing. Then select 'Agree' to this question.",     //EVENTUALLY, STUDENTS MUST AGREE WITH THE SCALE MODEL
                            "expression": "{Agree_sizes_Earth_Sun_bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Guess_sizes_Earth_Sun_bis",                             //WHEN STUDENTS (EVENTUALLY) AGREED WITH THE SCALE MODEL: ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL.
                    "visibleIf": "{Agree_sizes_Earth_Sun_bis} = true",
                    "title": "Was your answer about the relative sizes of the Earth and the Sun a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_sizes_Earth_Sun_bis",
                    "visibleIf": "{Agree_sizes_Earth_Sun_bis} = true && {Guess_sizes_Earth_Sun_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                },

                {
                    "type": "boolean",
                    "name": "Guess_distance_Earth_Sun_bis",
                    "visibleIf": "{Agree_sizes_Earth_Sun_bis} = true",
                    "title": "Was your answer about the distance between the Earth and the Sun a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_distance_Earth_Sun_bis",
                    "visibleIf": "{Agree_sizes_Earth_Sun_bis} = true && {Guess_distance_Earth_Sun_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",

        },

        //VARIATION IN SUN-EARTH DISTANCE (1)
        {
            "name": "variation_sun_inputpage",
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "text",                                                      //ASSESSING STUDENTS' ESTIMATES ON THE VARIATION IN DISTANCE BETWEEN THE EARTH AND THE SUN (EXPRESSED IN PERCENTAGE OVER THE COURSE OF A YEAR)
                    "name": "Variation_sundistance",
                    "title": "If this is the maximum distance between the Earth and the Sun, by what percentage can it decrease (over the course of a year) to reach the minimum distance? If you believe the distance does not vary, enter 0. If you believe the Earth can approach the Sun entirely, enter 100.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Please enter a number between 0 and 100."
                        }
                    ],
                    "isRequired": true
                },
            ]
        },

        {
            "name": "first_visualisation_sundistance",                             //SHOWING A NEW VISUALIZATION, ADDING A SECOND EARTH TO THE SCALE MODEL TO INDICATE THE AMOUNT OF VARIATION IN EARTH-SUN DISTANCE
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Agree_variation_sundistance",
                    "title": "Your previous answer looks like this when drawn to scale. The yellow sphere on the right still represents the Sun. The blue sphere on the left represents the Earth at its maximum distance from the Sun. The transparent sphere to the right of that represents the Earth at its minimum distance from the Sun. Do you agree with this drawing to scale, or would you rather like to reconsider your previous answer?",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Guess_variation_sundistance",                      //IF STUDENTS AGREE WITH THE VISUALIZATION: ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
                    "visibleIf": "{Agree_variation_sundistance} = true",
                    "title": "Was your previous answer a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_variation_sundistance",
                    "visibleIf": "{Agree_variation_sundistance} = true && {Guess_variation_sundistance} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",

        },
        //VARIATION IN SUN-EARTH DISTANCE (2)
        {
            "name": "second_visualisation_sundistance",
            "visibleIf": "{Agree_variation_sundistance} = false",   
            "elements": [
                {
                    "type": "text",                                                   //IF STUDENTS DO NOT AGREE WITH THE PREVIOUS VISUALIZATION, THEY CAN ENTER A NEW ANSWER ON THE VARIATION IN SUN-EARTH DISTANCE
                    "name": "Variation_sundistance_bis",
                    "title": "If you do not agree with the previous representation, what would be a better answer? By what percentage can the maximum distance between the Earth and the Sun decrease (over the course of a year) to reach the minimum distance? If you believe that this distance does not vary, enter 0. If you believe the Earth can approach the Sun entirely, enter 100.",
                    "inputType": "number",
                    "validators": [
                        {
                            "type": "numeric",
                            "minValue": 0,
                            "maxValue": 100,
                            "text": "Please enter a number between 0 and 100."
                        }
                    ],
                    "isRequired": true
                },
                {
                    "type": "boolean",
                    "name": "Agree_variation_sundistance_bis",                        //NEW VISUALIZATION, SHOWING THE ADJUSTED ANSWER OF THE STUDENTS. STUDENTS CAN KEEP ADJUSTING THEIR ANSWER AND SEE THE VISUALIZATION CHANGE IN REAL-TIME.
                    "visibleIf": "{Variation_sundistance_bis} notempty",
                    "title": "When you enter a new answer (and press Enter), you will see the representation above change. The yellow sphere on the right still represents the Sun. The blue sphere on the left represents the Earth at its maximum distance from the Sun. The transparent sphere to the right of that represents the Earth at its minimum distance from the Sun. Do you now agree with this representation? If not, adjust your answer above until you are satisfied with the drawing.",
                    "description": "By 'Agree', we here mean that, in your view, this drawing is a realistic representation to scale.",
                    "labelTrue": "Agree",
                    "labelFalse": "Reconsider",
                    "isRequired": true,
                    "validators": [
                        {
                            "type": "expression",
                            "text": "Adjust your answer above until you are satisfied with the drawing. Then select 'Agree' to this question.",     //EVENTUALLY, STUDENTS MUST AGREE WITH THE VISUALIZATION BEFORE MOVING ON.
                            "expression": "{Agree_variation_sundistance_bis}"
                        }
                    ]
                },
                {
                    "type": "boolean",
                    "name": "Guess_variation_sundistance_bis",                        //WHEN STUDENTS (EVENTUALLY) AGREED WITH THE VISUALIZATION: ASSESSMENT OF GUESS/ESTIMATE AND CERTAINTY LEVEL
                    "visibleIf": "{Agree_variation_sundistance_bis} = true",
                    "title": "Was your previous answer a completely random guess or a reasoned estimate?",
                    "labelTrue": "Guess",
                    "labelFalse": "Estimate",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Certainty_variation_sundistance_bis",
                    "visibleIf": "{Agree_variation_sundistance_bis} = true && {Guess_variation_sundistance_bis} = false",    
                    "title": "This question is formulated in app.component.ts.",
                    "description": "(Left = very uncertain, right = very certain)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "isRequired": true,
                }
            ],
            "description": "Part 3/4",
        },
        
        {
            "name": "Concept_cartoon_apparentSun2",                                   //SECOND ITERATION OF THE SUN CONCEPT CARTOON, SHOWING THE STUDENTS' PERSONAL SCALE MODEL OF THE EARTH-SUN SYSTEM
            "visibleIf": "{correct_ranking_sizes} = true",
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon_Sun2",
                "title": "Above, we continue to display the scale model of the Earth-Sun system, based on the relative distances and sizes you just specified. Let's revisit the earlier explanations provided by the students regarding the apparent size of the Sun. Review these explanations once more, keeping your scale model of the Earth and the Sun in mind (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "second_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_sun_english.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation2",
                    "title": "Who do you think is right in the drawing above? You may select multiple answers.",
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
                        "value": "dont_know",
                        "text": "I really don't know"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 3/4",
        },
        {
            "name": "Evaluation_apparentsun2",                                                //QUANTIFY THE SELECTED OPTIONS FROM THE SECOND SUN CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
            "elements": [
                {
                    "type": "html",
                    "name": "second_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'equator'",
                    "html": "<img src='assets/sun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Sun thus looks bigger at noon than at sunrise (because you are physically closer to the Sun at noon than at sunrise). Above we show Alex's accompanying sketch again. Note that Alex does not take the scale into account; with this sketch, he just wants to illustrate the effect. How much bigger do you think the Sun looks at noon compared to at sunrise (because of this effect)? Take into account the scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Second_image_equator_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible at noon and the Sun to the left at sunrise.",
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
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'hemisphere'",
                    "title": "You just indicated that Bob (B) is right, and that the Sun thus appears larger from one hemisphere than from the other (because the Earth's axis is tilted and therefore one hemisphere is closer to the Sun). Above, we show Bob's sketch once again. Note that Bob does not take the scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears from one hemisphere compared to the other (due to this effect)? Take into account the scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Second_image_hemisphere_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible from the closer hemisphere, and the Sun to the left from the more distant hemisphere."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Sun thus appears larger when the Earth is closer to it in its elliptical orbit. Above, we show Celine's sketch once again. Note that Celine does not take the scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Sun appears when the Earth is closer, compared to when it is further away (due to this effect)? Take into account the scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible when it's closer to Earth, and the Sun to the left when it's further away."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Second_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Sun thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears when it is low above the horizon compared to when it is high in the sky (due to this effect)? Take into account the scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Second_image_refraction_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible low above the horizon and the Sun to the left high in the sky."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Sun varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation2} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Second_image_other_evaluation_apparentsun",
                    "visibleIf": "{Second_otherexplanation_apparentsun} notempty",
                    "title": "You just explained another reason why the apparent size of the Sun varies. How many times larger do you think the apparent size of the Sun can be due to this effect? Take into account the scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Second_image_other_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. To the right is the Sun at its maximal apparent size and to the left at its minimal apparent size."
                },
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Second_image_other_evaluation_apparentsun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
            "description": "Part 3/4",
        },

        {
            "name": "Concept_cartoon_apparentMoon3",                                                      //THIRD ITERATION OF THE MOON CONCEPT CARTOON, SHOWING THE SCIENTIFICALLY ACCURATE SCALE MODEL OF THE EARTH-MOON SYSTEM
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon3",
                "title": "Above, we now present the Earth-Moon system using the CORRECT SCALE PROPORTIONS (the Earth is on the right; the Moon is on the left, shown at its maximum and minimum distances over the course of a month). Let's revisit the students' explanations regarding the apparent size of the Moon one last time. Review these explanations while keeping this correct scale model of the Earth and Moon in mind (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "third_concept_cartoon_apparentmoon",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_moon_english.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_moonsize_variation3",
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
            "description": "Deel 4/4",
            "title": "Cartoon Moon with correct scale model",

        },
        {
            "name": "Evaluation_apparentmoon3",
            "elements": [
                {
                    "type": "html",                                                                                           //QUANTIFY THE SELECTED OPTIONS FROM THE THIRD MOON CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
                    "name": "third_image_equator",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'equator'",
                    "html": "<img src='assets/moon_equator.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_equator_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Moon thus appears larger as you are closer to the equator (because you are then physically closer to the Moon). Above, we show Alex's sketch once again. Note that Alex does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when viewed from the equator compared to when viewed from the North Pole (due to this effect)? Take into account the correct scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Third_image_equator_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. Someone on the equator would see the Moon on the right when someone on the North pole would see the Moon on the left.",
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
                    "html": "<img src='assets/moon_horizon.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_horizon_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'horizon'",
                    "title": "You just indicated that Bob (B) is right, and that the Moon thus looks larger when it's highly elevated in the sky than when it's low above the horizon (because the distance to the Moon is shorter when it's highly elevated in the sky). Above, we show Bob's sketch again. Note that Bob does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon looks when it's high in the sky compared to low above the horizon (due to this effect)? Take into account the correct scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Third_image_horizon_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon on the right would be visible high in the sky, and the Moon on the left would be visible low above the horizion."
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
                    "html": "<img src='assets/moon_eccentric.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_elliptic_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Moon thus appears larger when it is closer to the Earth in its elliptical orbit. Above, we show Celine's sketch again. Note that Celine does not take scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Moon appears when it is closer, compared to when it is further away (due to this effect)? Take into account the correct scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Third_image_elliptic_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible when it's close to Earth and the Moon to the left when it's further away."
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
                    "html": "<img src='assets/moon_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_refraction_evaluation",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Moon thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Moon appears when it is low above the horizon compared to when it is high in the sky (due to this effect)? Take into account the correct scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Third_image_refraction_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Moon to the right would be visible low above the horizon and the Moon to the left high in the sky."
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Moon varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_moonsize_variation3} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Third_image_other_evaluation",
                    "visibleIf": "{Third_otherexplanation_apparentmoon} notempty",
                    "title": "You just explained another reason why the apparent size of the Moon varies. How many times larger do you think the apparent size of the Moon can be due to this effect? Take into account the correct scale model of the Earth-Moon system (above).",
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
                    "visibleIf": "{Second_image_other_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. To the right is the Moon at its maximal apparent size and to the left at its minimal apparent size."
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

        },

        {
            "name": "Concept_cartoon_apparentSun3",                                                             //THIRD ITERATION OF THE SUN CONCEPT CARTOON, SHOWING THE SCIENTIFICALLY CORRECT SCALE MODEL OF THE SUN-EARTH SYSTEM
            "elements": [
                {
                "type": "expression",
                "name": "explanation_conceptcartoon_Sun3",
                "title": "Above, we now present the Earth-Sun system using the CORRECT SCALE PROPORTIONS (the Sun is on the right; the Earth is on the left, shown at its maximum and minimum distances throughout the year). As noted in the text box above, the Earth should actually be drawn even smaller. Let's revisit the students' explanations regarding the apparent size of the Sun one last time. Review these explanations while keeping this correct scale model of the Earth and Sun in mind (zoom in if necessary)."
                },
                {
                    "type": "html",
                    "name": "third_concept_cartoon_apparentsun",
                    "html": "<div class='fullwidth-image-wrap'><img src='assets/CC_sun_english.png' class='fullwidth-image' /></div>"
                },
                {
                    "type": "checkbox",
                    "name": "checkbox_apparent_sunsize_variation3",
                    "title": "Who do you think is right in the drawing above? You may select multiple answers.",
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
                        "value": "dont_know",
                        "text": "I really don't know"
                    }
                    ],
                    "isRequired": true
                  },
            ],
            "description": "Deel 4/4",
            "title": "Cartoon Sun with correct scale model",

        },
        {
            "name": "Evaluation_apparentsun3",
            "elements": [
                {
                    "type": "html",                                                                                //QUANTIFY THE SELECTED OPTIONS FROM THE THIRD SUN CONCEPT CARTOON: EFFECT SIZE ESTIMATION WITH SUPPORTING VISUALS
                    "name": "third_image_equatorsun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'equator'",
                    "html": "<img src='assets/sun_overtime.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_equator_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'equator'",
                    "title": "You just indicated that Alex (A) is right, and that the Sun thus looks bigger at noon than at sunrise (because you are physically closer to the Sun at noon than at sunrise). Above we show Alex's accompanying sketch again. Note that Alex does not take the scale into account; with this sketch, he just wants to illustrate the effect. How much bigger do you think the Sun looks at noon compared to at sunrise (because of this effect)? Take into account the correct scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Third_image_equator_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible at noon and the Sun to the left at sunrise.",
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
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_equator_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_hemispheres.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_hemisphere_evaluation",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'hemisphere'",
                    "title": "You just indicated that Bob (B) is right, and that the Sun thus appears larger from one hemisphere than from the other (because the Earth's axis is tilted and therefore one hemisphere is closer to the Sun). Above, we show Bob's sketch once again. Note that Bob does not take the scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears from one hemisphere compared to the other (due to this effect)? Take into account the correct scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Third_image_hemisphere_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible from the closer hemisphere, and the Sun to the left from the more distant hemisphere."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_hemisphere_evaluation} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_elliptic.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_elliptic_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'elliptic'",
                    "title": "You just indicated that Celine (C) is right, and that the Sun thus appears larger when the Earth is closer to it in its elliptical orbit. Above, we show Celine's sketch once again. Note that Celine does not take the scale into account; with this sketch, she just wants to illustrate the effect. How many times larger do you think the Sun appears when the Earth is closer, compared to when it is further away (due to this effect)? Take into account the correct scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Third_image_elliptic_evaluation} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible when it's close to Earth and the Sun to the left when it's further away."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_elliptic_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "html": "<img src='assets/sun_atmosphere.png' style='max-width:100%;' />"
                },
                {
                     "type": "rating",
                    "name": "Third_image_refraction_evaluation_sun",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'refraction'",
                    "title": "You just indicated that Dirk (D) is right, and that the Sun thus appears larger as it lower above the horizon (due to the refraction of light by the atmosphere). Above, we show Dirk's sketch once again. Note that Dirk does not take scale into account; with this sketch, he just wants to illustrate the effect. How many times larger do you think the Sun appears when it is low above the horizon compared to when it is high in the sky (due to this effect)? Take into account the correct scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Third_image_refraction_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. The Sun to the right would be visible low above the horizon and the Sun to the left high in the sky."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_refraction_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
                    "title": "You just indicated that Finn (F) is right, and that there is thus yet another reason why the apparent size of the Sun varies. Explain below what reason that is.",
                    "visibleIf": "{checkbox_apparent_sunsize_variation3} contains 'other_variation'",
                    "isRequired": true
                },

                {
                     "type": "rating",
                    "name": "Third_image_other_evaluation_sun",
                    "visibleIf": "{Third_otherexplanation_apparentsun} notempty",
                    "title": "You just explained another reason why the apparent size of the Sun varies. How many times larger do you think the apparent size of the Sun can be due to this effect? Take into account the correct scale model of the Earth-Sun system (above).",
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
                    "visibleIf": "{Third_image_other_evaluation_sun} notempty",
                    "title": "In the figure to the right, you can see what that difference would look like according to your answer. To the right is the Sun at its maximal apparent size and to the left at its minimal apparent size."
                },
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '0'",
                    "html": "<img id = 'suns_factor1' src='assets/suns_factor1.png' style='max-width:100%;' />"
                }, 
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '1'",
                    "html": "<img id = 'suns_factor12' src='assets/suns_factor1,2.png' style='max-width:100%;' />"
                },   
                {
                    "type": "html",
                    "visibleIf": "{Third_image_other_evaluation_sun} = '2'",
                    "html": "<img id = 'suns_factor15' src='assets/suns_factor1,5.png' style='max-width:100%;' />"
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
            "description": "Part 4/4",

        },

    ],
    "allowResizeComment": false,
    "showPrevButton": false,
    "pagePrevText": "Vorige",
    "pageNextText": "Volgende",
    "completeText": "Voltooien"
}