import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CreateCategoryComponent } from './category-management/create-category.component';
import { DeleteCategoryComponent } from './category-management/delete-category.component';
import { UpdateCategoryComponent } from './category-management/update-category.component';
import { ViewCategoryComponent } from './category-management/view-category.component';
import { ContactsComponent } from './contacts/contacts.component';
import { HomeComponent } from './home/home.component';
import { CreateProductComponent } from './product-management/create-product.component';
import { DeleteProductComponent } from './product-management/delete-product.component';
import { UpdateProductComponent } from './product-management/update-product.component';
import { ViewProductComponent } from './product-management/view-product.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'create-product',
    component: CreateProductComponent,
  },
  {
    path: 'delete-product/:id',
    component: DeleteProductComponent,
  },
  {
    path: 'view-product',
    component: ViewProductComponent,
  },
  {
    path: 'update-product/:id',
    component: UpdateProductComponent,
    
  },
  {
    path: 'contacts',
    component: ContactsComponent,
    
  },
  {
    path: 'create-category',
    component: CreateCategoryComponent,
  },
  {
    path: 'delete-category/:id',
    component: DeleteCategoryComponent,
  },
  {
    path: 'view-category',
    component: ViewCategoryComponent,
  },
  {
    path: 'update-category/:id',
    component: UpdateCategoryComponent,
    
  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
