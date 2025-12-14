import { NgIfContext } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { PProduct } from '../../../models/p-product';
import { PproductService } from '../../../services/pproduct.service';

@Component({
  selector: 'app-p-productslist',
  imports: [RouterLink],
  templateUrl: './p-productslist.component.html',
  styleUrl: './p-productslist.component.css'
})
export class PProductslistComponent implements OnInit {

 productsList : PProduct[] = [];
  productsService : PproductService = inject(PproductService);

  ngOnInit(): void {     
    this.getProductsList();
  }

  getProductsList(){
    this.productsService.getProducts().subscribe({
      next: (products) => {
        this.productsList = products;
        console.log('Products fetched successfully:', products);
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      }
    });  
  }


}
