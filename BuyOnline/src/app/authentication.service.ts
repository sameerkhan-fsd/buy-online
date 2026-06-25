import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(private http:HttpClient) { }

  apiUrl:any;

  // Register method
  register(username: string, email: string, password: string): Observable<any> {
    return this.http.post<any>(`http://localhost:8000/api/v1/auth/register`, { username, email, password });
  }

  // Login method
  login(email: string, password: string): Observable<any> {
    console.log("service file is working :");
    return this.http.post<any>(`http://localhost:8000/api/v1/auth/login`, { email, password });
  }

  // Store the auth token in localStorage after successful login
  storeToken(token: string): void {
    localStorage.setItem('auth_token', token);  // Save token to localStorage
  }

  // Check if the user is logged in (token exists in localStorage)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');  // Return true if token exists, false otherwise
  }

  // Get the auth token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Log out the user (remove token from localStorage)
  logout(): void {
    localStorage.removeItem('auth_token');
  }

  // Get the user's cart using the token (Authorization)
  // getCart(): Observable<any> {
  //   const headers = this.createAuthHeaders();
  //   return this.http.get(`http://localhost:8000/cart/`, { headers });
  // }

  // Get the user's order history using the token (Authorization)
  // getOrders(): Observable<any> {
  //   const headers = this.createAuthHeaders();
  //   return this.http.get(`http://localhost:8000/orders`, { headers });
  // }

  // Get the user's profile using the token (Authorization)
  getProfile(): Observable<any> {
    const headers = this.createAuthHeaders();
    let id = localStorage.getItem('auth_token');
    console.log(id);
    return this.http.get(`http://localhost:8000/profile/${id}`);
  }

  // Helper function to create Authorization header with token
  private createAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`  // Attach the JWT token as Authorization header
    });
  }

}
