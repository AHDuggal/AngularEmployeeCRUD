import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { BookTD } from '../../../models/book';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../services/books.service';
import { consumerMarkDirty } from '@angular/core/primitives/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BooksTDService } from '../../../services/books-td.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-edit-books-td',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './add-edit-books-td.component.html',
  styleUrl: './add-edit-books-td.component.css'
})
export class AddEditBooksTDComponent implements OnInit{

  book : BookTD = { id:0 } as BookTD;
  booksService : BooksTDService = inject(BooksTDService);
  bookId : string | null = null;

  router : Router = inject(Router);
  activateRoute : ActivatedRoute = inject(ActivatedRoute);
  toasterService : ToastrService = inject(ToastrService);

  @ViewChild('myBookForm') myBookForm? : NgForm; 

  

  constructor(){}

  ngOnInit(): void {
    this.bookId = this.activateRoute.snapshot.paramMap.get('id');
    this.getBooksDetailsById();    
  }


  getBooksDetailsById(){

    if(this.bookId != null){      
      this.booksService.getBookDetailsById(this.bookId).subscribe({
        next : (book) => {
          this.book = book;
        },
        error : (error) =>{
          console.log('error : fetching data ' + error);
        }        
      });
    }

  }

  onSubmit(myBookForm : NgForm){
    if(this.myBookForm?.valid){
      if(myBookForm.value.id){
          this.editBookDetails();
      }
      else{
      }
          this.AddNewBook();
      }
  }


    AddNewBook(){

      this.booksService.AddBookFromTD(this.book).subscribe({
      next : (book) =>{          
          this.toasterService.success('New Book added sucessfully.',' New Book');
          this.router.navigate(['/booksTD']);                  
      },
      error : (error) =>{          
           this.toasterService.error('Couldn\'t add new book info.','Add Book');
      }
    });

    }

    editBookDetails(){
      
        this.booksService.EditBookDetailsFromTD(this.book).subscribe({
      next : (res) =>{
          console.log(`book details edited sucessfully : ${res}`);
           this.toasterService.success('Book information updated sucessfully.',' Update Book');        
           this.router.navigate(['/booksTD']);     
      },
      error : (error) =>{
          console.log(`error updating the book details`);
          this.toasterService.error('Couldn\'t update book info.','Update Book');
      }
    });

    }

        
      
}
