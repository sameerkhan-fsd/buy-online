import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { OrderService } from '../order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: any;
  totalPrice:number=0;
  data:any;
  constructor(private cart:CartService,private order:OrderService) { }

  ngOnInit(): void {
    // this.cart.getCart().subscribe((items) => {
    //   this.cartItems = items.data;
    //   this.totalPrice = this.cart.getTotalPrice();
    // });

    this.cart.getCart().subscribe((data)=>{
      console.log("the data");
      this.cartItems = data;
      this.cartItems = this.cartItems.data;
      this.totalPrice = this.cart.getTotalPrice(this.cartItems);
      console.log("total price : ",this.totalPrice)
      console.log("cart data: "+this.cartItems);
    });


    // console.log(this.cartItems.length);
    // this.cartItems.filter((element:any)=>{
    //   console.log(element.product_name);
    // })
  }

  addToCart(){

  }

  updateCart(id: number, quantity: number): void {
    this.cart.updateItemQuantity(id,quantity).subscribe();
    this.cart.getCart().subscribe((data)=>{
      console.log("the data");
      this.cartItems = data;
      this.cartItems = this.cartItems.data;
      this.totalPrice = this.cart.getTotalPrice(this.cartItems);
      console.log("total price : ",this.totalPrice);
      console.log("cart data: "+this.cartItems);
    })
  }

  calculateAmount(): void {
    this.totalPrice = 0;
    for (let item of this.cartItems) {
      const itemTotal = Number(item.price) * Number(item.quantity);
      this.totalPrice += itemTotal;
    }
  }

  removeCartItem(id: number): void {
    // this._cart.removeProduct(id);
    this.cart.removeItem(id);
  }

  // Method to clear the cart
  clearCart() {
    this.cart.clearCart();
  }

  BuyProduct(prod_data:any):any{
    console.log("testing : ",prod_data);
    var data= []
    data[0]=prod_data;
    this.cart.checkoutData = data[0];
  }

  checkout(){
    var data:any= this.cartItems;
    this.order.checkoutOrder(data).subscribe((data:any)=>{
      if(data.success == true){
        const orderId = data.product_id;
        //navigation to order success
        
      }
    });
  }

}
