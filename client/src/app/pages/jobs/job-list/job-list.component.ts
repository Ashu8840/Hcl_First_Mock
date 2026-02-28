import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { JobService } from "../../../services/job.service";
import { Job } from "../../../models/models";

@Component({
  selector: "app-job-list",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <!-- Page Header with Search -->
        <div class="jobs-header">
          <div class="jh-text">
            <h1>Browse Jobs</h1>
            <p>
              Discover {{ filteredJobs.length }} opportunity{{
                filteredJobs.length !== 1 ? "ies" : "y"
              }}
              waiting for you
            </p>
          </div>
          <div class="jh-filters">
            <div class="search-input-wrap">
              <svg
                class="si-icon"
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
              <input
                type="text"
                class="form-control"
                [(ngModel)]="search"
                (ngModelChange)="loadJobs()"
                placeholder="Search by title or keyword..."
              />
            </div>
            <div class="search-input-wrap">
              <svg
                class="si-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <input
                type="text"
                class="form-control"
                [(ngModel)]="location"
                (ngModelChange)="loadJobs()"
                placeholder="Filter by location..."
              />
            </div>
          </div>
        </div>

        @if (loading) {
          <div class="loading-container">
            <div class="spinner"></div>
            <span class="loading-text">Loading jobs...</span>
          </div>
        } @else if (filteredJobs.length === 0) {
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>No jobs found</h3>
            <p>
              Try adjusting your search filters or check back later for new
              postings.
            </p>
          </div>
        } @else {
          <div class="jobs-grid">
            @for (job of filteredJobs; track job.id) {
              <a [routerLink]="['/jobs', job.id]" class="job-card">
                <div class="jc-top">
                  <div class="jc-avatar">{{ job.employerName.charAt(0) }}</div>
                  <div class="jc-info">
                    <h3>{{ job.title }}</h3>
                    <span class="jc-company">{{ job.employerName }}</span>
                  </div>
                  @if (job.isActive) {
                    <span class="badge badge-active">Active</span>
                  }
                </div>
                <p class="jc-desc">
                  {{ job.description?.substring(0, 120)
                  }}{{ (job.description?.length ?? 0) > 120 ? "..." : "" }}
                </p>
                <div class="jc-tags">
                  @if (job.location) {
                    <span class="jc-tag">
                      <svg
                        width="14"
                        height="14"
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
                    </span>
                  }
                  @if (job.salary) {
                    <span class="jc-tag">
                      <svg
                        width="14"
                        height="14"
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
                      {{ job.salary | currency: "USD" : "symbol" : "1.0-0" }}
                    </span>
                  }
                </div>
                <div class="jc-footer">
                  <span class="jc-date">{{
                    job.createdAt | date: "mediumDate"
                  }}</span>
                  <span class="jc-apply"
                    >{{ job.applicationCount }} applicants</span
                  >
                </div>
              </a>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .jobs-header {
        margin-bottom: 32px;
      }
      .jh-text {
        margin-bottom: 24px;
      }
      .jh-text h1 {
        font-size: 2rem;
        font-weight: 800;
      }
      .jh-text p {
        color: var(--gray-500);
        margin-top: 4px;
      }
      .jh-filters {
        display: flex;
        gap: 16px;
      }
      .search-input-wrap {
        flex: 1;
        position: relative;
      }
      .si-icon {
        position: absolute;
        left: 14px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--gray-400);
        pointer-events: none;
      }
      .search-input-wrap .form-control {
        padding-left: 44px;
      }

      .jobs-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
        gap: 20px;
      }
      .job-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 28px;
        border: 1px solid var(--gray-100);
        text-decoration: none;
        display: flex;
        flex-direction: column;
        transition: all var(--transition-base);
        cursor: pointer;
      }
      .job-card:hover {
        transform: translateY(-3px);
        box-shadow: var(--shadow-xl);
        border-color: var(--primary-200);
      }
      .jc-top {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        margin-bottom: 14px;
      }
      .jc-avatar {
        width: 48px;
        height: 48px;
        border-radius: var(--radius-md);
        background: linear-gradient(
          135deg,
          var(--primary-100),
          var(--primary-200)
        );
        color: var(--primary-700);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.2rem;
        flex-shrink: 0;
      }
      .jc-info {
        flex: 1;
      }
      .jc-info h3 {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--gray-900);
        margin-bottom: 2px;
      }
      .jc-company {
        font-size: 0.85rem;
        color: var(--gray-500);
      }
      .jc-desc {
        font-size: 0.88rem;
        color: var(--gray-500);
        line-height: 1.6;
        margin-bottom: 16px;
        flex: 1;
      }
      .jc-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 16px;
      }
      .jc-tag {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 0.8rem;
        color: var(--gray-600);
        background: var(--gray-50);
        padding: 5px 12px;
        border-radius: var(--radius-full);
        border: 1px solid var(--gray-200);
      }
      .jc-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 14px;
        border-top: 1px solid var(--gray-100);
      }
      .jc-date {
        font-size: 0.8rem;
        color: var(--gray-400);
      }
      .jc-apply {
        font-size: 0.8rem;
        color: var(--primary-600);
        font-weight: 600;
      }

      @media (max-width: 768px) {
        .jh-filters {
          flex-direction: column;
        }
        .jobs-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class JobListComponent implements OnInit {
  jobs: Job[] = [];
  filteredJobs: Job[] = [];
  search = "";
  location = "";
  loading = true;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.loading = true;
    this.jobService
      .getAll(this.search || undefined, this.location || undefined)
      .subscribe({
        next: (data) => {
          this.jobs = data;
          this.filteredJobs = data;
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
  }
}
