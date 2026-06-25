import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DetailPageComponent } from './detail-page/detail-page.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { OrderHistotyComponent } from './order-histoty/order-histoty.component';
import { CartComponent } from './cart/cart.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ProductsListComponent } from './admin/products-list/products-list.component';
import { ProfileComponent } from './profile/profile.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';

const routes: Routes = [
  { path : "",
    component : HomeComponent
  },
  {
    path : "product/:id",
    component : DetailPageComponent
  },
  {
    path : "checkout",
    component : CheckoutComponent
  },
  {
    path : "orderhistory",
    component : OrderHistotyComponent
  },
  {
    path : "cart",
    component : CartComponent
  },
  {
    path : "signup",
    component : RegisterComponent
  },
  {
    path : "login",
    component : LoginComponent
  },
  {
    path : "profile",
    component : ProfileComponent
  },
  {
    path: "dashboard",
    component : DashboardComponent
  },
  {
    path: "Admin",
    component : ProductsListComponent
  },
  {
    path:"order-success",
    component : PaymentSuccessComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
