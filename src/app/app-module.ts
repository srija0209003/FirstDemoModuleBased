import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Customer } from './customer/customer';
import { Products } from './products/products';
import { Students } from './students/students';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Customer,
    Products,
    Students
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    // Forms module is added for accessing forms
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  // change this for starting a component
  bootstrap: [Customer]
})
export class AppModule { }
