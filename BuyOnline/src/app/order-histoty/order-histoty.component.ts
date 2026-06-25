import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-histoty',
  templateUrl: './order-histoty.component.html',
  styleUrls: ['./order-histoty.component.css']
})
export class OrderHistotyComponent implements OnInit {

  listOfData: any[] = [
    {
      key: '1',
      name: 'John Brown',
      age: 32,
      address: 'New York No. 1 Lake Park',
    },
    {
      key: '2',
      name: 'Jim Green',
      age: 42,
      address: 'London No. 1 Lake Park',
    },
    {
      key: '3',
      name: 'Joe Black',
      age: 32,
      address: 'Sidney No. 1 Lake Park',
    },
  ];
  user: any;
  orders: any[] = [];
  error = '';

  constructor() { }

  ngOnInit(): void {
  }
  

}
