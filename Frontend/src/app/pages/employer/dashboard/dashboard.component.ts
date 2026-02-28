import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobService } from '../../../services/job.service';
import { ApplicationService } from '../../../services/application.service';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>Employer Dashboard</h1>
          <p class="subtitle">Manage your job postings and track applicants</p>
        </div>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-num">{{ jobCount }}</div>
            <div class="stat-label">Active Jobs</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-num">{{ totalApps }}</div>
            <div class="stat-label">Total Applications</div>
          </div>
        </div>
        <div class="action-grid">
          <a routerLink="/employer/post-job" class="action-card primary">
            <div class="action-icon">➕</div>
            <h3>Post a New Job</h3>
            <p>Create a new job listing and reach candidates</p>
          </a>
          <a routerLink="/employer/my-jobs" class="action-card">
            <div class="action-icon">📋</div>
            <h3>My Jobs</h3>
            <p>View and manage all your job postings</p>
          </a>
          <a routerLink="/employer/applicants" class="action-card">
            <div class="action-icon">👥</div>
            <h3>View Applicants</h3>
            <p>Review and update applicant statuses</p>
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
        grid-template-columns: repeat(2, 220px);
        gap: 16px;
        margin-bottom: 32px;
      }
      .stat-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 24px;
      }
      .stat-card.accent {
        border-top: 3px solid #e8c84a;
      }
      .stat-num {
        font-size: 40px;
        font-weight: 800;
        color: #1a1a2e;
      }
      .stat-label {
        font-size: 13px;
        color: #888;
        margin-top: 4px;
      }
      .action-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
      }
      .action-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 28px;
        text-decoration: none;
        display: block;
        transition: border-color 0.15s;
      }
      .action-card.primary {
        border-top: 3px solid #1a1a2e;
      }
      .action-card:hover {
        border-color: #1a1a2e;
      }
      .action-icon {
        font-size: 28px;
        margin-bottom: 12px;
      }
      .action-card h3 {
        font-size: 17px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .action-card p {
        font-size: 13px;
        color: #888;
        margin: 0;
        line-height: 1.5;
      }
      @media (max-width: 700px) {
        .action-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class EmployerDashboardComponent implements OnInit {
  jobCount = 0;
  totalApps = 0;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobService.getMyJobs().subscribe((jobs) => {
      this.jobCount = jobs.filter((j) => j.isActive).length;
      this.totalApps = jobs.reduce((sum, j) => sum + (j.applicationCount || 0), 0);
    });
  }
}
