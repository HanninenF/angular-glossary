import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GlossaryComponent } from './glossary/glossary.component';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent, GlossaryComponent],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
