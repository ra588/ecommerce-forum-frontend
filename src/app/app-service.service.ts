import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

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
}
