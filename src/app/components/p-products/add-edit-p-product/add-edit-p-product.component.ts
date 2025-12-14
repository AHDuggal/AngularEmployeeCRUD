import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PProduct, PProductImage } from '../../../models/p-product';
import { PproductService } from '../../../services/pproduct.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-edit-p-product',
  imports: [ReactiveFormsModule, CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './add-edit-p-product.component.html',
  styleUrl: './add-edit-p-product.component.css'
})
export class AddEditPProductComponent implements OnInit {

  productForm : FormGroup = new FormGroup({});    
  fb : FormBuilder = inject(FormBuilder);  
 // @ViewChild('popUpModal') popUpModal : ElementRef | undefined;
  addEditProduct : PProduct = {} as PProduct;
  
  productsService : PproductService = inject(PproductService);
  toasterService : ToastrService = inject(ToastrService);

  router : Router = inject(Router);
  activateRoute : ActivatedRoute = inject(ActivatedRoute);
  disableDelete : boolean = true;

  selectedPicture : string = '';
  file: File | null = null;
  formData : FormData = new FormData(); // this object we use to send picture or file to server.

  productId : string | null = null;

   selectedImagesArray: string[] = [];
  selectedFileArray: File[] = [];

  ngOnInit(): void {
    this.initializeForm() ;
    this.productId = this.activateRoute.snapshot.paramMap.get('id');
    if(this.productId)
        this.getProductDetailsById();         
  }

  initializeForm(): void{
        this.productForm = this.fb.group({
          id: [0],
          productName: ['' , [Validators.required]], 
          description : ['', [Validators.required]],       
          picture: ['' , [Validators.required]], 
          pictureFileName: ['' , [Validators.required]], 
          pictureContentType: ['' , [Validators.required]],

          imagesFormGroupsArray :  this.fb.array([])
        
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
          console.log('Base64 String if form control :', base64String);
          const mimetype = this.file?.type;
          this.productForm.patchValue({
           picture: base64String          
          });
          this.selectedPicture = base64String;          
        };
        reader.readAsDataURL(this.file);
      }
    }    

    onMoreFileSelected(event: any) {        
      
        for(let i=0; i< event.target.files.length; i++){          
          this.file = event.target.files[i];
           const reader = new FileReader();
        reader.onload = () =>  {
          const base64String = (reader.result as string).split(',')[1];
          const mimetype = this.file?.type;
        //  this.productForm.patchValue({
        //   picture: base64String          
        //  });
          this.selectedImagesArray.push(base64String);
        };
        reader.readAsDataURL(event.target.files[i]);
        }
        console.log('Selected multiple files:', this.selectedImagesArray);
    }

  onSubmit(){
    
    if(this.productForm.valid ){
      this.addEditProduct = this.productForm.value;     
      if(this.addEditProduct.id && this.addEditProduct.id > 0){        
          this.EditProduct(this.addEditProduct);
          console.log('Editing product with ID:', this.addEditProduct.id);        
      }else{
        // Create new product logic here
        console.log('Creating new product' , this.addEditProduct);
        this.createProduct(this.addEditProduct);
      }    
    }
  }

   EditProduct( product: PProduct) {
        this.setFormData(product);
        this.productsService.editProduct(product.id, this.formData).subscribe({
          next: (response) => {
            console.log('Product edited successfully:', response); 
            this.toasterService.success('Product edited successfully!', 'Edite Product');
              this.router.navigate(['/p-products']);
           
          },
          error: (error) => { 
            console.error('Error editing product data:', error);            
          }
        });  
      }
               
    setFormData(product : PProduct){  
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
                  
      }                
      this.formData.append('pictureFileName', product.pictureFileName); //this.productForm.get('pictureFileName')?.value
      this.formData.append('pictureContentType', product.pictureContentType ); //this.productForm.get('pictureContentType')?.value

      this.setProductImagesInFormData();

