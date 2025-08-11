import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private islogedin=false;
  constructor(){}
  login(email:string,password:string):boolean{
    if(email==='admin@gmail.com'&& password==='admin'){
    
      this.islogedin=true;
    localStorage.setItem('logedin','yes is logedin')
    return true; }

  else{
    this.islogedin=false;
    localStorage.setItem('logedin','false')
    return false

  }

  }

  //logout fun
  logout():void{
        this.islogedin=false;
        localStorage.removeItem('logedin');


  }
  // is logedin
  ChekLogedIn():boolean{
    return this.islogedin|| localStorage.getItem('logedin')==='yes is logedin';
  }
 
}
