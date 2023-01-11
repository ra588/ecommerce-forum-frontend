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
import { DeleteCategoryComponent } from './category-management/delete-category.component';
import { CreateCategoryComponent } from './category-management/create-category.component';
import { UpdateCategoryComponent } from './category-management/update-category.component';
import { ViewCategoryComponent } from './category-management/view-category.component';
@NgModule({
  declarations: [
    AppComponent,
    CreateProductComponent,
    DeleteProductComponent,
    ViewProductComponent,
    UpdateProductComponent,
    NavbarComponent,
    HomeComponent,
    ContactsComponent,
    CreateCategoryComponent,
    DeleteCategoryComponent,
    UpdateCategoryComponent,
    ViewCategoryComponent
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
