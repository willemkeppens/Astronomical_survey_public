export const json = {
    "logoPosition": "right",
    "pages": [
        {
            "name": "page1",
            "elements": [
                {
                    "type": "text",
                    "name": "naam",
                    "title": "Naam:",
                    "isRequired": true
                },
                {
                    "type": "text",
                    "name": "leeftijd",
                    "title": "Leeftijd:",
                    "inputType": "number"
                },
                {
                    "type": "radiogroup",
                    "name": "question6",
                    "title": "Gender:",
                    "choices": [
                        "M",
                        "V",
                        "X"
                    ],
                    "otherText": "F"
                },
                {
                    "type": "text",
                    "name": "question7",
                    "title": "School:"
                },
                {
                    "type": "comment",
                    "name": "question8",
                    "title": "Astronomie geleerd op school? Wat en wanneer?"
                }
            ],
            "description": "Inleiding",
            "title": "Enquête: Astronomische groottes en afstanden "
        },
        {
            "name": "page2",
            "elements": [
                {
                    "type": "ranking",
                    "name": "rankingQuestion1",
                    "title": "Rangschik van kleinste (1) naar grootste (4) hemellichaam",
                    "choices": [
                        "Aarde",
                        "Maan",
                        "Zon",
                        "Volgende ster"
                    ]
                },
                {
                    "type": "ranking",
                    "name": "rankingQuestion2",
                    "title": "Rangschik van kleinste (1) tot grootste (4) afstand",
                    "choices": [
                        "Zon - Aarde",
                        "Zon - Neptunus",
                        "Zon - volgende ster",
                        "Aarde - Maan"
                    ]
                }
            ]
        },
        {
            "name": "page3",
            "elements": [
                {
                    "type": "text",
                    "name": "question9",
                    "title": "Hoeveel kleiner is afstand X dan afstand Y?"
                }]
        },
        {
            "name": "page4",
            "elements": [
                {
                    "type": "boolean",
                    "name": "question2",
                    "title": "Still agree with visualization?"
                },
                {
                    "type": "html",
                    "name": "question5",
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "question3",
                    "title": "How sure?",
                    "inputType": "range"
                }
            ]
        },
        {
            "name": "page5",
            "elements": [
                {
                    "type": "text",
                    "name": "question10",
                    "title": "Hoeveel kleiner is afstand Y dan afstand Z?"
                },
                {
                    "type": "boolean",
                    "name": "question11",
                    "title": "Still agree with visualization?"
                },
                {
                    "type": "html",
                    "name": "question12",
                    "html": "<script>\n  // Function to update the visualization based on the entered fraction\n  function updateVisualization() {\n    // Get the entered fraction from the previous question\n    var enteredFraction = parseFloat(survey.data[\"question1\"]);\n\n    // Check if the enteredFraction is a valid number\n    if (!isNaN(enteredFraction)) {\n      // Create a horizontal line with endmarks and the entered fraction position\n      var visualizationHTML = `\n        <svg height=\"50\" width=\"100%\">\n          <line x1=\"0%\" y1=\"50%\" x2=\"100%\" y2=\"50%\" stroke=\"black\" stroke-width=\"2\" />\n          <circle cx=\"${enteredFraction * 100}%\" cy=\"50%\" r=\"5\" fill=\"black\" />\n          <text x=\"${enteredFraction * 100}%\" y=\"40%\" font-size=\"12\" text-anchor=\"middle\">Fraction</text>\n          <text x=\"0%\" y=\"40%\" font-size=\"12\" text-anchor=\"start\">A</text>\n          <text x=\"100%\" y=\"40%\" font-size=\"12\" text-anchor=\"end\">B</text>\n        </svg>\n      `;\n\n      // Display the visualization in the HTML question\n      document.getElementById(\"visualization-container\").innerHTML = visualizationHTML;\n    }\n  }\n\n  // Call the updateVisualization function when the page loads\n  document.addEventListener(\"DOMContentLoaded\", updateVisualization);\n\n  // Call the updateVisualization function when the value of question1 changes\n  survey\n    .onValueChanged.add(function (sender, options) {\n      if (options.name === \"question1\") {\n        updateVisualization();\n      }\n    });\n</script>\n\n<!-- Container to display the visualization -->\n<div id=\"visualization-container\"></div>"
                },
                {
                    "type": "text",
                    "name": "question13",
                    "title": "How sure?",
                    "inputType": "range"
                }
            ]
        },
        {
            "name": "page6",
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