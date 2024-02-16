import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { SurveyModule } from "survey-angular-ui";

import { AppComponent } from "./app.component";
import { VisualisationComponent } from "./visualisation/visualisation.component";

@NgModule({
    declarations: [AppComponent],
    providers: [],
    bootstrap: [AppComponent],
    imports: [BrowserModule, SurveyModule, VisualisationComponent]
})
export class AppModule {}
