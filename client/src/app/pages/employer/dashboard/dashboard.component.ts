import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { JobService } from "../../../services/job.service";
import { AuthService } from "../../../services/auth.service";
import { Job } from "../../../models/models";

@Component({
  selector: "app-employer-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="welcome-banner employer-banner">
          <div class="wb-text">
            <h1>Welcome, {{ auth.currentUser?.fullName }}! 🏢</h1>
            <p>Manage your job listings and find the perfect candidates</p>
          </div>
          <a routerLink="/employer/post-job" class="btn btn-primary">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Post New Job
          </a>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--primary-50);color:var(--primary-600)"
            >
              💼
            </div>
            <div class="stat-value">{{ jobs.length }}</div>
            <div class="stat-label">Total Jobs</div>
          </div>
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--success-50);color:var(--success-600)"
            >
              ✅
            </div>
            <div class="stat-value">{{ activeJobs }}</div>
            <div class="stat-label">Active Jobs</div>
          </div>
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--warning-50);color:var(--warning-600)"
            >
              📊
            </div>
            <div class="stat-value">{{ totalApplications }}</div>
            <div class="stat-label">Total Applications</div>
          </div>
        </div>

        <div class="dashboard-grid">
          <div class="dash-card">
            <div class="dc-head">
              <h3>Your Job Listings</h3>
              <a routerLink="/employer/my-jobs" class="view-all"
                >Manage All →</a
              >
            </div>
            @if (jobs.length === 0) {
              <div class="mini-empty">
                <p>
                  No jobs posted yet.
                  <a routerLink="/employer/post-job">Post your first job</a> to
                  start hiring!
                </p>
              </div>
            } @else {
              <div class="job-list">
                @for (job of jobs.slice(0, 5); track job.id) {
                  <div class="jl-item">
                    <div class="jl-info">
                      <span class="jl-title">{{ job.title }}</span>
                      <span class="jl-meta"
                        >{{ job.applicationCount }} applicants ·
                        {{ job.location || "Remote" }}</span
                      >
                    </div>
                    <span
                      class="badge"
                      [ngClass]="
                        job.isActive ? 'badge-active' : 'badge-inactive'
                      "
                      >{{ job.isActive ? "Active" : "Inactive" }}</span
                    >
                  </div>
                }
              </div>
            }
          </div>

          <div class="dash-card">
            <div class="dc-head"><h3>Quick Actions</h3></div>
            <div class="quick-actions">
              <a routerLink="/employer/post-job" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--primary-50);color:var(--primary-600)"
                >
                  📝
                </div>
                <div>
                  <span class="qa-title">Post a Job</span
                  ><span class="qa-desc">Create a new listing</span>
                </div>
              </a>
              <a routerLink="/employer/my-jobs" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--success-50);color:var(--success-600)"
                >
                  💼
                </div>
                <div>
                  <span class="qa-title">Manage Jobs</span
                  ><span class="qa-desc">Edit or remove listings</span>
                </div>
              </a>
              <a routerLink="/employer/applicants" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--warning-50);color:var(--warning-600)"
                >
                  👥
                </div>
                <div>
                  <span class="qa-title">View Applicants</span
                  ><span class="qa-desc">Review candidates</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .welcome-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-radius: var(--radius-xl);
        padding: 36px 40px;
        margin-bottom: 28px;
        position: relative;
        overflow: hidden;
      }
      .employer-banner {
        background: linear-gradient(135deg, #059669, #047857);
      }
      .welcome-banner::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: radial-gradient(
          circle at 1px 1px,
          rgba(255, 255, 255, 0.08) 1px,
          transparent 0
        );
        background-size: 24px 24px;
      }
      .wb-text {
        position: relative;
        z-index: 1;
      }
      .wb-text h1 {
        font-size: 1.6rem;
        font-weight: 800;
        color: #fff;
        margin-bottom: 6px;
      }
      .wb-text p {
        color: rgba(255, 255, 255, 0.75);
        font-size: 0.95rem;
      }
      .welcome-banner .btn {
        position: relative;
        z-index: 1;
      }

      .dashboard-grid {
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: 24px;
      }
      .dash-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 28px;
        border: 1px solid var(--gray-100);
      }
      .dc-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }
      .dc-head h3 {
        font-size: 1.05rem;
        font-weight: 700;
      }
      .view-all {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--primary-600);
      }
      .view-all:hover {
        text-decoration: underline;
      }

      .job-list {
        display: flex;
        flex-direction: column;
      }
      .jl-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 0;
        border-bottom: 1px solid var(--gray-100);
      }
      .jl-item:last-child {
        border-bottom: none;
      }
      .jl-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .jl-title {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--gray-800);
      }
      .jl-meta {
        font-size: 0.8rem;
        color: var(--gray-500);
      }
      .mini-empty p {
        font-size: 0.9rem;
        color: var(--gray-500);
      }
      .mini-empty a {
        color: var(--primary-600);
        font-weight: 600;
      }

      .quick-actions {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .qa-link {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 16px;
        border-radius: var(--radius-md);
        border: 1px solid var(--gray-100);
        transition: all var(--transition-fast);
      }
      .qa-link:hover {
        background: var(--gray-50);
        border-color: var(--gray-200);
        transform: translateX(4px);
      }
      .qa-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        flex-shrink: 0;
      }
      .qa-title {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--gray-800);
        display: block;
      }
      .qa-desc {
        font-size: 0.8rem;
        color: var(--gray-500);
        display: block;
      }

      @media (max-width: 768px) {
        .welcome-banner {
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          padding: 28px;
        }
        .dashboard-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class EmployerDashboardComponent implements OnInit {
  jobs: Job[] = [];
  activeJobs = 0;
  totalApplications = 0;

  constructor(
    public auth: AuthService,
    private jobService: JobService,
  ) {}

  ngOnInit(): void {
    this.jobService.getMyJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.activeJobs = data.filter((j) => j.isActive).length;
        this.totalApplications = data.reduce(
          (sum, j) => sum + j.applicationCount,
          0,
        );
      },
    });
  }
}
