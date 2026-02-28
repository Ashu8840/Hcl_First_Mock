import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { JobService } from "../../../services/job.service";
import { ApplicationService } from "../../../services/application.service";
import { ResumeService } from "../../../services/resume.service";
import { AuthService } from "../../../services/auth.service";
import { Job, Resume } from "../../../models/models";

@Component({
  selector: "app-job-detail",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        @if (loading) {
          <div class="loading-container">
            <div class="spinner"></div>
            <span class="loading-text">Loading job details...</span>
          </div>
        } @else if (!job) {
          <div class="empty-state">
            <div class="empty-icon">😕</div>
            <h3>Job not found</h3>
            <p>This job listing may have been removed.</p>
            <a
              routerLink="/jobs"
              class="btn btn-primary"
              style="margin-top: 16px;"
              >Browse Jobs</a
            >
          </div>
        } @else {
          <!-- Back Navigation -->
          <a routerLink="/jobs" class="back-link">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to jobs
          </a>

          <div class="detail-layout">
            <!-- Main Content -->
            <div class="detail-main">
              <div class="detail-card">
                <div class="dc-header">
                  <div class="dc-avatar">{{ job.employerName.charAt(0) }}</div>
                  <div>
                    <h1>{{ job.title }}</h1>
                    <p class="dc-company">{{ job.employerName }}</p>
                  </div>
                </div>

                <div class="dc-meta">
                  @if (job.location) {
                    <div class="meta-item">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                        />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {{ job.location }}
                    </div>
                  }
                  @if (job.salary) {
                    <div class="meta-item">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path
                          d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                        />
                      </svg>
                      {{ job.salary | currency: "USD" : "symbol" : "1.0-0" }} /
                      year
                    </div>
                  }
                  <div class="meta-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Posted {{ job.createdAt | date: "mediumDate" }}
                  </div>
                  <div class="meta-item">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    {{ job.applicationCount }} applicants
                  </div>
                </div>

                <div class="dc-section">
                  <h3>Description</h3>
                  <div class="dc-description">
                    {{ job.description || "No description provided." }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Sidebar -->
            <div class="detail-sidebar">
              <div class="sidebar-card">
                <h3>Quick Info</h3>
                <div class="sidebar-info">
                  <div class="si-row">
                    <span class="si-label">Status</span>
                    <span
                      class="badge"
                      [ngClass]="
                        job.isActive ? 'badge-active' : 'badge-inactive'
                      "
                      >{{ job.isActive ? "Active" : "Inactive" }}</span
                    >
                  </div>
                  <div class="si-row">
                    <span class="si-label">Company</span>
                    <span class="si-value">{{ job.employerName }}</span>
                  </div>
                  @if (job.location) {
                    <div class="si-row">
                      <span class="si-label">Location</span>
                      <span class="si-value">{{ job.location }}</span>
                    </div>
                  }
                  @if (job.salary) {
                    <div class="si-row">
                      <span class="si-label">Salary</span>
                      <span class="si-value">{{
                        job.salary | currency: "USD" : "symbol" : "1.0-0"
                      }}</span>
                    </div>
                  }
                </div>
              </div>

              @if (auth.role === "Candidate") {
                <div class="sidebar-card apply-card">
                  <h3>Apply Now</h3>
                  @if (success) {
                    <div class="alert alert-success">{{ success }}</div>
                  }
                  @if (applyError) {
                    <div class="alert alert-error">{{ applyError }}</div>
                  }
                  @if (resumes.length === 0) {
                    <p class="apply-notice">
                      You need to upload a resume first.
                    </p>
                    <a
                      routerLink="/candidate/resumes"
                      class="btn btn-primary"
                      style="width:100%"
                      >Upload Resume</a
                    >
                  } @else {
                    <div class="form-group">
                      <label for="resume">Select Resume</label>
                      <select
                        id="resume"
                        class="form-control"
                        [(ngModel)]="selectedResumeId"
                      >
                        @for (resume of resumes; track resume.id) {
                          <option [value]="resume.id">
                            Resume #{{ resume.id }} —
                            {{ resume.uploadedAt | date: "shortDate" }}
                          </option>
                        }
                      </select>
                    </div>
                    <button
                      class="btn btn-primary"
                      style="width:100%"
                      [disabled]="applying"
                      (click)="apply()"
                    >
                      @if (applying) {
                        <span class="spinner-sm"></span> Applying...
                      } @else {
                        Submit Application
                      }
                    </button>
                  }
                </div>
              } @else if (!auth.isLoggedIn) {
                <div class="sidebar-card">
                  <h3>Interested?</h3>
                  <p
                    style="color: var(--gray-500); font-size: 0.9rem; margin-bottom: 16px;"
                  >
                    Sign in to apply for this position.
                  </p>
                  <a
                    routerLink="/login"
                    class="btn btn-primary"
                    style="width:100%"
                    >Sign In to Apply</a
                  >
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .back-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--gray-500);
        margin-bottom: 24px;
        transition: color var(--transition-fast);
      }
      .back-link:hover {
        color: var(--primary-600);
      }

      .detail-layout {
        display: grid;
        grid-template-columns: 1fr 380px;
        gap: 28px;
        align-items: start;
      }
      .detail-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 36px;
        border: 1px solid var(--gray-100);
      }
      .dc-header {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 28px;
      }
      .dc-avatar {
        width: 64px;
        height: 64px;
        border-radius: var(--radius-lg);
        background: linear-gradient(
          135deg,
          var(--primary-500),
          var(--accent-500)
        );
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 1.6rem;
        flex-shrink: 0;
      }
      .dc-header h1 {
        font-size: 1.5rem;
        font-weight: 800;
        margin-bottom: 4px;
      }
      .dc-company {
        font-size: 1rem;
        color: var(--gray-500);
      }
      .dc-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        padding: 20px 0;
        border-top: 1px solid var(--gray-100);
        border-bottom: 1px solid var(--gray-100);
        margin-bottom: 28px;
      }
      .meta-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.9rem;
        color: var(--gray-600);
      }
      .meta-item svg {
        color: var(--gray-400);
      }
      .dc-section h3 {
        font-size: 1.1rem;
        font-weight: 700;
        margin-bottom: 14px;
      }
      .dc-description {
        font-size: 0.95rem;
        color: var(--gray-600);
        line-height: 1.8;
        white-space: pre-wrap;
      }

      .sidebar-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 28px;
        border: 1px solid var(--gray-100);
        margin-bottom: 20px;
      }
      .sidebar-card h3 {
        font-size: 1.05rem;
        font-weight: 700;
        margin-bottom: 20px;
      }
      .sidebar-info {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .si-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .si-label {
        font-size: 0.85rem;
        color: var(--gray-500);
      }
      .si-value {
        font-size: 0.85rem;
        color: var(--gray-800);
        font-weight: 600;
      }
      .apply-card {
        border: 2px solid var(--primary-100);
      }
      .apply-notice {
        font-size: 0.9rem;
        color: var(--gray-500);
        margin-bottom: 14px;
      }
      .spinner-sm {
        display: inline-block;
        width: 14px;
        height: 14px;
        border: 2px solid rgba(255, 255, 255, 0.4);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      @media (max-width: 900px) {
        .detail-layout {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class JobDetailComponent implements OnInit {
  job: Job | null = null;
  loading = true;
  resumes: Resume[] = [];
  selectedResumeId: number | null = null;
  applying = false;
  success = "";
  applyError = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService,
    private appService: ApplicationService,
    private resumeService: ResumeService,
    public auth: AuthService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.jobService.getById(id).subscribe({
      next: (j) => {
        this.job = j;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
    if (this.auth.role === "Candidate") {
      this.resumeService.getMyResumes().subscribe({
        next: (r) => {
          this.resumes = r;
          if (r.length > 0) this.selectedResumeId = r[0].id;
        },
      });
    }
  }

  apply(): void {
    if (!this.job || !this.selectedResumeId) return;
    this.applying = true;
    this.success = this.applyError = "";
    this.appService
      .apply({ jobId: this.job.id, resumeId: this.selectedResumeId })
      .subscribe({
        next: () => {
          this.success = "Application submitted successfully!";
          this.applying = false;
        },
        error: (err) => {
          this.applyError =
            err.error?.message || "Failed to submit application.";
          this.applying = false;
        },
      });
  }
}
