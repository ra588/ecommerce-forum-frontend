import { Component, OnInit } from '@angular/core';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'delete-product',
  templateUrl: './delete-product.component.html',
  styleUrls: ['../app.component.scss']
})
export class DeleteProductComponent implements OnInit {
  productId: number;
  constructor(private appServiceService: AppServiceService) {}
  ngOnInit(): void {
    this.productId = 1;
  }

  deleteProduct() {
    this.appServiceService.deleteProduct(this.productId).subscribe((response) =>{
      console.log('---------delete response', response);
    }, (error) => {
      console.log('-------error--delete ', error);
    })
  }

}
