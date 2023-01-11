import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ViewProductComponent } from './product-management/view-product.component';
import { DeleteProductComponent } from './product-management/delete-product.component';
import { CreateProductComponent } from './product-management/create-product.component';
import {HttpClientModule} from '@angular/common/http'
import { UpdateProductComponent } from './product-management/update-product.component';
import {  ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { ContactsComponent } from './contacts/contacts.component';
@NgModule({
  declarations: [
    AppComponent,
    CreateProductComponent,
    DeleteProductComponent,
    ViewProductComponent,
    UpdateProductComponent,
    NavbarComponent,
    HomeComponent,
    ContactsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
