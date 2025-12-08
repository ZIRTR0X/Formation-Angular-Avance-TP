import { Component, inject } from '@angular/core';
import { LoginFormComponent } from '../../ressources/login-form/login-form.component';
import { LoginForm } from '../../ressources/login-form/login.form';
import { AuthService } from '../../ressources/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    LoginFormComponent
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  readonly loginForm: LoginForm = new LoginForm();
  readonly authService = inject(AuthService)

  signIn(): void {
    const email = this.loginForm.controls['email'].value;
    const password = this.loginForm.controls['password'].value;
    this.authService.signIn(email, password);
  }
}
