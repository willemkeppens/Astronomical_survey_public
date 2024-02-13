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
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "Leeftijd",
                    "title": "Leeftijd:",
                    "inputType": "number",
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
                    "title": "School:",
                    "isRequired": true
                },
                {
                    "type": "comment",
                    "name": "Astronomie",
                    "title": "Astronomie geleerd op school? Wat en wanneer?",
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
                    "title": "Rangschik van kleinste (1) tot grootste (4) afstand",
                    "choices": [
                        "Zon - Aarde",
                        "Zon - Neptunus",
                        "Zon - volgende ster",
                        "Aarde - Maan"
                    ],
                    "isRequired": true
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
                    "isRequired": true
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
                    "title": "Je gaf net aan dat (4) de grootste afstand was, en (3) de tweede grootste. Hoeveel kleiner is afstand (3) dan afstand (4)?",
                    "inputType": "number"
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
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34",
                    "visibleIf": "{Akkoord_afstanden_34} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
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
                    "title": "Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel kleiner is de afstand (3) dan (4)?",
                    "inputType": "number"
                },
                
            ]
        },
        {
            "name": "page6",
            "visibleIf": "{Akkoord_afstanden_34} = false",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_34bis",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_34bis",
                    "visibleIf": "{Akkoord_afstanden_34bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 2 VERSUS 3 (1)
        {
            "name": "page7",
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_23",
                    "title": "Je gaf daarnet ook aan dat de afstand (2) nog kleiner is dan (3). Hoeveel kleiner is afstand (2) dan afstand (3)?",
                    "inputType": "number"
                }
            ]
        },
        {
            "name": "page8",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23",
                    "visibleIf": "{Akkoord_afstanden_23} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 2 VERSUS 3 (2)
        {
            "name": "page9",
            "visibleIf": "{Akkoord_afstanden_23} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_23bis",
                    "title": "Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel kleiner is de afstand (2) dan (3)?",
                    "inputType": "number"
                },
                
            ]
        },
        {
            "name": "page10",
            "visibleIf": "{Akkoord_afstanden_23} = false",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_23bis",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_23bis",
                    "visibleIf": "{Akkoord_afstanden_23bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 1 VERSUS 2 (1)
        {
            "name": "page11",
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_12",
                    "title": "Je gaf daarnet ook aan dat de afstand (1) nog kleiner is dan (2). Hoeveel kleiner is afstand (1) dan afstand (2)?",
                    "inputType": "number"
                }
            ]
        },
        {
            "name": "page12",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12",
                    "title": "Als we je vorige antwoord op schaal uittekenen, dan ziet het er zo uit. Ben je akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12",
                    "visibleIf": "{Akkoord_afstanden_12} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //DISTANCES 1 VERSUS 2 (2)
        {
            "name": "page13",
            "visibleIf": "{Akkoord_afstanden_12} = false",   //nieuwe kans om fractie in te geven
            "elements": [
                {
                    "type": "text",
                    "name": "Afstanden_12bis",
                    "title": "Als je niet akkoord bent met de vorige tekening op schaal, wat zou dan een beter antwoord zijn denk je? Hoeveel kleiner is de afstand (1) dan (2)?",
                    "inputType": "number"
                },
                
            ]
        },
        {
            "name": "page14",
            "visibleIf": "{Akkoord_afstanden_12} = false",
            "elements": [
                {
                    "type": "boolean",
                    "name": "Akkoord_afstanden_12bis",
                    "title": "Nu je een nieuw antwoord hebt gegeven, ziet het er op schaal zo uit. Ben je nu wel akkoord met deze visualisatie ('Ja')? Of zou je je antwoord liever toch nog veranderen ('Nee')?", 
                    "labelTrue": "Ja",
                    "labelFalse": "Nee"
                },
                {
                    "type": "html",
                    "name": "question5",     //Dit is de visualisatie met lijnstuk
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "Zekerheid_afstanden_12bis",
                    "visibleIf": "{Akkoord_afstanden_12bis} = true",    //Pas zekerheid polsen als deelnemer akkoord is met visualisatie
                    "title": "Hoe zeker ben je van je antwoord? (Links = heel onzeker, Rechts = heel zeker)",
                    "inputType": "range",
                    "min": "0",
                    "max": "1000",
                    "startText": "Heel onzeker",  //Deze dingen werken niet, tekst verschijnt niet bij de range vraag..
                    "endText": "Heel zeker"
                }
            ]
         
        },
        //SIZES 2 VERSUS 3 (1)
        {
            "name": "page9",
            "elements": [
                {
                    "type": "text",
                    "name": "question14",
                    "title": "Hoeveel kleiner is de straal van A dan de straal van B?"
                },
                {
                    "type": "boolean",
                    "name": "question15",
                    "title": "Still agree with visualization?"
                },
                {
                    "type": "html",
                    "name": "question16",
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "question17",
                    "title": "How sure?",
                    "inputType": "range"
                }
            ]
        }
    ],
    "allowResizeComment": false
}