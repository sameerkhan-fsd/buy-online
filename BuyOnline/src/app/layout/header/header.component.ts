import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(private cartService:CartService) { }

  cartItems:any;

  ngOnInit(): void {

    this.cartService.getCart().subscribe((data)=>{
      console.log("the data");
      this.cartItems = data;
      this.cartItems = this.cartItems.data;
      console.log("cart data: "+this.cartItems.length);
    });
  }

}
