import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { IProduct } from 'src/models/product.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'view-product',
  templateUrl: './view-product.component.html',
  styleUrls: ['../app-css.component.css']
})
export class ViewProductComponent implements OnInit {
  title = 'angular-frontend';
  products: IProduct[] = [];
  constructor(private appServiceService: AppServiceService) {
     
  }

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.appServiceService.getProducts().subscribe((response: IProduct[]) => {
      
      this.products = response;
      console.log('----this.products----', this.products);
    }, (error) => {
      console.log('----error----', error);
    }
    )
  }
}
