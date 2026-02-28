import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { JobService } from "../../../services/job.service";
import { ApplicationService } from "../../../services/application.service";
import { ResumeService } from "../../../services/resume.service";
import { Job, Application } from "../../../models/models";

@Component({
  selector: "app-employer-applicants",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-header">
          <h1>Applicants</h1>
          <p>Review and manage candidates who applied to your jobs</p>
        </div>

        @if (success) {
          <div class="alert alert-success">{{ success }}</div>
        }

        <!-- Job Filter -->
        <div class="filter-bar">
          <label>Filter by Job:</label>
          <select
            class="form-control"
            [(ngModel)]="selectedJobId"
            (ngModelChange)="onJobChange()"
            style="max-width:400px"
          >
            <option value="0">All Jobs</option>
            @for (job of jobs; track job.id) {
              <option [value]="job.id">
                {{ job.title }} ({{ job.applicationCount }})
              </option>
            }
          </select>
        </div>

        @if (loading) {
          <div class="loading-container">
            <div class="spinner"></div>
            <span class="loading-text">Loading applicants...</span>
          </div>
        } @else if (applications.length === 0) {
          <div class="empty-state">
            <div class="empty-icon">👥</div>
            <h3>No applicants yet</h3>
            <p>When candidates apply to your jobs, they'll appear here.</p>
          </div>
        } @else {
          <div class="applicants-list">
            @for (app of applications; track app.id) {
              <div class="applicant-card">
                <div class="apc-left">
                  <div class="apc-avatar">
                    {{ app.candidateName.charAt(0) }}
                  </div>
                  <div class="apc-info">
                    <h4>{{ app.candidateName }}</h4>
                    <span class="apc-email">{{ app.candidateEmail }}</span>
                    <span class="apc-meta"
                      >Applied for <strong>{{ app.jobTitle }}</strong> ·
                      {{ app.appliedAt | date: "mediumDate" }}</span
                    >
                  </div>
                </div>
                <div class="apc-right">
                  <button
                    class="btn btn-ghost btn-sm"
                    (click)="downloadResume(app)"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Resume
                  </button>
                  <select
                    class="form-control status-select"
                    [ngModel]="app.status"
                    (ngModelChange)="updateStatus(app, $event)"
                    [ngClass]="'select-' + app.status.toLowerCase()"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .filter-bar {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 24px;
      }
      .filter-bar label {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--gray-700);
        white-space: nowrap;
      }

      .applicants-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .applicant-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--bg-card);
        border: 1px solid var(--gray-100);
        border-radius: var(--radius-lg);
        padding: 20px 24px;
        transition: all var(--transition-fast);
      }
      .applicant-card:hover {
        box-shadow: var(--shadow-md);
        border-color: var(--gray-200);
      }
      .apc-left {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .apc-avatar {
        width: 48px;
        height: 48px;
        border-radius: var(--radius-full);
        background: linear-gradient(
          135deg,
          var(--primary-400),
          var(--accent-500)
        );
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.1rem;
        flex-shrink: 0;
      }
      .apc-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .apc-info h4 {
        font-size: 0.95rem;
        font-weight: 700;
        color: var(--gray-900);
      }
      .apc-email {
        font-size: 0.82rem;
        color: var(--gray-500);
      }
      .apc-meta {
        font-size: 0.8rem;
        color: var(--gray-400);
        margin-top: 2px;
      }
      .apc-meta strong {
        color: var(--gray-600);
      }
      .apc-right {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .status-select {
        width: 140px;
        padding: 8px 12px;
        font-size: 0.82rem;
        font-weight: 600;
      }
      .select-pending {
        color: var(--warning-600);
      }
      .select-reviewed {
        color: var(--primary-700);
      }
      .select-shortlisted {
        color: #1d4ed8;
      }
      .select-accepted {
        color: var(--success-700);
      }
      .select-rejected {
        color: var(--danger-600);
      }

      @media (max-width: 768px) {
        .applicant-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
        }
        .apc-right {
          width: 100%;
          justify-content: flex-end;
        }
        .filter-bar {
          flex-direction: column;
          align-items: flex-start;
        }
      }
    `,
  ],
})
export class EmployerApplicantsComponent implements OnInit {
  jobs: Job[] = [];
  applications: Application[] = [];
  selectedJobId = 0;
  loading = true;
  success = "";

  constructor(
    private jobService: JobService,
    private appService: ApplicationService,
    private resumeService: ResumeService,
  ) {}

  ngOnInit(): void {
    this.jobService.getMyJobs().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loadAllApplications();
      },
      error: () => (this.loading = false),
    });
  }

  loadAllApplications(): void {
    if (this.jobs.length === 0) {
      this.loading = false;
      return;
    }
    let loaded = 0;
    this.applications = [];
    for (const job of this.jobs) {
      this.appService.getByJob(job.id).subscribe({
        next: (apps) => {
          this.applications.push(...apps);
          loaded++;
          if (loaded === this.jobs.length) this.loading = false;
        },
        error: () => {
          loaded++;
          if (loaded === this.jobs.length) this.loading = false;
        },
      });
    }
  }

  onJobChange(): void {
    if (this.selectedJobId === 0 || !this.selectedJobId) {
      this.loadAllApplications();
    } else {
      this.loading = true;
      this.appService.getByJob(+this.selectedJobId).subscribe({
        next: (apps) => {
          this.applications = apps;
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    }
  }

  updateStatus(app: Application, status: string): void {
    this.appService.updateStatus(app.id, { status }).subscribe({
      next: (updated) => {
        app.status = updated.status;
        this.success = `Status updated to "${status}"`;
        setTimeout(() => (this.success = ""), 3000);
      },
    });
  }

  downloadResume(app: Application): void {
    this.resumeService.download(app.resumeId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `resume-${app.candidateName.replace(/\s/g, "_")}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
    });
  }
}
