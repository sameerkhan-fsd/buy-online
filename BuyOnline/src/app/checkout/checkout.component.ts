import { Component, OnInit } from '@angular/core';
import { OrderService } from '../order.service';
import { ProductapiService } from '../productapi.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../cart.service';
import { FormGroup , FormControl , Validators,NgModel } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  checkoutForm:any;
  customerInfo:any={
    customer_id : '1',
    name: 'john',
    address: 'new york',
    email: 'john@gmail.com'
  }
  currentUser: any;
  currentStep = 1;
  cardNumber:any;
  cardName: any;
  cardExpiry: string="";
  cardCode: string="";
  cartData: any;
  products: any=[];
  loading = false;
  successMessage = '';
  orderId:any;
  orders: any[] = [];
  totalAmount: number = 0;
  orderToCheckout: any = null;
  productData:any;
  quantity:any=1;
  clientSecret:any;
  stripePromise:any;
  constructor(private orderService:OrderService,private cartService:CartService,private api:ProductapiService, private route:ActivatedRoute,private http:HttpClient) { }

  ngOnInit(): void {
    console.log("cartData")
   this.productData= this.cartService.checkoutData;
   this.productData = this.productData
   console.log(this.productData);
   this.checkoutForm = new FormGroup({
    'name' : new FormControl('', [Validators.required]),
    'phone' : new FormControl('',[Validators.required]),
    'email': new FormControl('', [Validators.required, Validators.email]),
    'street' : new FormControl('', [Validators.required]),
    'landmark' : new FormControl('',[Validators.required]),
    'city' : new FormControl('', [Validators.required]),
    'state' : new FormControl('', [Validators.required]),
    'pincode' : new FormControl('', [Validators.required]),
   });
  }


  // Fetch orders
  getOrders(): void {
    this.orderService.getOrders().subscribe((data: any[]) => {
      this.orders = data;
      this.calculateTotalAmount(); // Recalculate the total amount whenever the orders change
    });
  }

  // Calculate the total amount for the checkout
  calculateTotalAmount(): void {
    console.log("working")
    this.totalAmount = this.orders.reduce((total, order) => total =+ order.price*order.quantity, 0);
  }

  submitCheckout() {

    const orderData = {
      name: this.productData[0].name,
      customer_id: this.customerInfo.customer_id,
      quantity: this.quantity,
      totalAmount: this.productData[0].price
    };

    const orderDetails = {
      formData: this.checkoutForm.value,
      orderItems: orderData,
      totalAmount: this.totalAmount
    }

    console.log(orderData);
    console.log("form data :",this.checkoutForm)

    console.log("order details",orderDetails);

    this.orderService.placeOrder(orderDetails)

    // this.loading = true;
    // setTimeout(() => {
    //   this._cart
    //     .submitCheckout(this.currentUser.user_id, this.cartData)
    //     .subscribe(
    //       (res: any) => {
    //         console.log(res);
    //         this.loading = false;
    //         this.orderId = res.orderId;
    //         this.products = res.products;
    //         this.currentStep = 4;
    //         this._cart.clearCart();
    //       },
    //       (err) => {
    //         console.log(err);
    //         this.loading = false;
    //       }
    //     );
    // }, 750);
    // if (this.orderToCheckout) {
    //   this.orderService.checkoutOrder(this.orderToCheckout.id).subscribe((response) => {
    //     alert('Order successfully checked out!');
    //     this.getOrders(); // Refresh the orders list after checkout
    //   }, (error) => {
    //     alert('Error during checkout. Please try again.');
    //     console.error('Error during checkout:', error);
    //   });
    // }
  }

  getProgressPrecent() {
    return (this.currentStep / 4) * 100;
  }

  submitBilling(): void {
    this.nextStep();
  }


  submitPayment(): void {
    this.nextStep();
  }

  canPaymentSubmit(): boolean {
    return this.cardNumber && this.cardName && this.cardExpiry && this.cardCode
      ? true
      : false;
  }

  nextStep(): void {
    this.currentStep += 1;
    localStorage.setItem('checkoutStep', this.currentStep.toString());
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep -= 1;
      localStorage.setItem('checkoutStep', this.currentStep.toString());
    }
  }

  makePayment():void {
    const amount = 5000; // $50.00

    this.http.post<any>('http://localhost:3000/api/create-payment-intent', { amount })
      .subscribe(async (res) => {
        this.clientSecret = res.clientSecret;
        const stripe = await this.stripePromise;

        const result = await stripe!.confirmCardPayment(this.clientSecret, {
          payment_method: {
            card: {
              // Stripe Elements OR pass an existing card
            },
            billing_details: {
              name: 'Test User'
            }
          }
        });

        if (result.error) {
          alert('Payment failed: ' + result.error.message);
        } else {
          alert('Payment successful!');
        }
      });
  }



}
