import { inject, Injectable } from '@angular/core';
import { BookTD } from '../models/book';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BooksTDService {
  
  baseApiURL = 'https://localhost:7282/api/BookTDs';
  httpClient : HttpClient = inject(HttpClient);

  constructor() { }

  AddBookFromTD(bookTD : BookTD) : Observable<BookTD> {

    console.log('In service - creating book from TD form:', bookTD);
       const apiURL = `${this.baseApiURL}`;
       return this.httpClient.post<BookTD>(apiURL, bookTD);
  }

  getAllBooks() : Observable<BookTD[]>{

    return this.httpClient.get<BookTD[]>(this.baseApiURL);

  }


  getBookDetailsById(bookId : string): Observable<BookTD> {

    return this.httpClient.get<BookTD>(`${this.baseApiURL}/${bookId}`);

  }

  EditBookDetailsFromTD(bookTD : BookTD) : Observable<any> {
       const apiURL = `${this.baseApiURL}/${bookTD.id}`;
       return this.httpClient.put<any>(apiURL, bookTD);
  }


}
