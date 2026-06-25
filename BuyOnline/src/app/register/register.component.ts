import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { FormControl, FormGroup ,Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  username: string = '';
  email: string = '';
  password: string = '';

  registerForm : FormGroup;

  constructor(private authService:AuthenticationService) {
    // Initialize the form
    this.registerForm = new FormGroup({
      username: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
   }

  

  ngOnInit(): void {
  }
  
  onRegister() {
    console.log(this.registerForm.value);

    this.username = this.registerForm.value.username;
    this.email = this.registerForm.value.email;
    this.password = this.registerForm.value.password;

    console.log("username: ",this.username);
    if (this.username && this.email && this.password) {
      this.authService.register(this.username, this.email, this.password).subscribe(
        (response: any) => {
          console.log('Registration successful', response);
          // You can redirect to login page or display a success message here
        },
        (error: any) => {
          console.error('Registration failed', error);
          // Handle error (e.g., display an error message)
        }
      );
    }
  }

}
