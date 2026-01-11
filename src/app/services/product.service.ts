import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import Product from '../types/product';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  httpclient = inject(HttpClient);
  constructor() {}
  getProducts() {
    return this.httpclient.get<Product[]>(environment.apiUrl + '/products');
  }
  addProduct(product:Product){
    return this.httpclient.post<Product>(environment.apiUrl + '/products',product);
  }
  getProduct(id:string) {
    return this.httpclient.get<Product>(environment.apiUrl + '/products/'+id);
  }
  updateProduct(id:string,product:Product) {
    return this.httpclient.put<Product>(environment.apiUrl + '/products/'+id,product);
  }
}
