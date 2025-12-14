import { Component, inject, OnInit } from '@angular/core';
import {  BookTD } from '../../../models/book';
import { RouterLink } from '@angular/router';
import { BooksTDService } from '../../../services/books-td.service';
import { ToastrService } from 'ngx-toastr';
import { MatButton } from "@angular/material/button";

@Component({
  selector: 'app-books-list-td',
  imports: [RouterLink, MatButton],
  templateUrl: './books-list-td.component.html',
  styleUrl: './books-list-td.component.css'
})
export class BooksListTDComponent implements OnInit {

  booksList : BookTD[] = [];
  booksTDService : BooksTDService = inject(BooksTDService);
  toasterService : ToastrService = inject(ToastrService);

  ngOnInit(): void {
    this.getAllBooks();
  }

  getAllBooks(){
     this.booksTDService.getAllBooks().subscribe({
        next : (books) => {
            this.booksList = books as BookTD[];
        },
        error : (error) => {}
    });

  }


}
