import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AdminService } from "../../../services/admin.service";
import { Dashboard } from "../../../models/models";

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <!-- Welcome Banner -->
      <div class="welcome-banner">
        <div class="banner-content">
          <div class="banner-icon">🛡️</div>
          <div>
            <h1>Admin Control Center</h1>
            <p>Manage users, jobs, and applications from one place</p>
          </div>
        </div>
        <div class="banner-pattern"></div>
      </div>

      <!-- Stats Grid -->
      <div class="admin-stats" *ngIf="dashboard">
        <div class="stat-card stat-users" (click)="navigateTo('/admin/users')">
          <div class="stat-icon">👥</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.totalUsers }}</span>
            <span class="stat-label">Total Users</span>
          </div>
          <div class="stat-arrow">→</div>
        </div>

        <div class="stat-card stat-jobs" (click)="navigateTo('/admin/jobs')">
          <div class="stat-icon">💼</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.totalJobs }}</span>
            <span class="stat-label">Total Jobs</span>
          </div>
          <div class="stat-arrow">→</div>
        </div>

        <div
          class="stat-card stat-apps"
          (click)="navigateTo('/admin/applications')"
        >
          <div class="stat-icon">📋</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.totalApplications }}</span>
            <span class="stat-label">Applications</span>
          </div>
          <div class="stat-arrow">→</div>
        </div>

        <div class="stat-card stat-active">
          <div class="stat-icon">✅</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.activeJobs }}</span>
            <span class="stat-label">Active Jobs</span>
          </div>
        </div>

        <div class="stat-card stat-employers">
          <div class="stat-icon">🏢</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.totalEmployers }}</span>
            <span class="stat-label">Employers</span>
          </div>
        </div>

        <div class="stat-card stat-candidates">
          <div class="stat-icon">🎯</div>
          <div class="stat-info">
            <span class="stat-value">{{ dashboard.totalCandidates }}</span>
            <span class="stat-label">Candidates</span>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div class="loading-state" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading dashboard...</p>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions-section" *ngIf="!loading">
        <h2 class="section-title">Quick Actions</h2>
        <div class="actions-grid">
          <a routerLink="/admin/users" class="action-card">
            <div
              class="action-icon"
              style="background: linear-gradient(135deg, #6366f1, #8b5cf6);"
            >
              👥
            </div>
            <h3>Manage Users</h3>
            <p>View, activate, or deactivate user accounts</p>
          </a>
          <a routerLink="/admin/jobs" class="action-card">
            <div
              class="action-icon"
              style="background: linear-gradient(135deg, #06b6d4, #0891b2);"
            >
              💼
            </div>
            <h3>Manage Jobs</h3>
            <p>Review and moderate job listings</p>
          </a>
          <a routerLink="/admin/applications" class="action-card">
            <div
              class="action-icon"
              style="background: linear-gradient(135deg, #f59e0b, #d97706);"
            >
              📋
            </div>
            <h3>Manage Applications</h3>
            <p>Review and update application statuses</p>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .welcome-banner {
        position: relative;
        background: linear-gradient(135deg, #1e1b4b, #312e81, #4338ca);
        border-radius: var(--radius-xl);
        padding: 2.5rem;
        color: white;
        margin-bottom: 2rem;
        overflow: hidden;
      }

      .banner-content {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 1.5rem;
      }

      .banner-icon {
        font-size: 3rem;
        background: rgba(255, 255, 255, 0.1);
        padding: 1rem;
        border-radius: var(--radius-lg);
        backdrop-filter: blur(10px);
      }

      .banner-content h1 {
        font-size: 1.75rem;
        font-weight: 800;
        margin-bottom: 0.25rem;
      }

      .banner-content p {
        opacity: 0.85;
        font-size: 1rem;
      }

      .banner-pattern {
        position: absolute;
        top: -50%;
        right: -10%;
        width: 300px;
        height: 300px;
        background: radial-gradient(
          circle,
          rgba(255, 255, 255, 0.08) 1px,
          transparent 1px
        );
        background-size: 20px 20px;
        border-radius: 50%;
      }

      .admin-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.25rem;
        margin-bottom: 2rem;
      }

      .stat-card {
        background: white;
        border-radius: var(--radius-lg);
        padding: 1.5rem;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: var(--shadow-sm);
        border: 1px solid var(--border);
        transition: var(--transition);
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }

      .stat-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
      }

      .stat-card::before {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 3px;
      }

      .stat-users::before {
        background: linear-gradient(90deg, #6366f1, #8b5cf6);
      }
      .stat-jobs::before {
        background: linear-gradient(90deg, #06b6d4, #0891b2);
      }
      .stat-apps::before {
        background: linear-gradient(90deg, #f59e0b, #d97706);
      }
      .stat-active::before {
        background: linear-gradient(90deg, #22c55e, #16a34a);
      }
      .stat-employers::before {
        background: linear-gradient(90deg, #ec4899, #db2777);
      }
      .stat-candidates::before {
        background: linear-gradient(90deg, #8b5cf6, #7c3aed);
      }

      .stat-icon {
        font-size: 2rem;
        background: var(--bg-secondary);
        padding: 0.75rem;
        border-radius: var(--radius-md);
      }

      .stat-info {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .stat-value {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-primary);
        line-height: 1;
      }

      .stat-label {
        font-size: 0.85rem;
        color: var(--text-secondary);
        margin-top: 0.25rem;
      }

      .stat-arrow {
        font-size: 1.25rem;
        color: var(--text-tertiary);
        transition: var(--transition);
      }

      .stat-card:hover .stat-arrow {
        color: var(--primary);
        transform: translateX(4px);
      }

      .section-title {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 1.25rem;
      }

      .actions-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.25rem;
      }

      .action-card {
        background: white;
        border-radius: var(--radius-lg);
        padding: 2rem;
        box-shadow: var(--shadow-sm);
        border: 1px solid var(--border);
        text-decoration: none;
        transition: var(--transition);
        text-align: center;
      }

      .action-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
      }

      .action-icon {
        width: 60px;
        height: 60px;
        border-radius: var(--radius-lg);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.75rem;
        margin: 0 auto 1rem;
      }

      .action-card h3 {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.5rem;
      }

      .action-card p {
        font-size: 0.85rem;
        color: var(--text-secondary);
        line-height: 1.5;
      }

      .loading-state {
        text-align: center;
        padding: 4rem 2rem;
      }

      .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--border);
        border-top-color: var(--primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        margin: 0 auto 1rem;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (max-width: 768px) {
        .admin-stats {
          grid-template-columns: repeat(2, 1fr);
        }
        .actions-grid {
          grid-template-columns: 1fr;
        }
        .banner-content {
          flex-direction: column;
          text-align: center;
        }
      }

      @media (max-width: 480px) {
        .admin-stats {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class AdminDashboardComponent implements OnInit {
  dashboard: Dashboard | null = null;
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;
    this.adminService.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  navigateTo(path: string) {
    window.location.href = path;
  }
}
