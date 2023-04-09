import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct, Product } from 'src/models/product.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'update-product',
  templateUrl: './update-product.component.html',
  styleUrls: ['../app-css.component.css']
})
export class UpdateProductComponent implements OnInit {
  productId: any;
  product: IProduct;
  editForm = this.fb.group({
    id: [],
    name: [null, [Validators.required]],
    color: [],
    size: [],
    model: [null, [Validators.required]],
    currency: [null, [Validators.required]],
    price: [null, [Validators.required]],
    categoryId: []
  });
  constructor(protected router: Router, private route: ActivatedRoute, private appServiceService: AppServiceService, private fb: UntypedFormBuilder) { }
  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    console.log('-----this.productId----', this.productId);
    this.appServiceService.findProduct(this.productId).subscribe((response) => {
      this.product = response;
      console.log('----- this.product ----', this.product);
      this.editForm.patchValue({
        id: this.product.id,
        name: this.product.name,
        color: this.product.color,
        size: this.product.size,
        model: this.product.model,
        currency: this.product.currency,
        price: this.product.price,
        categoryId: this.product.categoryId
      });
    }, (error) => {
      console.log('-------the product not found-------');

    })
  }
  saveProduct() {
    const product = this.createFromForm();
    this.appServiceService.updateProduct(product).subscribe((response) => {
      console.log('-------update product response-------', response);
      this.router.navigate(['/view-product']);

    }, (error) => {
      console.log('------error -update product -------', error);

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
