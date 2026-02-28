import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { ApplicationService } from "../../../services/application.service";
import { ResumeService } from "../../../services/resume.service";
import { AuthService } from "../../../services/auth.service";
import { Application, Resume } from "../../../models/models";

@Component({
  selector: "app-candidate-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="welcome-banner">
          <div class="wb-text">
            <h1>Welcome back, {{ auth.currentUser?.fullName }}! 👋</h1>
            <p>Here's an overview of your job search activity</p>
          </div>
          <a routerLink="/jobs" class="btn btn-primary">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Find Jobs
          </a>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--primary-50);color:var(--primary-600)"
            >
              📋
            </div>
            <div class="stat-value">{{ applications.length }}</div>
            <div class="stat-label">Total Applications</div>
          </div>
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--warning-50);color:var(--warning-600)"
            >
              ⏳
            </div>
            <div class="stat-value">{{ pendingCount }}</div>
            <div class="stat-label">Pending Review</div>
          </div>
          <div class="stat-card">
            <div
              class="stat-icon"
              style="background:var(--success-50);color:var(--success-600)"
            >
              ✅
            </div>
            <div class="stat-value">{{ acceptedCount }}</div>
            <div class="stat-label">Accepted</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background:#e0f2fe;color:#0284c7">
              📄
            </div>
            <div class="stat-value">{{ resumes.length }}</div>
            <div class="stat-label">Resumes</div>
          </div>
        </div>

        <div class="dashboard-grid">
          <div class="dash-card">
            <div class="dc-head">
              <h3>Recent Applications</h3>
              <a routerLink="/candidate/applications" class="view-all"
                >View All →</a
              >
            </div>
            @if (applications.length === 0) {
              <div class="mini-empty">
                <p>
                  No applications yet. <a routerLink="/jobs">Browse jobs</a> to
                  get started!
                </p>
              </div>
            } @else {
              <div class="app-list">
                @for (app of applications.slice(0, 5); track app.id) {
                  <div class="app-item">
                    <div class="ai-info">
                      <span class="ai-title">{{ app.jobTitle }}</span>
                      <span class="ai-company">{{ app.employerName }}</span>
                    </div>
                    <span
                      class="badge"
                      [ngClass]="'badge-' + app.status.toLowerCase()"
                      >{{ app.status }}</span
                    >
                  </div>
                }
              </div>
            }
          </div>

          <div class="dash-card">
            <div class="dc-head">
              <h3>Quick Actions</h3>
            </div>
            <div class="quick-actions">
              <a routerLink="/jobs" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--primary-50);color:var(--primary-600)"
                >
                  🔍
                </div>
                <div>
                  <span class="qa-title">Search Jobs</span>
                  <span class="qa-desc">Browse available positions</span>
                </div>
              </a>
              <a routerLink="/candidate/resumes" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--success-50);color:var(--success-600)"
                >
                  📄
                </div>
                <div>
                  <span class="qa-title">Manage Resumes</span>
                  <span class="qa-desc">Upload or update your resume</span>
                </div>
              </a>
              <a routerLink="/candidate/applications" class="qa-link">
                <div
                  class="qa-icon"
                  style="background:var(--warning-50);color:var(--warning-600)"
                >
                  📊
                </div>
                <div>
                  <span class="qa-title">Track Applications</span>
                  <span class="qa-desc">View your application status</span>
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
        background: linear-gradient(
          135deg,
          var(--primary-600),
          var(--primary-800)
        );
        border-radius: var(--radius-xl);
        padding: 36px 40px;
        margin-bottom: 28px;
        position: relative;
        overflow: hidden;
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

      .app-list {
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .app-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 0;
        border-bottom: 1px solid var(--gray-100);
      }
      .app-item:last-child {
        border-bottom: none;
      }
      .ai-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .ai-title {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--gray-800);
      }
      .ai-company {
        font-size: 0.8rem;
        color: var(--gray-500);
      }
      .mini-empty {
        padding: 20px 0;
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
        .wb-text h1 {
          font-size: 1.3rem;
        }
        .dashboard-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CandidateDashboardComponent implements OnInit {
  applications: Application[] = [];
  resumes: Resume[] = [];
  pendingCount = 0;
  acceptedCount = 0;

  constructor(
    public auth: AuthService,
    private appService: ApplicationService,
    private resumeService: ResumeService,
  ) {}

  ngOnInit(): void {
    this.appService.getMyApplications().subscribe({
      next: (apps) => {
        this.applications = apps;
        this.pendingCount = apps.filter((a) => a.status === "Pending").length;
        this.acceptedCount = apps.filter((a) => a.status === "Accepted").length;
      },
    });
    this.resumeService.getMyResumes().subscribe({
      next: (r) => (this.resumes = r),
    });
  }
}
