import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.css']
})
export class ProductPageComponent implements OnInit {

  id:any;
  product: any;
  quantity:any;
  showcaseImages: any[] = [];
  loading = false;

  constructor() { }

  ngOnInit(): void {
  }

  addToCart(): void {
    // this._cart.addProduct({
    //   id: this.id,
    //   price: this.product.price,
    //   quantity: this.quantity,
    //   image: this.product.image,
    //   title: this.product.title,
    //   maxQuantity: this.product.quantity,
    // });
  }

}
