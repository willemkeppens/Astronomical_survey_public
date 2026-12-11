# Interactive Survey on Apparent Moon and Sun Size Variations

## Overview

This repository contains the source code for an interactive web-based survey developed to investigate students' ideas about apparent size variations of the Moon and the Sun.

Unlike traditional questionnaire instruments, this survey incorporates dynamic visualizations that allow participants to interact with graphical scale models of the Earth-Moon and Earth-Sun systems. Participant responses are stored in a database and can subsequently be analyzed for research purposes.

The project was developed in the context of astronomy education research at KU Leuven, Belgium.

---

## Features

- Interactive visualization-based survey
- Customizable question structure
- Automatic response collection
- MongoDB data storage
- Web deployment through Netlify
- Concept cartoons on apparent size variations
- Storage of participants' drawings on blanc canvases (through URL link)

---

## Repository Structure

### Survey Content

#### `json_2026.ts`

Contains the full survey outline, including:

- survey questions
- response options (when appropriate)
- instructional texts
- page structure
- IsRequired and VisibleIf logics

Researchers wishing to modify the survey content will primarily work in this file.

---

### Survey Logic

#### `app.component.ts`

Controls the overall operation of the survey:

- activation of certain questions
- collection of responses
- cusomizing of cartain question formulations
- triggering of visualizations
- communication with backend services

Researchers wishing to change survey behaviour should start here.

---

### Visualization Components

The interactive visualizations are implemented through three files:

#### `app.visualization.ts`

Contains the visualization logic and calculations.

#### `app.visualization.html`

Defines the visualization user interface.

#### `app.visualization.scss`

Contains visualization styling.

Together, these files determine how participants interact with the customized scale models throughout the survey.

---

### Data Processing

#### `Survey_data_processing.ipynb`

Jupyter notebook (Python) used to perform the initial processing and formatting of survey data exported from MongoDB.

Typical tasks include:

- loading raw survey response data;
- cleaning and formatting variables;
- generating derived variables;
- preparing data for subsequent analysis and visualization.

Researchers wishing to reproduce or adapt the data processing pipeline are adviced to begin with this notebook.

---

## System Architecture

The application consists of four main layers:

```text
Participant
     |
     V
Angular Front End
     |
     V
Survey Logic
(app.component.ts)
     |
     +----> Survey Definition
     |      (json_2026.ts)
     |
     +----> Interactive Visualizations
     |      (app.visualization.*)
     |
     V
MongoDB Database
     |
     V
Data export
     |
     V
Survey_data_processing.ipynb
     |
     V
Anlysis Dataset
```

---

## Requirements
Before deployment, ensure the following services are available:

### Hosting

The survey must be hosted on a web server.

The original implementation uses Netlify, but alternative hosting options may also work.

### Database

The survey must be linked to a database.

The original implementation uses MongoDB, but alternative database options may also work.

You will need:

- a MongoDB (or alternative) cluster
- database credentials
- a connection URI
- appropriate access permissions

## Deployment
### 1. Clone the Repository

```bash
git clone https://github.com/willemkeppens/Astronomical_survey_public.git
cd Astronomical_survey_public
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure MongoDB (or alternative)

Create a MongoDB (or alternative) database and obtain the connection URI.

Store credentials securely through environment variables rather than directly in source code.

Example:

```text
MONGODB_URI=your_connection_string
```

### 4. Build the Application

```bash
ng build
```

### 5. Deploy

Deploy the generated build files to Netlify.

For Netlify deployment:

1. Create a Netlify account.
2. Connect the Github repository.
3. Configure build settings.
4. Configure environment variables.
5. Publish the site.

---

## Creating a Modified Survey (optional)

### Changing Survey Questions

Edit:

```text
json_2026.ts
```

Typical modifications include:

- question wording
- answer choices
- instructions
- page organization

---

### Changing Survey Logic

Edit:

```text
app.component.ts
```

Typical modifications include:

- custom question formulations
- conditional branching
- validation procedures
- response handling
- visualization triggering

---

### Changing Visualizations

Edit:

```text
app.visualization.ts
app.visualization.html
app.visualization.scss
```

Typical modifications include:

- graphical appearance
- interactive behaviour
- visualization calculations
- user interface layout

---

## Data Collection

Survey responses are written to MongoDB (or alternative).

The repository does not include participant data.

Researchers deploying this instrument are responsible for:

- obtaining ethical approval where required;
- informing participants about data collection;
- complying with GDPR and local regulations;
- implementing appropriate data security measures.

---

## Research Context

This survey was developed to investigate: how students reason about:

- students' reasoning about apparent Moon and Sun size variations
- students' estimates of spatial scales in the Sun-Earth-Moon system
- the influence of visual cues (of scale models) on students' reasoning about apparent size variations

---

## Citation

If you use or adapt this survey, please cite:

```text
Keppens, W. (2026).
Interactive Survey on Apparent Moon and Sun Size Variations.
GitHub repository.
https://github.com/willemkeppens/Astronomical_survey_public
```

If this instrument is used in a publication, please also cite the original study administering this survey: [to be added]


---

## Contact

Willem Keppens  
KU Leuven
willem.keppens@kuleuven.be

Jan Sermeus
KU Leuven
jan.sermeus@kuleuven.be

For questions, bug reports, or suggestions, please open a GitHub issue.
