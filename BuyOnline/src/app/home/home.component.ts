import { Component, OnInit } from '@angular/core';
import { ProductapiService } from '../productapi.service';
import { Router, RouterModule } from '@angular/router';
import { AuthenticationService } from '../authentication.service';
import { CartService } from '../cart.service';
import { OrderService } from '../order.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private api:ProductapiService,private cartService:CartService ,private orderService:OrderService,private router:Router, private authService:AuthenticationService) { }

  productsList:any;
  check:any;
  searchText:any;
  cart:any;
  orders:any;
  errorMessage:any;
  ngOnInit(): void {
    this.api.getProductapi().subscribe((data)=>{
      console.log(data);
      this.productsList=data;
      this.productsList = this.productsList.data;
      this.check = this.productsList[0];
      console.log(this.check);
      console.log(this.productsList);
      console.log(this.products);
    });

    // Fetch cart and orders data after user logs in
    if (this.authService.isLoggedIn()) {
      this.loadUserData();
    }

  }
  products:any = [
    {
      "id":1,
      "name": "OPPO F21s Pro 5G",
      "price": 245.67,
      "description": "OPPO F21s Pro 5G is a powerful device with a RAM extension feature, that offers brilliant operational speed to users.",
      "ratings": 4.5,
      "images": [
        {
          "image": "assets/images/products/1.jpg"
        },
        {
          "image": "assets/images/products/2.jpg"
        }
      ],
      "category": "Mobile Phones",
      "seller": "Amazon",
      "stock": 5
    },
    {
      "id":2,
      "name": "WRISTIO HD, Bluetooth Calling Smart Watch",
      "price": 150.32,
      "description": "Minix watches are exclusively designed to fulfill the advanced tech needs of today’s generation.",
      "ratings": 3.5,
      "images": [
        {
          "image": "assets/images/products/2.jpg"
        }
      ],
      "category": "Accessories",
      "seller": "Flipkart",
      "stock": 9
    },
    {
      "id":3,
      "name": "Dell Inspiron 3511 Laptop",
      "price": 440.57,
      "description": "Dell Inspiron 3511 11th Generation Intel Core i5-1135G7 Processor (8MB Cache, up to 4.2 GHz);Operating System: Windows 10 Home Single Language, English",
      "ratings": 2,
      "images": [
        {
          "image": "assets/images/products/3.jpg"
        }
      ],
      "category": "Laptops",
      "seller": "Ebay",
      "stock": 9
    },
    {
      "id":4,
      "name": "Lenovo IdeaPad Slim 3 Laptop",
      "price": 250.45,
      "description": "Lenovo IdeaPad Slim 311th Gen Intel Core i5-1135G7 | Speed: 2.4 GHz (Base) - 4.2 GHz (Max) | 4 Cores | 8 Threads | 8 MB Cache",
      "ratings": 4,
      "images": [
        {
          "image": "assets/images/products/6.jpg"
        }
      ],
      "category": "Laptops",
      "seller": "Ebay",
      "stock": 9
    },
    {
      "id":5,
      "name": "ASUS VivoBook 15 Laptop",
      "price": 767.32,
      "description": "ASUS VivoBook 15 15.6-inch (39.62 cm) HD, Dual Core Intel Celeron N4020, Thin and Light Laptop (4GB RAM/256GB SSD/Integrated Graphics/Windows 11 Home/Transparent Silver/1.8 Kg), X515MA-BR011W",
      "ratings": 5,
      "images": [
        {
          "image": "assets/images/products/7.jpg"
        }
      ],
      "category": "Laptops",
      "seller": "Ebay",
      "stock": 9
    },
    {
      "id":6,
      "name": "PTron Newly Launched Tangent Sports, 60Hrs Playtime",
      "price": 15.46,
      "description": "Gigantic 60 + Hours of music playtime on a single charge; BT5.2 Wireless headphones with ENC (Environmental Noise Cancellation) Technology to enhance your voice quality over the voice calls",
      "ratings": 5,
      "images": [
        {
          "image": "assets/images/products/4.jpg"
        }
      ],
      "category": "Headphones",
      "seller": "Amazon",
      "stock": 4
    },
    {
      "id":7,
      "name": "Campus Men's Maxico Running Shoes",
      "price": 10.12,
      "description": "The high raised back cover with extra padding.",
      "ratings": 3,
      "images": [
        {
          "image": "assets/images/products/5.jpg"
        }
      ],
      "category": "Sports",
      "seller": "Ebay",
      "stock": 6
    }
  ]

  prod_id:any

  selectProduct(prod_data:any):any{
    this.prod_id = prod_data;
    console.log("this is product data"+this.prod_id);
    this.router.navigateByUrl(`product/${this.prod_id}`);
  }

  // Load cart and order data
  loadUserData(): void {
    this.cartService.getCart().subscribe(
      (cartResponse) => {
        this.cart = cartResponse;
        console.log("load response",this.cart)
      },
      (error) => {
        console.error('Failed to load cart', error);
        this.errorMessage = 'Could not load cart data';
      }
    );

    this.orderService.getOrders().subscribe(
      (ordersResponse) => {
        this.orders = ordersResponse.orders;
      },
      (error) => {
        console.error('Failed to load orders', error);
        this.errorMessage = 'Could not load order data';
      }
    );
  }

}
