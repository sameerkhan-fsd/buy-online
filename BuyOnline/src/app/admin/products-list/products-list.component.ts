import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ProductapiService } from 'src/app/productapi.service';
import { FormControl,NgModel, Form,Validators,FormGroup } from '@angular/forms';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css'],
})
export class ProductsListComponent implements OnInit {

  products: any;
  product:any;

  form:any =new FormGroup({
      'name' : new FormControl('', [Validators.required]),
      'desc' : new FormControl('',[Validators.required]),
      'price' : new FormControl('',[Validators.required]),
      'category' : new FormControl('', [Validators.required]),
      'stock' : new FormControl('', [Validators.required]),
      'img_url': new FormControl(null),
     });
     selectedFile:any;

  constructor(private adminService:AdminService,private productlist:ProductapiService) { }

  ngOnInit(): void {
    this.productlist.getProductapi().subscribe((data)=>{
      this.products=data
      this.products = this.products.data
    })
    // this.loadProducts();
    if (this.product) {
      this.form.patchValue({
        name: this.product.name,
        desc: this.product.Description,
        price: this.product.price,
        category: this.product.category,
        stock: this.product.stock
        // Note: file input cannot be pre-filled due to browser security
      });
    }
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.form.patchValue({
        'img_url': file
      });
      this.form.get('img_url')?.updateValueAndValidity();
    }
  }
  

  loadProducts(): void {
    this.productlist.getProductapi().subscribe((data)=>{
      this.products=data
      this.products = this.products.data
    })
    // this.adminService.getProducts().subscribe(
    //   (data) => {
    //     this.products = data;
    //     this.products = this.products.data
    //   },
    //   (error) => {
    //     console.error('Error loading products', error);
    //   }
    // );
  }

  createProduct(){
  const formData = new FormData();
  formData.append('name', this.form.get('name')?.value);
  formData.append('desc', this.form.get('desc')?.value);
  formData.append('price', this.form.get('price')?.value);
  formData.append('category', this.form.get('category')?.value);
  formData.append('stock', this.form.get('stock')?.value);
  
  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }

  // Now send formData via HTTP request to your backend
    console.log('create form', this.form.value);
    return this.adminService.addProduct(this.form.value);
  }

  deleteProduct(id:any){
    console.log(id)
  }

  editProduct(){
    console.log(this.form.value);
  }

}
