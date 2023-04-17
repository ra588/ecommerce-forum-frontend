import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct, Product } from 'src/models/product.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['../app-css.component.css']
})
export class CreateProductComponent implements OnInit {
  productId: any;
  x=1;
  editForm = this.fb.group({
    id: [++this.x],
    name: [null, [Validators.required]],
    color: [],
    size: [],
    model: [null, [Validators.required]],
    currency: [null, [Validators.required]],
    price: [null, [Validators.required]],
    categoryId: [1]
  });
  constructor(protected router: Router, private route: ActivatedRoute, private appServiceService: AppServiceService, private fb: FormBuilder) { }
  ngOnInit(): void {

  }
  saveProduct() {
    const product = this.createFromForm();
    this.appServiceService.createProduct(product).subscribe((response) => {
      console.log('-------create product response-------', response);
      this.router.navigate(['/view-product']);
    }, (error) => {
      console.log('------error -create product -------', error);

    })
  }

  private createFromForm(): IProduct {
    return {
      ...new Product(),
      id: this.editForm.get(['id']).value,
      name: this.editForm.get(['name']).value,
      color: this.editForm.get(['color']).value,
      size: this.editForm.get(['size']).value,
      model: this.editForm.get(['model']).value,
      currency: this.editForm.get(['currency']).value,
      price: this.editForm.get(['price']).value,
      categoryId: this.editForm.get(['categoryId']).value
    };
  }
}
