import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CreateProductComponent } from './product-management/create-product.component';
import { DeleteProductComponent } from './product-management/delete-product.component';
import { ViewProductComponent } from './product-management/view-product.component';

const routes: Routes = [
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
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
