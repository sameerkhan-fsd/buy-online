import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductapiService {

  constructor(private http:HttpClient) { }
  getProductapi(){
    return this.http.get("http://localhost:8000/api/v1/products");
  }

  getProductById(id:any){
    return this.http.get("http://localhost:8000/api/v1/product/"+id);
  }
}
