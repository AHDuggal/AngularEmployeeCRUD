import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { Product  } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { consumerMarkDirty } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-products-list',
  imports: [ReactiveFormsModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit {

  productForm : FormGroup = new FormGroup({});    
  fb : FormBuilder = inject(FormBuilder);
  
  @ViewChild('popUpModal') popUpModal : ElementRef | undefined;

  addEditProduct : Product = {} as Product;
  productsList : Product[] = [];
  productsService : ProductsService = inject(ProductsService);

  selectedPicture : string = '';
  file: File | null = null;

  ngOnInit(): void {
     this.setFormState();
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



  setFormState(){
    this.productForm = this.fb.group({
      id: [0],
      productName: ['' , [Validators.required]], 
      description : ['', [Validators.required]],       
      picture: ['' , [Validators.required]], 
      pictureFileName: ['' , [Validators.required]], 
      pictureContentType: ['' , [Validators.required]]
     
  }); 
  } 

   onSubmit(){
    
    if(this.productForm.valid ){

      this.addEditProduct = this.productForm.value;     

      if(this.addEditProduct.id && this.addEditProduct.id > 0){        
          this.EditProduct(this.addEditProduct);
          console.log('Editing product with ID:', this.addEditProduct.id);        
      }else{
        // Create new employee logic here
        console.log('Creating new product' , this.addEditProduct);
        this.createProduct(this.addEditProduct);
      }    
    }
  }

  EditProduct( product: Product) {
      this.setFormData(product);
      this.productsService.editProduct(product.id, this.formData).subscribe({
        next: (response) => {
          console.log('Product edited successfully:', response); 
          this.closePopUpModal();
          //this.getProductsList();
        },
        error: (error) => { 
          console.error('Error editing product data:', error);
          this.openPopUpModal(product.id);
        }
      });  
    }
  
  onFileSelected(event: any) {
     this.file = event.target.files[0];
    if (this.file) { 
      this.productForm.patchValue({
        pictureFileName: this.file.name,
        pictureContentType: this.file.type 
      });
      const reader = new FileReader();
      reader.onload = () =>  {
        const base64String = (reader.result as string).split(',')[1];
        const mimetype = this.file?.type;
        this.productForm.patchValue({
         picture: base64String          
        });
        this.selectedPicture = base64String;
        
      };
      reader.readAsDataURL(this.file);
    }
  }

  formData : FormData = new FormData();

  setFormData(product : Product){

    this.formData = new FormData();
    console.log("id value :" +this.productForm.get('id')?.value);
    if(product.id != 0)
    this.formData.append('id', this.productForm.get('id')?.value);  
    this.formData.append('productName', product.productName);
    this.formData.append('description', product.description);
    if(this.file){
      this.formData.append('imageFile', this.file as Blob, this.file?.name);
      console.log('Appending selected file to FormData:', this.file as Blob);
    }       
    else{    
       const byteCharacters = atob(product.picture);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      } 
      const byteArray = new Uint8Array(byteNumbers);
      const productImageBlob = new Blob([byteArray], { type: product.pictureContentType }); 
      const imageFile = new File([productImageBlob], product.pictureFileName, { type: product.pictureContentType });
      this.formData.append('imageFile', imageFile, product.pictureFileName);

      
      //const newImageBlob = new Blob([product.picture], { type: 'image/jpeg' });

      //console.log('Appending image file to FormData:',newImageBlob);  
      //this.formData.append('imageFile', newImageBlob, product.pictureFileName);
    }                
    this.formData.append('pictureFileName', product.pictureFileName); //this.productForm.get('pictureFileName')?.value
    this.formData.append('pictureContentType', product.pictureContentType ); //this.productForm.get('pictureContentType')?.value

  }

  createProduct(product: Product) {

       this.setFormData(product);
        // Append other fields as necessary
        console.log('Form data prepared for submission:', this.formData);
       this.productsService.createProduct(this.formData).subscribe({
          next: (product) => {
            console.log('Product created successfully:', product);  
            this.closePopUpModal();
            //this.getProductsList();
          },
          error: (error) => {
            console.error('Error creating product:', error);
          }
        });     
    }
    
  
    openEditEmployeeModal(productId: number) {
      const productToEdit = this.productsList.find(p => p.id === productId);
      if (productToEdit) {
        this.productForm.patchValue({
          id: productToEdit.id,
          productName: productToEdit.productName,
          description: productToEdit.description,
          picture : productToEdit. picture,
          pictureFileName: productToEdit.pictureFileName,
          pictureContentType: productToEdit.pictureContentType,        
        });      
        this.selectedPicture = productToEdit.picture;
      }    
    }
              
   openPopUpModal (id :number = 0) {
    if(id > 0){
      this.openEditEmployeeModal(id);
    }   
    if (this.popUpModal) {
      this.popUpModal.nativeElement.style.display = "block";
      }
    }

  closePopUpModal () {
   
    if (this.popUpModal) {
      this.popUpModal.nativeElement.style.display = "none";
      this.productForm.reset();
      this.setFormState();
      this.selectedPicture = '';
      }
    }
  
}



