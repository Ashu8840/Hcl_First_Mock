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
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <!-- Left Panel -->
        <div class="auth-aside">
          <div class="aside-content">
            <div class="aside-icon">💼</div>
            <h2>Welcome Back</h2>
            <p>
              Sign in to access your dashboard, track applications, and manage
              your career journey.
            </p>
            <div class="aside-features">
              <div class="aside-feature">
                <span>✨</span> Track all your applications
              </div>
              <div class="aside-feature">
                <span>📊</span> View real-time status updates
              </div>
              <div class="aside-feature">
                <span>🚀</span> Connect with top employers
              </div>
            </div>
          </div>
        </div>

        <!-- Form Panel -->
        <div class="auth-form-panel">
          <div class="auth-form-inner">
            <div class="auth-header">
              <h1>Sign In</h1>
              <p>Enter your credentials to continue</p>
            </div>

            @if (error) {
              <div class="alert alert-error">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                {{ error }}
              </div>
            }

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label for="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  class="form-control"
                  formControlName="email"
                  placeholder="you&#64;example.com"
                  autocomplete="email"
                />
              </div>
              <div class="form-group">
                <label for="password">Password</label>
                <input
                  id="password"
                  type="password"
                  class="form-control"
                  formControlName="password"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                />
              </div>
              <button
                [disabled]="loading || form.invalid"
                class="btn btn-primary btn-lg btn-block"
                type="submit"
              >
                @if (loading) {
                  <span class="spinner-sm"></span> Signing in...
                } @else {
                  Sign In
                }
              </button>
            </form>

            <div class="auth-footer">
              <p>
                Don't have an account?
                <a routerLink="/register">Create one for free</a>
              </p>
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
        background: linear-gradient(
          135deg,
          var(--primary-600),
          var(--primary-800)
        );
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
        padding: 60px 48px;
        display: flex;
        align-items: center;
      }
      .auth-form-inner {
        width: 100%;
        max-width: 400px;
        margin: 0 auto;
      }
      .auth-header {
        margin-bottom: 32px;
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
export class LoginComponent {
  form: FormGroup;
  loading = false;
  error = "";

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = "";
    this.auth.login(this.form.value).subscribe({
      next: (res) => {
        if (res.role === "Admin") this.router.navigate(["/admin/dashboard"]);
        else if (res.role === "Employer")
          this.router.navigate(["/employer/dashboard"]);
        else this.router.navigate(["/candidate/dashboard"]);
      },
      error: (err) => {
        this.error =
          err.error?.message || "Invalid credentials. Please try again.";
        this.loading = false;
      },
    });
  }
}
