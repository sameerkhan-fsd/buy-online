import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor() { }

  totalSales:any = 100000;
  totalOrders:any = 1500;
  totalProducts:any = 250;
  totalUsers:any
  ngOnInit(): void {
    // this.adminService.getDashboardStats().subscribe(data => {
    //   this.stats = data;
    // });
  }

}
