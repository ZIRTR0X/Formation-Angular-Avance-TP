import { Component, input, output } from '@angular/core';
import { LoginForm } from './login.form';
import { FormSubmittedEvent, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login-form',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule
  ],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  readonly loginForm = input.required<LoginForm>();
  readonly formSubmitted = output<FormSubmittedEvent>();
}
