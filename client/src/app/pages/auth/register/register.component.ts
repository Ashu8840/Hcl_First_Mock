import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../../services/auth.service";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <!-- Left Panel -->
        <div class="auth-aside">
          <div class="aside-content">
            <div class="aside-icon">🚀</div>
            <h2>Join Us Today</h2>
            <p>
              Create your free account and unlock the full potential of your
              career journey or hiring process.
            </p>
            <div class="aside-features">
              <div class="aside-feature">
                <span>🎯</span> Free forever — no hidden fees
              </div>
              <div class="aside-feature">
                <span>⚡</span> Set up in under 2 minutes
              </div>
              <div class="aside-feature">
                <span>🔒</span> Your data is safe & secure
              </div>
            </div>
          </div>
        </div>

        <!-- Form Panel -->
        <div class="auth-form-panel">
          <div class="auth-form-inner">
            <div class="auth-header">
              <h1>Create Account</h1>
              <p>Fill in your details to get started</p>
            </div>

            @if (error) {
              <div class="alert alert-error">{{ error }}</div>
            }

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label for="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  class="form-control"
                  formControlName="fullName"
                  placeholder="John Doe"
                />
              </div>
              <div class="form-group">
                <label for="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  class="form-control"
                  formControlName="email"
                  placeholder="you&#64;example.com"
                />
              </div>
              <div class="form-group">
                <label for="password">Password</label>
                <input
                  id="password"
                  type="password"
                  class="form-control"
                  formControlName="password"
                  placeholder="Min. 6 characters"
                />
                @if (
                  form.get("password")?.touched &&
                  form.get("password")?.hasError("minlength")
                ) {
                  <div class="form-error">
                    Password must be at least 6 characters
                  </div>
                }
              </div>
              <div class="form-group">
                <label>I am a</label>
                <div class="role-selector">
                  <button
                    type="button"
                    class="role-option"
                    [class.active]="form.get('role')?.value === 'Candidate'"
                    (click)="form.patchValue({ role: 'Candidate' })"
                  >
                    <span class="role-emoji">👨‍💻</span>
                    <span class="role-label">Candidate</span>
                    <span class="role-desc">Looking for jobs</span>
                  </button>
                  <button
                    type="button"
                    class="role-option"
                    [class.active]="form.get('role')?.value === 'Employer'"
                    (click)="form.patchValue({ role: 'Employer' })"
                  >
                    <span class="role-emoji">🏢</span>
                    <span class="role-label">Employer</span>
                    <span class="role-desc">Hiring talent</span>
                  </button>
                </div>
              </div>
              <button
                [disabled]="loading || form.invalid"
                class="btn btn-primary btn-lg btn-block"
                type="submit"
              >
                @if (loading) {
                  <span class="spinner-sm"></span> Creating account...
                } @else {
                  Create Account
                }
              </button>
            </form>

            <div class="auth-footer">
              <p>Already have an account? <a routerLink="/login">Sign in</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        min-height: calc(100vh - 72px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px 20px;
        background: var(--gray-50);
      }
      .auth-container {
        display: flex;
        width: 100%;
        max-width: 960px;
        background: var(--bg-card);
        border-radius: var(--radius-xl);
        overflow: hidden;
        box-shadow: var(--shadow-xl);
        border: 1px solid var(--gray-100);
      }
      .auth-aside {
        width: 420px;
        background: linear-gradient(135deg, #059669, #047857);
        padding: 60px 40px;
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
      }
      .auth-aside::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: radial-gradient(
          circle at 1px 1px,
          rgba(255, 255, 255, 0.1) 1px,
          transparent 0
        );
        background-size: 30px 30px;
      }
      .aside-content {
        position: relative;
        z-index: 1;
      }
      .aside-icon {
        font-size: 3rem;
        margin-bottom: 24px;
      }
      .auth-aside h2 {
        color: #fff;
        font-size: 1.8rem;
        font-weight: 800;
        margin-bottom: 12px;
      }
      .auth-aside p {
        color: rgba(255, 255, 255, 0.8);
        font-size: 0.95rem;
        line-height: 1.7;
        margin-bottom: 32px;
      }
      .aside-features {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .aside-feature {
        display: flex;
        align-items: center;
        gap: 10px;
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.9rem;
        font-weight: 500;
      }
      .auth-form-panel {
        flex: 1;
        padding: 48px;
        display: flex;
        align-items: center;
      }
      .auth-form-inner {
        width: 100%;
        max-width: 400px;
        margin: 0 auto;
      }
      .auth-header {
        margin-bottom: 28px;
      }
      .auth-header h1 {
        font-size: 1.75rem;
        font-weight: 800;
        margin-bottom: 6px;
      }
      .auth-header p {
        color: var(--gray-500);
        font-size: 0.95rem;
      }

      .role-selector {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .role-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 16px 12px;
        background: var(--gray-50);
        border: 2px solid var(--gray-200);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all var(--transition-fast);
        font-family: var(--font-sans);
      }
      .role-option:hover {
        border-color: var(--primary-300);
        background: var(--primary-50);
      }
      .role-option.active {
        border-color: var(--primary-500);
        background: var(--primary-50);
        box-shadow: 0 0 0 4px rgb(99 102 241 / 0.1);
      }
      .role-emoji {
        font-size: 1.5rem;
      }
      .role-label {
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--gray-800);
      }
      .role-desc {
        font-size: 0.75rem;
        color: var(--gray-500);
      }

      .btn-block {
        width: 100%;
        margin-top: 8px;
      }
      .auth-footer {
        margin-top: 28px;
        text-align: center;
      }
      .auth-footer p {
        font-size: 0.9rem;
        color: var(--gray-500);
      }
      .auth-footer a {
        color: var(--primary-600);
        font-weight: 600;
      }
      .auth-footer a:hover {
        text-decoration: underline;
      }
      .spinner-sm {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.4);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      @media (max-width: 768px) {
        .auth-aside {
          display: none;
        }
        .auth-form-panel {
          padding: 40px 28px;
        }
      }
    `,
  ],
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  error = "";

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      fullName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      role: ["Candidate", Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = "";
    this.auth.register(this.form.value).subscribe({
      next: (res) => {
        if (res.role === "Employer")
          this.router.navigate(["/employer/dashboard"]);
        else this.router.navigate(["/candidate/dashboard"]);
      },
      error: (err) => {
        this.error =
          err.error?.message || "Registration failed. Please try again.";
        this.loading = false;
      },
    });
  }
}
