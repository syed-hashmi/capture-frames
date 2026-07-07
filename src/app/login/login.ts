import { Component, OnInit } from '@angular/core';
import { LoginService } from '../services/login-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {

  public loginForm!: FormGroup;
  private loginPayload!: LoginModel;

  private loginService: LoginService;
  constructor(loginService: LoginService,
      private router: Router
  ) {
    this.loginService = loginService;
  }
  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.loginForm = new FormGroup(
      {
        userName: new FormControl(null, Validators.required),
        password: new FormControl(null, Validators.required)

      }
    )

  }


  login() {
    this.callLoginService();
  }

  callLoginService() {
    this.createLoginPayload();
    this.loginService.login(this.loginPayload).subscribe({
      next: (data: boolean) => {
        console.log(`is login successful ${data}`);
      },
      error: (err: Error) => {
        
        localStorage.setItem("loggedIn", JSON.stringify(true));
        this.router.navigate(["/home"])
        console.log(err)
      }
    })
  }

  createLoginPayload() {
    
    this.loginPayload = this.loginForm.value;
  }

}

