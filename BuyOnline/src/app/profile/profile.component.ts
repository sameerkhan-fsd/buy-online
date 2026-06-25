import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user = [
    {
      key: 'fullName',
      label: 'Full name',
      value: '',
      type: 'text',
    },
    {
      key: 'email',
      label: 'Email address',
      value: '',
      type: 'email',
    },
    {
      key: 'password',
      label: 'Password',
      value: '',
      type: 'password',
    },
    {
      key: 'confirmPassword',
      label: 'Confirm password',
      value: '',
      type: 'password',
    },
  ];
  userId = null;
  alertMessage = '';
  alertType = '';
  alertVisible = false;
  loading = false;
  errorMessage:any;
  profile:any;

  constructor(private authService: AuthenticationService) { }

  ngOnInit(): void {
    // const { user_id, fname, email } = this._token.getUser();
    // this.userId = user_id;
    // this.user[0].value = fname;
    // this.user[1].value = email;
    // console.log(this.user);
    // Check if user is logged in and then fetch their profile data
    if (this.authService.isLoggedIn()) {
      this.loadProfile();
    } else {
      this.errorMessage = 'You are not logged in.';
    }
  }

  // Method to load the user profile
  loadProfile(): void {
    this.authService.getProfile().subscribe(
      (profileResponse) => {
        console.log(profileResponse.profile);
        this.profile = profileResponse.profile;  // Store profile data
      },
      (error) => {
        console.error('Failed to load profile', error);
        this.errorMessage = 'Could not load profile data';
      }
    );
  }

  canUpdate(): boolean {
    return this.user.filter((field) => field.value.length > 0).length !== 4
      ? true
      : false;
  }

  // Submit data to be updated
  onSubmit(): void {
    this.alertVisible = false;
    // if (this.user[2].value !== this.user[3].value) {
    //   this.alertType = 'error';
    //   this.alertMessage = 'Passwords do not match';
    //   this.alertVisible = true;
    // } else {
    //   this.loading = true;
    //   this._api
    //     .putTypeRequest(`users/${this.userId}`, {
    //       fullName: this.user[0].value,
    //       email: this.user[1].value,
    //       password: this.user[2].value,
    //     })
    //     .subscribe(
    //       (res: any) => {
    //         console.log(res);
    //         this.alertMessage = res.message;
    //         this.alertType = 'success';
    //         this.alertVisible = true;
    //         this.loading = false;
    //         const oldDetails = this._token.getUser();
    //         this._token.setUser({
    //           ...oldDetails,
    //           fname: this.user[0].value,
    //           email: this.user[1].value,
    //         });
    //         this.user[2].value = '';
    //         this.user[3].value = '';
    //         // window.location.reload();
    //       },
    //       (err: any) => {
    //         console.log(err);
    //         this.alertMessage = err.error.message;
    //         this.alertVisible = true;
    //         this.alertType = 'error';
    //         this.loading = false;
    //       }
    //     );
    // }
  }

}
