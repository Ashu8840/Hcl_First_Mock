import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { JobService } from "../../../services/job.service";
import { Job } from "../../../models/models";

@Component({
  selector: "app-employer-my-jobs",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="action-bar">
          <div>
            <h1 style="font-size:1.6rem;font-weight:800;">My Job Listings</h1>
            <p style="color:var(--gray-500);margin-top:4px;">
              Manage and edit your posted positions
            </p>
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

        @if (loading) {
          <div class="loading-container">
            <div class="spinner"></div>
            <span class="loading-text">Loading jobs...</span>
          </div>
        } @else if (jobs.length === 0) {
          <div class="empty-state">
            <div class="empty-icon">💼</div>
            <h3>No jobs posted yet</h3>
            <p>
              Create your first job listing to start receiving applications.
            </p>
            <a
              routerLink="/employer/post-job"
              class="btn btn-primary"
              style="margin-top:16px"
              >Post a Job</a
            >
          </div>
        } @else {
          @if (success) {
            <div class="alert alert-success">{{ success }}</div>
          }

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Salary</th>
                  <th>Applicants</th>
                  <th>Status</th>
                  <th>Posted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (job of jobs; track job.id) {
                  <tr>
                    <td>
                      <strong>{{ job.title }}</strong>
                    </td>
                    <td>{{ job.location || "—" }}</td>
                    <td>
                      {{
                        job.salary
                          ? (job.salary | currency: "USD" : "symbol" : "1.0-0")
                          : "—"
                      }}
                    </td>
                    <td>
                      <span class="applicant-count">{{
                        job.applicationCount
                      }}</span>
                    </td>
                    <td>
                      <span
                        class="badge"
                        [ngClass]="
                          job.isActive ? 'badge-active' : 'badge-inactive'
                        "
                        >{{ job.isActive ? "Active" : "Inactive" }}</span
                      >
                    </td>
                    <td>{{ job.createdAt | date: "shortDate" }}</td>
                    <td>
                      <div class="table-actions">
                        <a
                          [routerLink]="['/employer/post-job']"
                          [queryParams]="{ edit: job.id }"
                          class="btn btn-ghost btn-sm"
                          >Edit</a
                        >
                        <button
                          class="btn btn-ghost btn-sm"
                          style="color:var(--danger-500)"
                          (click)="deleteJob(job.id)"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .applicant-count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: var(--radius-full);
        background: var(--primary-50);
        color: var(--primary-700);
        font-weight: 700;
        font-size: 0.85rem;
      }
      .table-actions {
        display: flex;
        gap: 4px;
      }
    `,
  ],
})
export class EmployerMyJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  success = "";

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobService.getMyJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  deleteJob(id: number): void {
    if (!confirm("Delete this job listing?")) return;
    this.jobService.delete(id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter((j) => j.id !== id);
        this.success = "Job deleted successfully.";
      },
    });
  }
}
