import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="auth-shell">
      <div class="auth-card">
        <h1>Welcome back</h1>
        <p>Sign in to browse premium inventory and manage your wishlist.</p>
        <form class="auth-form" [formGroup]="loginForm" (ngSubmit)="submit()">
          <input formControlName="email" placeholder="Email" />
          <input formControlName="password" placeholder="Password" type="password" />
          <button type="submit">Login</button>
        </form>
      </div>
    </section>
  `,
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);

  readonly loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit(): void {
    if (this.loginForm.valid) {
      console.log('Login submitted', this.loginForm.value);
    }
  }
}