       // here append the productImages as well
       if(this.productId != null || this.productId != undefined){
        this.formData.append('productImages', JSON.stringify(this.productImages));        
              console.log('Appending productImages to FormData:', this.productImages);
       }    
    }

    setProductImagesInFormData(){
      this.imagesFormGroupsArray.controls.forEach((imageGroup, index) => {
        const fileName = imageGroup.get('fileName')?.value;
        this.formData.append(`files`, this.selectedFileArray[index], this.selectedFileArray[index].name);
      });
    }
    createProduct(product: PProduct) {  
         this.setFormData(product);
          // Append other fields as necessary
          console.log('Form data prepared for submission:', this.formData);
         this.productsService.createProduct(this.formData).subscribe({
            next: (product) => {
              console.log('Product created successfully:', product);                
              this.toasterService.success('Product created successfully!', 'Create Product');
              this.router.navigate(['/p-products']);
            },
            error: (error) => {
              console.error('Error creating product:', error);
            }
          });     
      }
                
     productImages : PProductImage[] = [];     

      getProductDetailsById(){   

       if(this.productId != null){      
      this.productsService.getProductDetailsById(this.productId).subscribe({
        next : (productToEdit) => {         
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
                this.productImages = productToEdit.productImages || [];
                if(this.productImages.length > 0){
                  this.productImages.forEach(img => {
                    img.imageEditStatus = 'existing';
                  });
                }
                console.log('Load time : productImages are :' + this.productImages)

                this.productImages.forEach(img => {
                  this.imagesFormGroupsArray.push(this.createImageFormGroup(img.fileName, img.id));
                  this.selectedImagesArray.push(img.imageUrl);  
                  this.selectedFileArray.push(new File([], img.fileName)); // Placeholder, actual file not available
                });

                
                ///console.log(this.verifyImageHead(this._imageUrls[0]));
         }
      },
        error : (error: string) =>{
          console.log('error : fetching data ' + error);
          this.toasterService.error('Book\'s data couldn\'t loaded.','Edit Book');
        }        
      }); // end of subscribe
    }        
  }
  
 get imagesFormGroupsArray(): FormArray {
    return this.productForm.get('imagesFormGroupsArray') as FormArray;
  }

  createImageFormGroup(fileName: string = '', id : number = 0): FormGroup {
    return this.fb.group({
      id : [id],      
      fileName : [fileName, Validators.required],     
    });
  }

  addImageFormGroup(): void {
    this.imagesFormGroupsArray.push(this.createImageFormGroup());
    this.selectedImagesArray.push('');
  }

  deleteImage(index: number): void {
            
    const imageFormGroup = this.imagesFormGroupsArray.at(index) as FormGroup;
    if(imageFormGroup.get('id')?.value > 0){        
    const existingImage = this.productImages.find(img => img.id === imageFormGroup.get('id')?.value);
    const imgIndex = this.productImages.findIndex(img => img.fileName === imageFormGroup.get('fileName')?.value && img.id != 0);  
        if (existingImage) {          
          //existingImage.imageEditStatus = 'deleted';
          this.productImages.splice(imgIndex, 1);
        }
      }else if(imageFormGroup.get('id')?.value == 0){
        if(imageFormGroup.get('fileName')?.value){
            const imgIndex = this.productImages.findIndex(img => img.fileName === imageFormGroup.get('fileName')?.value && img.id == 0);  
           this.productImages.splice(imgIndex, 1);
          }else{
            console.log('No matching image found to delete from productImages array for new image.');
          }
        }

    this.imagesFormGroupsArray.removeAt(index);
    this.selectedImagesArray.splice(index, 1);
    this.selectedFileArray.splice(index, 1);
  }

  textChanged(event: any, index: number): void {
    const textValue = event.target.value;
    console.log('Text changed at index', index, ':', textValue);
    const imageControl = this.imagesFormGroupsArray.at(index) as FormGroup;
    //imageControl.patchValue({ text: textValue });
  }

  onFileSelected1(event: any, index: number): void {
    const file = event.target.files[0];
    if (file) {
      const imageControl = this.imagesFormGroupsArray.at(index) as FormGroup;      
      imageControl.patchValue({ fileName: file.name });
      this.selectedFileArray[index] = file;
      if(imageControl.get('id')?.value == 0){
        this.productImages.push({
          id: 0,
          pProductId: 0,
          fileName: file.name,
          filePath: '',
          imageUrl: '',
          imageEditStatus: 'new'
        });
      }else if(imageControl.get('id')?.value > 0){
        const existingImage = this.productImages.find(img => img.id === imageControl.get('id')?.value);
        if (existingImage) {
          existingImage.fileName = file.name;
          existingImage.imageEditStatus = 'updated';
        }
      }

      // Optionally, display a preview of the selected image
      const reader = new FileReader();
      reader.onload = () => {
         const base64String = (reader.result as string).split(',')[1];
         console.log('Base64 String of array form control :', base64String);       
        this.selectedImagesArray[index] = base64String;
        console.log('Selected picture at index', index, ':', this.selectedImagesArray[index]);
      };
      reader.readAsDataURL(file); 
    }
  }

 


}






