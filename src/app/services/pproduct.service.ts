import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PProduct } from '../models/p-product';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PproductService {

  constructor() { }

  httpClient : HttpClient = inject(HttpClient);
  baseApiURL = 'https://localhost:7282/api/PProducts';  
  

   getProducts() : Observable<PProduct[]>{
    const apiURL = `${this.baseApiURL}`;
    return this.httpClient.get<PProduct[]>(apiURL);
  }

    createProduct(product: FormData) : Observable<PProduct>{

    const apiURL = `${this.baseApiURL}`;
    console.log('Creating product with data:', product);
    return this.httpClient.post<PProduct>(apiURL, product);
  }

  editProduct(productId: number, product: FormData) : Observable<PProduct>{
    console.log('In editProduct service method' + product);
    for (const pair of product.entries()) {
      console.log(`${pair[0]}: ${pair[1]}`);
      }
    const apiURL = `${this.baseApiURL}/${productId}`;
    console.log('Editing product with ID:', productId, 'and data:', product);
    return this.httpClient.put<PProduct>(apiURL, product);
    
  }

  getProductDetailsById(bookId : string): Observable<PProduct> {
  
      return this.httpClient.get<PProduct>(`${this.baseApiURL}/${bookId}`);
  
    }
  


}
