import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICategory } from 'src/models/category.model';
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


  getCategories() {
    return this.http.get('/api/categories');
  }
  deleteCategory(id: number) {
    return this.http.delete('/api/delete-category/' + id);
  }
  findCategory(id: number) {
    return this.http.get('/api/search-category-by-id/' + id);
    
  }

  updateCategory(category: ICategory) {
    const body = new Object({
      id: category.id,
      name: category.name,
      description: category.description
    });
    return this.http.put('/api/update-category/' + category.id, body);
  }

  createCategory(category: ICategory) {
    const body = new Object({
      name: category.name,
      description: category.description
    });
    return this.http.post('/api/create-category/', body);
  }
}
