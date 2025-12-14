import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Book } from '../../../models/book';
import { MatButtonModule} from '@angular/material/button';
import { BooksService } from '../../../services/books.service';
import { ToastrService } from 'ngx-toastr';
import { consumerMarkDirty } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-books-list',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css'
})
export class BooksListComponent implements OnInit {

  booksList : Book[] = [];
  booksService : BooksService =  inject(BooksService);
  toasterService : ToastrService = inject(ToastrService);

  ngOnInit(): void {

    this.setFormData();
    this.getAllBooks();
  }

  setFormData(): void{
    const book : Book = {id :0, title:'', totalPages :0, price :{id :0 ,currencyCode : 'USD', bookPrice :30}, authors :[{id :0, name :'', address :''}], isPublished:true, publishedDate: new Date()  };
    this.booksList.push(book);
  }

  getAllBooks(){
      this.booksService.getAllBooks().subscribe({
        next : (books) => {
          this.booksList = books;
          // this.toasterService.success('Books data fetched sucessfully.', 'Books List');
        },

        error : (error)=>{       
          
          this.toasterService.error('Could not load books data', 'Books List');

        }

      });
  }

  deleteBook(book :Book){
    if(confirm(`Are you sure to delete the book and its details? Book Id : ${book.id} and Book title : ${book.title}`)){
      console.log('User choosed to delete');
      if(book != null && book.id != 0)
          this.booksService.deleteBook(book.id.toString()).subscribe({
            next : (result) => {
                this.toasterService.success(`Book : ${book.title} and its details deleted successfully.`)
            },
            error : (error) =>{
              this.toasterService.info('Could not perform delete operation.')
            }
        });



    }else{
      console.log('User choosed not to delete');
    }
  }


}