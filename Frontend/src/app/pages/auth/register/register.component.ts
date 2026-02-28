import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <h2>Create Account</h2>
          <p>Join JobPortal — free forever</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="form-group">
            <label>Full Name</label>
            <input
              type="text"
              formControlName="fullName"
              placeholder="John Doe"
              [class.error]="isInvalid('fullName')"
            />
            <span class="err-msg" *ngIf="isInvalid('fullName')">Full name required</span>
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input
              type="email"
              formControlName="email"
              placeholder="you@example.com"
              [class.error]="isInvalid('email')"
            />
            <span class="err-msg" *ngIf="isInvalid('email')">Valid email required</span>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input
              type="password"
              formControlName="password"
              placeholder="Min. 6 characters"
              [class.error]="isInvalid('password')"
            />
            <span class="err-msg" *ngIf="isInvalid('password')">Min 6 characters required</span>
          </div>
          <div class="form-group">
            <label>Account Type</label>
            <div class="role-options">
              <label class="role-opt" [class.selected]="form.get('role')?.value === 'Candidate'">
                <input type="radio" formControlName="role" value="Candidate" />
                <span class="role-label">Candidate</span>
                <span class="role-desc">Find & apply to jobs</span>
              </label>
              <label class="role-opt" [class.selected]="form.get('role')?.value === 'Employer'">
                <input type="radio" formControlName="role" value="Employer" />
                <span class="role-label">Employer</span>
                <span class="role-desc">Post jobs & hire talent</span>
              </label>
            </div>
            <span class="err-msg" *ngIf="form.get('role')?.invalid && form.get('role')?.touched"
              >Please select a role</span
            >
          </div>
          <div class="alert-error" *ngIf="error">{{ error }}</div>
          <button type="submit" class="btn-submit" [disabled]="loading">
            {{ loading ? 'Creating Account...' : 'Create Account' }}
          </button>
        </form>
        <p class="auth-footer">Already have an account? <a routerLink="/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        min-height: calc(100vh - 60px);
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8f9fa;
        padding: 24px;
      }
      .auth-card {
        background: #fff;
        border: 1px solid #e0e0e0;
        width: 100%;
        max-width: 480px;
        padding: 48px 40px;
      }
      .auth-header {
        margin-bottom: 32px;
      }
      .auth-header h2 {
        font-size: 28px;
        font-weight: 800;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .auth-header p {
        color: #888;
        font-size: 14px;
        margin: 0;
      }
      .form-group {
        margin-bottom: 20px;
      }
      label {
        display: block;
        font-size: 13px;
        font-weight: 600;
        color: #333;
        margin-bottom: 6px;
        text-transform: uppercase;
        letter-spacing: 0.4px;
      }
      input[type='text'],
      input[type='email'],
      input[type='password'] {
        width: 100%;
        padding: 11px 14px;
        border: 1px solid #ddd;
        font-size: 15px;
        outline: none;
        box-sizing: border-box;
        border-radius: 0;
      }
      input:focus {
        border-color: #1a1a2e;
      }
      input.error {
        border-color: #e74c3c;
      }
      .role-options {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .role-opt {
        border: 1px solid #ddd;
        padding: 14px;
        cursor: pointer;
        display: block;
      }
      .role-opt.selected {
        border: 2px solid #1a1a2e;
        background: #f8f9fa;
      }
      .role-opt input {
        display: none;
      }
      .role-label {
        display: block;
        font-size: 15px;
        font-weight: 700;
        color: #1a1a2e;
      }
      .role-desc {
        display: block;
        font-size: 12px;
        color: #888;
        margin-top: 2px;
      }
      .err-msg {
        font-size: 12px;
        color: #e74c3c;
        margin-top: 4px;
        display: block;
      }
      .alert-error {
        background: #fff0f0;
        border: 1px solid #e74c3c;
        color: #c0392b;
        padding: 10px 14px;
        font-size: 14px;
        margin-bottom: 16px;
      }
      .btn-submit {
        width: 100%;
        background: #1a1a2e;
        color: #fff;
        border: none;
        padding: 13px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-submit:hover:not(:disabled) {
        background: #2c2c54;
      }
      .btn-submit:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .auth-footer {
        text-align: center;
        margin-top: 24px;
        font-size: 14px;
        color: #666;
      }
      .auth-footer a {
        color: #1a1a2e;
        font-weight: 700;
        text-decoration: none;
      }
    `,
  ],
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', Validators.required],
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c?.invalid && c?.touched);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.register(this.form.value).subscribe({
      next: (res) => {
        if (res.role === 'Employer') this.router.navigate(['/employer/dashboard']);
        else this.router.navigate(['/candidate/dashboard']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed.';
        this.loading = false;
      },
    });
  }
}
