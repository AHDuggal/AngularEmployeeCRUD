export interface PProduct {
  id: number
  productName: string
  description: string
  picture: string // Base64 encoded string
  pictureFileName: string
  pictureContentType: string
  productImages? : PProductImage[] // Array of image URLs
}

export interface PProductImage {
  id: number;
  pProductId: number;
  fileName: string;
  filePath: string;
  imageUrl: string;  
  imageEditStatus: string; // e.g 'new', 'existing', 'updated', 'deleted'
}





