import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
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
    
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
