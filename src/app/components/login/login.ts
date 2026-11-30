import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {



// constructor(private router:Router){}

// formgroup(form:NgForm){
//   if(form.invalid){
//     return;
//   }
//   alert("Login Successful");
//   this.router.navigate(['/'])
// }



// -------------------------------------

constructor(private router:Router,private authservice:AuthService){}

fgroup = new FormGroup({
  email:new FormControl("",[Validators.required,Validators.email]),
  password:new FormControl("",Validators.required)
});


show(){
  if(this.fgroup.invalid){
    alert("please fill the details")
  }

  const email = this.fgroup.controls.email.value ?? ''
  const password = this.fgroup.controls.password.value ?? ''

  // ----------------
  // const savedemail = localStorage.getItem('email')
  // const savedpassword = localStorage.getItem('password')



  // if(email === savedemail && password === savedpassword ){
  //   alert("login successful")
  //   this.router.navigate(['/'])
  // }
  // else{
  //   alert("wrong username / password")
  // }
// --------------------

// Call AuthService

    const success =
      this.authservice.login(
        email,
        password
      );


    if (success) {

      alert('Login successful');

      // Go to Home page

      this.router.navigate(['/']);

    }

    else {

      alert('Wrong email or password');

    }




  // console.log(this.fgroup)
  // console.log(this.fgroup.value)
  // console.log(this.fgroup.controls['username'].value)

}




















}
