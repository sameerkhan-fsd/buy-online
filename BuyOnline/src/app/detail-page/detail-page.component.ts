import { Component, OnInit } from '@angular/core';
import { ProductapiService } from '../productapi.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartItem, CartService } from '../cart.service';

@Component({
  selector: 'app-detail-page',
  templateUrl: './detail-page.component.html',
  styleUrls: ['./detail-page.component.css']
})
export class DetailPageComponent implements OnInit {

  constructor(private api:ProductapiService,private route:ActivatedRoute,private routing:Router,private cartService:CartService) { }

  product:any;
  productObj:any|object = [{
    'product_name' : '',
    'price' : 0,
    'quantity' : 1
  }]
  ngOnInit(): void {
    this.route.params.subscribe((data)=>{
      const id:string = data['id'];
      console.log(data);
      this.api.getProductById(id).subscribe((data:any)=>{ 
        this.product = data.data[0];
        console.log(this.product);
      });
    })
  }

  BuyProduct(prod_data:any):any{
    console.log("testing : ",prod_data);
    var data= [{}]
    data[0]=prod_data;
    this.cartService.checkoutData = data;
  }

  // Example method to add a product to the cart
  addProductToCart(productData:any) {
    console.log("this is product data: "+productData.name);
    var name = productData.name;
    this.productObj[0].product_name = name;
    this.productObj.price = productData.price;
    // console.log(this.productObj);
    console.log(this.cartService.addItem(this.productObj));
  }

}
