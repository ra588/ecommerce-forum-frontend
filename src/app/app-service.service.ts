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
    return this.http.get('http://localhost:3000/products');
  }
  deleteProduct(id: number) {
    return this.http.delete('http://localhost:3000/delete-product/' + id);
  }
  findProduct(id: number) {
    return this.http.get('http://localhost:3000/search-product-by-id/' + id);
    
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
    return this.http.put('http://localhost:3000/update-product/' + product.id, body);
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
    return this.http.post('http://localhost:3000/create-product/', body);
  }


  getCategories() {
    return this.http.get('http://localhost:3000/categories');
  }
  deleteCategory(id: number) {
    return this.http.delete('http://localhost:3000/delete-category/' + id);
  }
  findCategory(id: number) {
    return this.http.get('http://localhost:3000/search-category-by-id/' + id);
    
  }

  updateCategory(category: ICategory) {
    const body = new Object({
      id: category.id,
      name: category.name,
      description: category.description
    });
    return this.http.put('http://localhost:3000/update-category/' + category.id, body);
  }

  createCategory(category: ICategory) {
    const body = new Object({
      name: category.name,
      description: category.description
    });
    return this.http.post('http://localhost:3000/create-category/', body);
  }
}
