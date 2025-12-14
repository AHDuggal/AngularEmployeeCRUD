import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  httpClient : HttpClient = inject(HttpClient);
  baseApiURL = 'https://localhost:7282/api/ProductWithPictures';  
  constructor() { }

   getProducts() : Observable<Product[]>{
    const apiURL = `${this.baseApiURL}`;
    return this.httpClient.get<Product[]>(apiURL);
  }

    createProduct(product: FormData) : Observable<Product>{

    const apiURL = `${this.baseApiURL}`;
    console.log('Creating product with data:', product);
    return this.httpClient.post<Product>(apiURL, product);
  }

  editProduct(productId: number, product: FormData) : Observable<Product>{
    const apiURL = `${this.baseApiURL}/${productId}`;
    console.log('Editing product with ID:', productId, 'and data:', product);
    return this.httpClient.put<Product>(apiURL, product);
    
  }
}
