import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

// Check whether user is logged in
  isLoggedIn(): boolean {

    // return localStorage.getItem('isLoggedIn') === 'true';

      return localStorage.getItem('loggedInUser') !== null;


  }


  // Get logged-in user's username
  getUsername(): string {

    return localStorage.getItem('username') ?? '';

  }

// Get logged-in user's email
  getEmail(): string {

    return localStorage.getItem('email') ?? '';

  }

   // Login
  login(email: string, password: string): boolean {

    const savedEmail =
      localStorage.getItem('email');

    const savedPassword =
      localStorage.getItem('password');


    if (
      email === savedEmail &&
      password === savedPassword
    ) {

      localStorage.setItem(
        'isLoggedIn',
        'true'
      );

      return true;
   }


    return false;

  }


  // Logout
  logout(): void {

    localStorage.removeItem('isLoggedIn');

  }




}
