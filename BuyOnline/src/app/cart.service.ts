import { HttpClient , HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ProductapiService } from './productapi.service';
import { Router } from '@angular/router';


export interface CartItem {
  product_id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: CartItem[] = [{
    product_id : 1,
    name : 'sample product',
    price : 200,
    quantity : 1
  }];
  apiData:any;
  addData:any|object;
  checkoutData:any;
  private cartSubject = new BehaviorSubject<CartItem[]>(this.cart);

  constructor(private http:HttpClient, private productService:ProductapiService,private router:Router) { }


  // Get the cart observable to subscribe to
  getCart() {
    // this.apiData = this.http.get("https://localhost:8000/cart/view");
    // this.cart.push(this.apiData)
    // return this.cartSubject.asObservable();
    // return this.http.get("http://localhost:8000/cart/view");
    const headers = this.createAuthHeaders();
    const id = localStorage.getItem('auth_token');
    return this.http.get(`http://localhost:8000/cart/view/${id}`);
  }

  // itemSource = new BehaviorSubject([]);
  // currentItems = this.itemSource.asObservable();

  // Add item to the cart
  addItem(data: any) {
    this.addData = data[0];
    this.addData.name = data.product_name;
    this.addData.price = parseFloat(data.price);
    console.log(this.addData);
    const headers = this.createAuthHeaders();
    console.log(headers)
    return this.http.post("http://localhost:8000/cart/add",this.addData, { headers })
    .subscribe(
      (response) => {
        console.log(this.addData);
        console.log('Item added:', response);
      },
      (error) => {
        console.error('Error adding item:', error);
      }
    );
    // ;
    // const existingItemIndex = this.cart.findIndex(
    //   (cartItem) => cartItem.product_id === item.product_id
    // );

    // if (existingItemIndex > -1) {
    //   this.cart[existingItemIndex].quantity += item.quantity;
    // } else {
    //   this.cart.push(item);
    // }
    // this.cart.push(item);

    // this.cartSubject.next(this.cart);
    // return this.cart;
  }

  updateItemQuantity(id: number, quantity: number){
    return this.http.put(`http://localhost:8000/cart/update/${id}`, { quantity });
  }

  removeItemFromCart(id: number){
    return this.http.delete(`http://localhost:8000/cart/${id}`);
  }

  // Remove item from the cart
  removeItem(productId: number) {
    this.cart = this.cart.filter((item) => item.product_id !== productId);
    this.cartSubject.next(this.cart);
  }

  // Clear the cart
  clearCart() {
    this.cart = [];
    this.cartSubject.next(this.cart);
  }
  totalAmount:number=0;

  // Get the total price of the cart
  getTotalPrice(cartItems:any): number {
    this.totalAmount;
    for (let item of cartItems) {
      const itemTotal = Number(item.price);
     this.totalAmount += itemTotal;
    }
    return this.totalAmount
  }

  // Helper function to create Authorization header with token
    private createAuthHeaders(): HttpHeaders {
      const token = localStorage.getItem('auth_token');
      return new HttpHeaders({
        Authorization: `Bearer ${token}`  // Attach the JWT token as Authorization header
      });
    }
  
}
