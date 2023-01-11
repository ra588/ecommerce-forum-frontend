import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProduct } from 'src/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class AppServiceService {

  constructor(private http: HttpClient) { }

  
  getProducts() {
    return this.http.get('/api/products');
  }
  deleteProduct(id: number) {
    return this.http.delete('/api/delete-product/' + id);
  }
  findProduct(id: number) {
    return this.http.get('/api/search-product-by-id/' + id);
    
  }

  updateProduct(product: IProduct) {
    const body = new Object({
      id: product.id,
      name: product.name,
      color: product.color,
      size: product.size,
      model: product.model,
      price: product.price,
      currency: product.currency,
      categoryId: product.categoryId 
    });
    return this.http.put('/api/update-product/' + product.id, body);
  }

  createProduct(product: IProduct) {
    const body = new Object({
      name: product.name,
      color: product.color,
      size: product.size,
      model: product.model,
      price: product.price,
      currency: product.currency,
      categoryId: product.categoryId 
    });
    return this.http.post('/api/create-product/', body);
  }
}
