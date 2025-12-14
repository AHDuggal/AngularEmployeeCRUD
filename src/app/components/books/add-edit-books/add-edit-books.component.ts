import { Component, inject, OnInit } from '@angular/core';

import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {FormControl, Validators, ReactiveFormsModule, FormGroup, FormArray} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { provideNativeDateAdapter } from '@angular/material/core';
import { JsonPipe, NgForOf } from '@angular/common';


import { Book, CurrencyCodes } from '../../../models/book';
import { BooksService } from '../../../services/books.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-add-edit-books',
  imports: [MatFormFieldModule, MatIconModule, MatInputModule, MatButtonModule,
    MatSelectModule, MatDatepickerModule,
    MatSlideToggleModule, ReactiveFormsModule, JsonPipe, NgForOf],
  providers :[provideNativeDateAdapter()],
  templateUrl: './add-edit-books.component.html',
  styleUrl: './add-edit-books.component.css'
})
export class AddEditBooksComponent implements OnInit {

  booksService : BooksService =  inject(BooksService);
  toasterService : ToastrService = inject(ToastrService);

  router : Router = inject(Router);
  activateRoute : ActivatedRoute = inject(ActivatedRoute);
  
  public bookFormGroup! : FormGroup;
 
  bookId : string | null = null;
    

  cCodes: CurrencyCodes[] = [
    {value: 'USD-0', viewValue: 'USD'},
    {value: 'PKR-1', viewValue: 'PKR'},
    {value: 'GBP-2', viewValue: 'GBP'},
  ];

  constructor(){}

  public get authors() {
    return <FormArray>this.bookFormGroup.get('authors') // because get('') method returns the formControl or FormGroup of type abstractcontrol  
  }

  ngOnInit(): void {

    this.InitializeForm();
    this.bookId = this.activateRoute.snapshot.paramMap.get('id');

    if(this.bookId)
        this.getBooksDetailsById();     
  }


  private InitializeForm() : void {

    this.bookFormGroup = new FormGroup({
       id : new FormControl( 0 ,  [Validators.required] ),
        title : new FormControl('', [Validators.required, Validators.minLength(5)]),
        totalPages : new FormControl('', [Validators.required, Validators.min(5)]),
        isPublished : new FormControl(false, [Validators.required]),
        publishedDate : new FormControl(null, [Validators.required]),

     price : new FormGroup({
          currencyCode : new FormControl('', [Validators.required, Validators.minLength(3) ]),
          bookPrice : new FormControl('', [Validators.required, Validators.min(10), Validators.max(50) ])
       }),

      authors : new FormArray( [])
    }); 
  }
  private createAuthor() : FormGroup
  {
    return new FormGroup({ 
      id : new FormControl(0,[Validators.required]),
      name : new FormControl('', [Validators.required]), 
      address : new FormControl('', [Validators.required]) 
    });
  }
  addAuthors(){
    if(this.authors.length == 0)
       this.disableDelete = true;
      else
        this.disableDelete = false;
    this.authors.push(this.createAuthor());
    
  }
  disableDelete : boolean = false;
  RemoveAuthor(index : number){
    this.authors.removeAt(index);
    if(this.authors.length ==1)
       this.disableDelete = true;
  }

  getBooksDetailsById(){   

       if(this.bookId != null){      
      this.booksService.getBookDetailsById(this.bookId).subscribe({
        next : (book) => {
         
            console.log(book);
            //this.toasterService.success('Book data fetched successfully', 'Edit Book');
          this.bookFormGroup.patchValue( { id : book.id,  title : book.title, totalPages : book.totalPages,
             publishedDate : book.publishedDate, isPublished : book.isPublished, 
             price :{ bookPrice : book.price.bookPrice, currencyCode : book.price.currencyCode } });

             this.patchAuthorsData(book);          
        },
        error : (error) =>{
          console.log('error : fetching data ' + error);
          this.toasterService.error('Book\'s data couldn\'t loaded.','Edit Book');
        }        
      }); // end of subscribe
    }    
  }

  patchAuthorsData(book : Book){
            
    //let formGroup : FormGroup | undefined = undefined;
    //this.authors.removeAt(0);
    console.log(book.authors);
    if(book.authors != null && book.authors?.length > 0){
      for(let i =0; i < book.authors.length; i++){

        const  formGroup   = new FormGroup({ 
            id : new FormControl(book.authors[i].id),
            name : new FormControl(book.authors[i].name),
            address : new FormControl(book.authors[i].address),        
            
        });          
          this.authors.push(formGroup);     
      }
    }   
  }
  
   onSubmit(){
    if(this.bookFormGroup?.valid){
      if(this.bookFormGroup.value.id != 0){
        this.editBookDetails();
      }
      else{
          this.AddNewBook();
      }
        
      }
  }

    AddNewBook(){

      this.booksService.AddNewBook(this.bookFormGroup.value).subscribe({
      next : (book) =>{          
          this.toasterService.success('New Book added sucessfully.',' New Book');
          this.router.navigate(['/books']);                  
      },
      error : (error) =>{          
           this.toasterService.error('Couldn\'t add new book info.','Add Book');
      }
    });

    }      

    editBookDetails(){
      
        this.booksService.editBookDetails(this.bookFormGroup.value).subscribe({
      next : (res) =>{
          console.log(`book details edited sucessfully : ${res}`);
           this.toasterService.success('Book information updated sucessfully.',' Update Book');        
           this.router.navigate(['/books']);     
      },
      error : (error) =>{
          console.log(`error updating the book details`);
          this.toasterService.error('Couldn\'t update book info.','Update Book');
      }
    });

    }
  
  
  
  


  emailFormControl = new FormControl('', [Validators.required, Validators.minLength(10) ]);

}
