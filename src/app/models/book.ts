export interface Book{
 id : number,
 title : string,
 totalPages : number
 price : Price,
 authors : Author[]
 isPublished : boolean,
 publishedDate : Date
 

}

export interface Price{
    id : number,
    currencyCode : string,
    bookPrice : number
}

export interface Author{
    id : number,
    name : string,
    address : string
}


export interface BookTD {
  id: number;
  title: string;
  totalPages: number;
  currencyCode: string;
  bookPrice: number;
  author: string;
  isPublished : boolean;
  publishedDate : Date
}


export interface CurrencyCodes {
  value: string;
  viewValue: string;
}