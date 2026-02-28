import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { Dashboard } from '../../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>Admin Dashboard</h1>
          <p class="subtitle">Platform-wide overview</p>
        </div>
        <div class="stats-grid" *ngIf="stats">
          <div class="stat-card">
            <div class="stat-num">{{ stats.totalUsers }}</div>
            <div class="stat-label">Total Users</div>
          </div>
          <div class="stat-card">
            <div class="stat-num">{{ stats.totalJobs }}</div>
            <div class="stat-label">Total Jobs</div>
          </div>
          <div class="stat-card">
            <div class="stat-num">{{ stats.totalApplications }}</div>
            <div class="stat-label">Applications</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-num">{{ stats.activeJobs }}</div>
            <div class="stat-label">Active Jobs</div>
          </div>
          <div class="stat-card">
            <div class="stat-num">{{ stats.totalCandidates }}</div>
            <div class="stat-label">Candidates</div>
          </div>
          <div class="stat-card">
            <div class="stat-num">{{ stats.totalEmployers }}</div>
            <div class="stat-label">Employers</div>
          </div>
        </div>
        <div class="loading-state" *ngIf="loading">Loading stats...</div>
        <div class="nav-grid">
          <a routerLink="/admin/users" class="nav-card">
            <div class="nav-icon">👤</div>
            <h3>Manage Users</h3>
            <p>View, activate or deactivate users</p>
          </a>
          <a routerLink="/admin/jobs" class="nav-card">
            <div class="nav-icon">💼</div>
            <h3>Manage Jobs</h3>
            <p>View and moderate all job listings</p>
          </a>
          <a routerLink="/admin/applications" class="nav-card">
            <div class="nav-icon">📋</div>
            <h3>All Applications</h3>
            <p>View and update all applications</p>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page-wrapper {
        background: #f8f9fa;
        min-height: calc(100vh - 64px);
        padding: 40px 24px;
      }
      .container {
        max-width: 1280px;
        margin: 0 auto;
      }
      .page-top {
        margin-bottom: 32px;
      }
      h1 {
        font-size: 30px;
        font-weight: 800;
        color: #1a1a2e;
        margin: 0 0 6px;
      }
      .subtitle {
        color: #888;
        font-size: 16px;
        margin: 0;
      }
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 14px;
        margin-bottom: 32px;
      }
      .stat-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 22px;
      }
      .stat-card.accent {
        border-top: 3px solid #e8c84a;
      }
      .stat-num {
        font-size: 34px;
        font-weight: 800;
        color: #1a1a2e;
      }
      .stat-label {
        font-size: 12px;
        color: #888;
        margin-top: 4px;
      }
      .loading-state {
        text-align: center;
        padding: 60px;
        color: #888;
      }
      .nav-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
      }
      .nav-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 28px;
        text-decoration: none;
        display: block;
        transition: border-color 0.15s;
      }
      .nav-card:hover {
        border-color: #1a1a2e;
      }
      .nav-icon {
        font-size: 28px;
        margin-bottom: 12px;
      }
      .nav-card h3 {
        font-size: 17px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .nav-card p {
        font-size: 13px;
        color: #888;
        margin: 0;
        line-height: 1.5;
      }
      @media (max-width: 1000px) {
        .stats-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }
      @media (max-width: 600px) {
        .stats-grid {
          grid-template-columns: 1fr 1fr;
        }
        .nav-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class AdminDashboardComponent implements OnInit {
  stats?: Dashboard;
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getDashboard().subscribe({
      next: (d) => {
        this.stats = d;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }
}
