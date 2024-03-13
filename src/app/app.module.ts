import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { SurveyModule } from "survey-angular-ui";

import { AppComponent } from "./app.component";
import { VisualisationComponent } from "./visualisation/visualisation.component";
import { HttpClientModule } from "@angular/common/http";

@NgModule({
    declarations: [AppComponent],
    providers: [],
    bootstrap: [AppComponent],
    imports: [BrowserModule, SurveyModule, VisualisationComponent, HttpClientModule]
})
export class AppModule {}
