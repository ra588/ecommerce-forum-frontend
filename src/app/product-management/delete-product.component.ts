import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'delete-product',
  templateUrl: './delete-product.component.html',
  styleUrls: ['../app-css.component.css']
})
export class DeleteProductComponent implements OnInit {
  productId: any;
  constructor(private appServiceService: AppServiceService, private route: ActivatedRoute) {}
  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
  }

  deleteProduct() {
    this.appServiceService.deleteProduct(+this.productId).subscribe((response) =>{
      console.log('---------delete response', response);
    }, (error) => {
      console.log('-------error--delete ', error);
    })
  }

}
