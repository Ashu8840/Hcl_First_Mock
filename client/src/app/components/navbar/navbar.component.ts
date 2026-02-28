import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar" [class.scrolled]="scrolled">
      <div class="nav-inner">
        <!-- Brand -->
        <a routerLink="/" class="nav-brand">
          <span class="brand-icon">💼</span>
          <span class="brand-text"
            >JobPortal<span class="brand-accent">Pro</span></span
          >
        </a>

        <!-- Mobile Toggle -->
        <button
          class="mobile-toggle"
          (click)="menuOpen = !menuOpen"
          [class.active]="menuOpen"
        >
          <span></span><span></span><span></span>
        </button>

        <!-- Nav Links -->
        <div class="nav-menu" [class.open]="menuOpen">
          <div class="nav-links">
            <a
              routerLink="/"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: true }"
              (click)="menuOpen = false"
              >Home</a
            >
            <a
              routerLink="/jobs"
              routerLinkActive="active"
              (click)="menuOpen = false"
              >Browse Jobs</a
            >

            @if (!auth.isLoggedIn) {
              <div class="nav-auth">
                <a
                  routerLink="/login"
                  class="btn-nav-ghost"
                  (click)="menuOpen = false"
                  >Sign In</a
                >
                <a
                  routerLink="/register"
                  class="btn-nav-primary"
                  (click)="menuOpen = false"
                  >Get Started</a
                >
              </div>
            }

            @if (auth.role === "Candidate") {
              <a
                routerLink="/candidate/dashboard"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Dashboard</a
              >
              <a
                routerLink="/candidate/applications"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Applications</a
              >
              <a
                routerLink="/candidate/resumes"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Resumes</a
              >
            }

            @if (auth.role === "Employer") {
              <a
                routerLink="/employer/dashboard"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Dashboard</a
              >
              <a
                routerLink="/employer/my-jobs"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >My Jobs</a
              >
              <a
                routerLink="/employer/post-job"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Post Job</a
              >
              <a
                routerLink="/employer/applicants"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Applicants</a
              >
            }

            @if (auth.role === "Admin") {
              <a
                routerLink="/admin/dashboard"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Dashboard</a
              >
              <a
                routerLink="/admin/users"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Users</a
              >
              <a
                routerLink="/admin/jobs"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Jobs</a
              >
              <a
                routerLink="/admin/applications"
                routerLinkActive="active"
                (click)="menuOpen = false"
                >Applications</a
              >
            }
          </div>

          @if (auth.isLoggedIn) {
            <div class="nav-user">
              <div class="user-info">
                <div class="user-avatar">
                  {{ auth.currentUser?.fullName?.charAt(0)?.toUpperCase() }}
                </div>
                <div class="user-meta">
                  <span class="user-name">{{
                    auth.currentUser?.fullName
                  }}</span>
                  <span
                    class="user-role badge"
                    [ngClass]="'badge-' + auth.role?.toLowerCase()"
                    >{{ auth.role }}</span
                  >
                </div>
              </div>
              <button
                class="btn-logout"
                (click)="auth.logout(); menuOpen = false"
                title="Sign Out"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          }
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        position: sticky;
        top: 0;
        z-index: 1000;
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        transition: all var(--transition-base);
      }
      .navbar.scrolled {
        box-shadow: 0 4px 20px rgb(0 0 0 / 0.06);
      }
      .nav-inner {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px;
        height: 72px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .nav-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        flex-shrink: 0;
      }
      .brand-icon {
        font-size: 1.6rem;
      }
      .brand-text {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--gray-900);
        letter-spacing: -0.02em;
      }
      .brand-accent {
        background: linear-gradient(
          135deg,
          var(--primary-600),
          var(--accent-500)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .nav-menu {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        justify-content: space-between;
        margin-left: 40px;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .nav-links a {
        padding: 8px 16px;
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--gray-600);
        border-radius: var(--radius-sm);
        transition: all var(--transition-fast);
        white-space: nowrap;
      }
      .nav-links a:hover {
        color: var(--primary-600);
        background: var(--primary-50);
      }
      .nav-links a.active {
        color: var(--primary-700);
        background: var(--primary-50);
        font-weight: 600;
      }
      .nav-auth {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: 8px;
      }
      .btn-nav-ghost {
        padding: 8px 20px;
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--gray-700);
        border-radius: var(--radius-sm);
        transition: all var(--transition-fast);
      }
      .btn-nav-ghost:hover {
        background: var(--gray-100);
      }
      .btn-nav-primary {
        padding: 8px 24px;
        font-size: 0.9rem;
        font-weight: 600;
        color: #fff;
        background: linear-gradient(
          135deg,
          var(--primary-600),
          var(--primary-700)
        );
        border-radius: var(--radius-sm);
        box-shadow: 0 2px 8px rgb(79 70 229 / 0.3);
        transition: all var(--transition-base);
      }
      .btn-nav-primary:hover {
        box-shadow: 0 4px 16px rgb(79 70 229 / 0.4);
        transform: translateY(-1px);
      }
      .nav-user {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-left: auto;
      }
      .user-info {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .user-avatar {
        width: 38px;
        height: 38px;
        border-radius: var(--radius-full);
        background: linear-gradient(
          135deg,
          var(--primary-500),
          var(--accent-500)
        );
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.95rem;
      }
      .user-meta {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .user-name {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--gray-800);
        line-height: 1.2;
      }
      .user-role {
        font-size: 0.65rem;
        padding: 1px 8px;
        width: fit-content;
      }
      .btn-logout {
        width: 38px;
        height: 38px;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--gray-500);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all var(--transition-fast);
      }
      .btn-logout:hover {
        background: var(--danger-50);
        color: var(--danger-500);
      }

      /* Mobile Toggle */
      .mobile-toggle {
        display: none;
        flex-direction: column;
        gap: 5px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
      }
      .mobile-toggle span {
        width: 22px;
        height: 2px;
        background: var(--gray-700);
        border-radius: 2px;
        transition: all var(--transition-fast);
      }
      .mobile-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      .mobile-toggle.active span:nth-child(2) {
        opacity: 0;
      }
      .mobile-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
      }

      @media (max-width: 900px) {
        .mobile-toggle {
          display: flex;
        }
        .nav-menu {
          position: fixed;
          top: 72px;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          flex-direction: column;
          align-items: stretch;
          padding: 24px;
          margin-left: 0;
          gap: 20px;
          transform: translateX(100%);
          transition: transform var(--transition-base);
          overflow-y: auto;
        }
        .nav-menu.open {
          transform: translateX(0);
        }
        .nav-links {
          flex-direction: column;
          gap: 4px;
        }
        .nav-links a {
          padding: 12px 16px;
          font-size: 1rem;
        }
        .nav-auth {
          flex-direction: column;
          margin-left: 0;
          margin-top: 8px;
        }
        .btn-nav-primary,
        .btn-nav-ghost {
          text-align: center;
          padding: 12px 24px;
        }
        .nav-user {
          margin-left: 0;
          padding-top: 16px;
          border-top: 1px solid var(--gray-200);
        }
      }
    `,
  ],
})
export class NavbarComponent {
  menuOpen = false;
  scrolled = false;

  constructor(public auth: AuthService) {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", () => {
        this.scrolled = window.scrollY > 10;
      });
    }
  }
}
