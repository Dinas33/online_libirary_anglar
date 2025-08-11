import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators,FormGroupName } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../service/auth-service';

@Component({
  selector: 'app-login',
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm!:FormGroup;
  //buid form in constructor
  constructor(
    private fb:FormBuilder,
    private authService:AuthService,
    private router:Router
  ){
    this.loginForm = this.fb.group({
      email:["",[Validators.required,Validators.email]],
      password:['',[Validators.required]]
    });

  }
   LoginUser(){
    if(this.loginForm.valid){
      const{email,password}=this.loginForm.value;
      if(this.authService.login(email,password)){
        this.router.navigate(['/home']);

      } else{
        alert('passward or email is not correct');
      }


    } else{
      this.loginForm.markAllAsTouched() // for  error message 
    }
    




   }

}
