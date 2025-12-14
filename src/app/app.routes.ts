import { Routes } from '@angular/router';
import { EmployeeComponent } from './components/employee/employee.component';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { BooksListComponent } from './components/books/books-list/books-list.component';
import { AddEditBooksComponent } from './components/books/add-edit-books/add-edit-books.component';
import { AddEditBooksTDComponent } from './components/books/add-edit-books-td/add-edit-books-td.component';
import { BooksListTDComponent } from './components/books/books-list-td/books-list-td.component';
import { PProductslistComponent } from './components/p-products/p-productslist/p-productslist.component';
import { AddEditPProductComponent } from './components/p-products/add-edit-p-product/add-edit-p-product.component';

export const routes: Routes = [
    {path :"", redirectTo: "employees", pathMatch: "full"},
    {path :"employees", component : EmployeeComponent },
    {path : "products", component : ProductsListComponent }, // Placeholder for Products component}
    {path : "books", component : BooksListComponent },    
    {path : "books", children:[ 
        {path : "new" , component : AddEditBooksComponent },
        {path : "edit/:id" , component : AddEditBooksComponent}      
      ] },

      {path : "booksTD", component : BooksListTDComponent },
      {path : "booksTD", children:[       
         {path : "NewTD" , component : AddEditBooksTDComponent },
        {path : "EditTD/:id" , component : AddEditBooksTDComponent}
      ] },

       {path : "p-products", component : PProductslistComponent },
      {path : "p-products", children:[       
         {path : "new" , component : AddEditPProductComponent },
        {path : "edit/:id" , component : AddEditPProductComponent}
      ] }
];
