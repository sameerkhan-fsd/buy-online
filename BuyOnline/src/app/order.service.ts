import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = '/api/orders';  // Change to your API URL

  constructor(private http:HttpClient) { }

  // Fetch all orders
  getOrders(){
    const headers = this.createAuthHeaders();
    // return this.http.get(`http://localhost:8000/orders`, { headers });
    return this.http.get<any>(`http://localhost:8000/api/v1/getOrder`);
  }

  // Checkout the order (mark it as completed)
  checkoutOrder(orderId: number){
    return this.http.post<any>("http://localhost:8000/api/v1/order", { order_id: orderId });
  }


  placeOrder(order: any) {
    return this.http.post<any>("http://localhost:8000/api/v1/order", order).subscribe(
      (response) => {
        console.log(order);
        console.log('Item added:', response);
      },
      (error) => {
        console.error('Error adding item:', error);
      }
    );;
  }

  // Helper function to create Authorization header with token
  private createAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`  // Attach the JWT token as Authorization header
    });
  }
  
}
