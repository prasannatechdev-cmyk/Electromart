import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormControlName, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-signup',
  standalone:true,
  imports: [RouterLink,FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  constructor(private router:Router){}

  sform = new FormGroup({
  username: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z0-9_]+$/)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).*$/)
    ]),

    cpassword: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ])
})


showform(){


  if(this.sform.pristine){
      alert("please fill the details")
  }
  else{
      alert("signup successful")  
      this.router.navigate(['/login'])
  }


// Check password and confirm password
  if(this.sform.value.password!== this.sform.value.cpassword){
    alert("password do not match")
  }
  
  const username = this.sform.value.username;
  const email = this.sform.value.email;
  const password = this.sform.value.password;

  // Save user details
  localStorage.setItem('username',username ?? '')
  localStorage.setItem('email', email ?? '');
  localStorage.setItem('password', password ?? '');


  // User is not logged in yet
  localStorage.removeItem('isLoggedIn');

  
  // alert("signup successful")  
  // this.router.navigate(['/login'])

  

}


// -------------------------------------------

//   constructor(private router:Router){}
// sform = new FormGroup({

//     username: new FormControl('', [
//       Validators.required,
//       Validators.minLength(3),
//       Validators.pattern(/^[a-zA-Z0-9_]+$/)
//     ]),

//     email: new FormControl('', [
//       Validators.required,
//       Validators.email
//     ]),

//     password: new FormControl('', [
//       Validators.required,
//       Validators.minLength(8),
//       Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).*$/)
//     ]),

//     cpassword: new FormControl('', [
//       Validators.required,
//       Validators.minLength(8)
//     ])

//   });


//   showform() {

//     // Mark all fields as touched
//     if (this.sform.invalid) {

//       this.sform.markAllAsTouched();

//       alert('Please correct the errors');

//       return;
//     }


//     // Check password and confirm password
//     if (this.sform.value.password !== this.sform.value.cpassword) {

//       alert('Passwords do not match');

//       return;
//     }


//     const username = this.sform.value.username;
//     const email = this.sform.value.email;
//     const password = this.sform.value.password;


//     localStorage.setItem('username', username ?? '');
//     localStorage.setItem('email', email ?? '');
//     localStorage.setItem('password', password ?? '');


//     alert('Signup successful');
//       this.router.navigate(['/login'])


//   }






}
