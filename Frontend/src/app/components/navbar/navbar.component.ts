import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a routerLink="/" class="brand">JobPortal</a>
        <div class="nav-links">
          <a routerLink="/jobs" routerLinkActive="active">Browse Jobs</a>
          <ng-container *ngIf="auth.isLoggedIn; else guestLinks">
            <!-- Candidate -->
            <ng-container *ngIf="auth.role === 'Candidate'">
              <a routerLink="/candidate/dashboard" routerLinkActive="active">Dashboard</a>
              <a routerLink="/candidate/applications" routerLinkActive="active">My Applications</a>
              <a routerLink="/candidate/resumes" routerLinkActive="active">Resumes</a>
            </ng-container>
            <!-- Employer -->
            <ng-container *ngIf="auth.role === 'Employer'">
              <a routerLink="/employer/dashboard" routerLinkActive="active">Dashboard</a>
              <a routerLink="/employer/jobs" routerLinkActive="active">My Jobs</a>
              <a routerLink="/employer/jobs/new" routerLinkActive="active">Post Job</a>
            </ng-container>
            <!-- Admin -->
            <ng-container *ngIf="auth.role === 'Admin'">
              <a routerLink="/admin/dashboard" routerLinkActive="active">Dashboard</a>
              <a routerLink="/admin/users" routerLinkActive="active">Users</a>
              <a routerLink="/admin/jobs" routerLinkActive="active">Jobs</a>
              <a routerLink="/admin/applications" routerLinkActive="active">Applications</a>
            </ng-container>
            <div class="nav-user">
              <span class="user-name">{{ auth.currentUser?.fullName }}</span>
              <span class="role-badge role-{{ auth.role?.toLowerCase() }}">{{ auth.role }}</span>
              <button class="btn-logout" (click)="auth.logout()">Logout</button>
            </div>
          </ng-container>
          <ng-template #guestLinks>
            <a routerLink="/login" class="btn-nav-login">Login</a>
            <a routerLink="/register" class="btn-nav-register">Register</a>
          </ng-template>
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        background: #ffffff;
        border-bottom: 2px solid #1a1a2e;
        position: sticky;
        top: 0;
        z-index: 1000;
        height: 60px;
      }
      .nav-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .brand {
        font-size: 22px;
        font-weight: 800;
        color: #1a1a2e;
        text-decoration: none;
        letter-spacing: -0.5px;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .nav-links a {
        color: #444;
        text-decoration: none;
        padding: 6px 12px;
        font-size: 14px;
        font-weight: 500;
        border-radius: 0;
        transition: background 0.15s;
      }
      .nav-links a:hover,
      .nav-links a.active {
        background: #f0f0f0;
        color: #1a1a2e;
      }
      .nav-user {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-left: 12px;
        padding-left: 12px;
        border-left: 1px solid #e0e0e0;
      }
      .user-name {
        font-size: 13px;
        font-weight: 600;
        color: #1a1a2e;
      }
      .role-badge {
        font-size: 11px;
        padding: 2px 8px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .role-admin {
        background: #fff0f0;
        color: #c0392b;
        border: 1px solid #c0392b;
      }
      .role-employer {
        background: #f0f8ff;
        color: #2471a3;
        border: 1px solid #2471a3;
      }
      .role-candidate {
        background: #f0fff4;
        color: #1e8449;
        border: 1px solid #1e8449;
      }
      .btn-logout {
        background: #1a1a2e;
        color: #fff;
        border: none;
        padding: 6px 14px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .btn-logout:hover {
        background: #2c2c54;
      }
      .btn-nav-login {
        border: 1px solid #1a1a2e !important;
      }
      .btn-nav-register {
        background: #1a1a2e !important;
        color: #fff !important;
      }
    `,
  ],
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
}
