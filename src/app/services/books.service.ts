import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book, BookTD } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BooksService {

  baseApiURL = 'https://localhost:7282/api/Books';
  httpClient : HttpClient = inject(HttpClient);

  constructor() { }


  getAllBooks() : Observable<Book[]>{

    return this.httpClient.get<Book[]>(this.baseApiURL);

  }

  AddNewBook(book : Book) : Observable<Book> {

    console.log('In service - creating book form Reactive :', book);
       const apiURL = `${this.baseApiURL}`;
       return this.httpClient.post<Book>(apiURL, book);

  }

  editBookDetails(book : Book) : Observable<any> {
       const apiURL = `${this.baseApiURL}/${book.id}`;
       console.log('In Service : Edit data :' + book);
       return this.httpClient.put<any>(apiURL, book);
  }

  getBookDetailsById(bookId : string): Observable<Book> {

    return this.httpClient.get<Book>(`${this.baseApiURL}/${bookId}`);

  }

  
   deleteBook(bookId : string) : Observable<any> {

       const apiURL = `${this.baseApiURL}/${bookId}`;
       console.log('In Service : delete data :' + bookId);
       return this.httpClient.delete<Book>(`${this.baseApiURL}/${bookId}`);
  }

}
