import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http:HttpClient) { }


  // Fetch Products
  getProducts(){
    return this.http.get<any>(`http://localhost:8000/api/v1/products`);
  }

  addProduct(data:any){
    return this.http.post<any>(`http://localhost:8000/api/v1/addproduct`,data).subscribe(
      (response) => {
        console.log('Item added:', response);
      }
    )
  }

  // Fetch Orders
  getOrders() {
    return this.http.get<any>(`/orders`);
  }

  // Fetch Users
  getUsers() {
    return this.http.get<any>(`/users`);
  }
}
