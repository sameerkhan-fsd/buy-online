import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';
import { OrderService } from '../order.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm:FormGroup|any;
  cart:any;
  orders:any;
  errorMessage:any;
  constructor(private cartService:CartService,private orderService:OrderService ,private authService:AuthenticationService,private router:Router) {
    this.loginForm = new FormGroup({
      username : new FormControl('',[Validators.required]),
      email: new FormControl('', [Validators.required]),
      password : new FormControl('',[Validators.required, Validators.minLength(8)])
    })
   }

  ngOnInit(): void {
  }

  onLogin() {
    console.log("login form started working :");
    console.log("form data are",this.loginForm.value);
    const { email, password } = this.loginForm.value;
    console.log("password: ",email);
      this.authService.login(email, password).subscribe(
        (response) => {
          console.log('Login successful', response);


          // Store the token in localStorage
        this.authService.storeToken(response.userId);
        
        // Immediately fetch the user's cart and orders after login
        this.loadUserData();

        // Redirect to another page after login
        this.router.navigate(['/']);  // Redirect to home or dashboard



          // Redirect to dashboard or home page after successful login
          // this.router.navigate(['/dashboard']);
        },
        (error) => {
          console.error('Login failed', error);
        }
      );
    if (this.loginForm.valid) {
      
    }
  }


  // Load cart and order data
  loadUserData(): void {
    this.cartService.getCart().subscribe(
      (cartResponse) => {
        this.cart = cartResponse;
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
