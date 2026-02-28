import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AdminService } from "../../../services/admin.service";
import { Job } from "../../../models/models";

@Component({
  selector: "app-admin-jobs",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Job Management</h1>
          <p class="subtitle">Review and moderate all job listings</p>
        </div>
        <div class="header-stats" *ngIf="jobs.length">
          <span class="header-badge active-badge"
            >{{ activeCount }} active</span
          >
          <span class="header-badge">{{ jobs.length }} total</span>
        </div>
      </div>

      <!-- Jobs Table -->
      <div class="table-card" *ngIf="!loading && jobs.length > 0">
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Posted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let job of jobs" class="job-row">
              <td>
                <a [routerLink]="['/jobs', job.id]" class="job-title-link">{{
                  job.title
                }}</a>
              </td>
              <td>
                <div class="company-cell">
                  <div class="company-avatar">
                    {{ job.employerName.charAt(0) }}
                  </div>
                  <span>{{ job.employerName }}</span>
                </div>
              </td>
              <td>
                <span class="location-text">📍 {{ job.location }}</span>
              </td>
              <td>
                <span class="salary-text" *ngIf="job.salary"
                  >₹{{ job.salary | number }}</span
                >
                <span class="na-text" *ngIf="!job.salary">—</span>
              </td>
              <td>
                <span
                  class="badge"
                  [ngClass]="job.isActive ? 'badge-active' : 'badge-inactive'"
                >
                  {{ job.isActive ? "Active" : "Inactive" }}
                </span>
              </td>
              <td>
                <span class="date-text">{{
                  job.createdAt | date: "mediumDate"
                }}</span>
              </td>
              <td>
                <div class="action-buttons">
                  <a
                    [routerLink]="['/jobs', job.id]"
                    class="action-btn view-btn"
                    title="View"
                    >👁️</a
                  >
                  <button
                    class="action-btn delete-btn"
                    (click)="deleteJob(job)"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Loading -->
      <div class="loading-state" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading jobs...</p>
      </div>

      <!-- Empty -->
      <div class="empty-state" *ngIf="!loading && jobs.length === 0">
        <div class="empty-icon">💼</div>
        <h3>No jobs found</h3>
        <p>There are no job listings on the platform yet</p>
      </div>

      <!-- Delete Confirmation -->
      <div
        class="modal-overlay"
        *ngIf="showDeleteModal"
        (click)="showDeleteModal = false"
      >
        <div class="modal-card" (click)="$event.stopPropagation()">
          <div class="modal-icon">⚠️</div>
          <h3>Delete Job</h3>
          <p>
            Are you sure you want to delete
            <strong>{{ jobToDelete?.title }}</strong
            >? This action cannot be undone.
          </p>
          <div class="modal-actions">
            <button class="btn btn-secondary" (click)="showDeleteModal = false">
              Cancel
            </button>
            <button class="btn btn-danger" (click)="confirmDelete()">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-primary);
      }

      .subtitle {
        color: var(--text-secondary);
        margin-top: 0.25rem;
      }

      .header-stats {
        display: flex;
        gap: 0.5rem;
      }

      .header-badge {
        background: var(--bg-secondary);
        color: var(--text-secondary);
        padding: 0.5rem 1rem;
        border-radius: var(--radius-full);
        font-size: 0.85rem;
        font-weight: 600;
      }

      .active-badge {
        background: #f0fdf4;
        color: #16a34a;
      }

      .table-card {
        background: white;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
        border: 1px solid var(--border);
        overflow: hidden;
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th {
        text-align: left;
        padding: 1rem 1.25rem;
        background: var(--bg-secondary);
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-secondary);
        border-bottom: 1px solid var(--border);
      }

      td {
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--border-light);
        font-size: 0.9rem;
        color: var(--text-primary);
      }

      .job-row {
        transition: var(--transition);
      }

      .job-row:hover {
        background: var(--bg-secondary);
      }

      .job-row:last-child td {
        border-bottom: none;
      }

      .job-title-link {
        font-weight: 600;
        color: var(--primary);
        text-decoration: none;
        transition: var(--transition);
      }

      .job-title-link:hover {
        color: var(--primary-dark);
        text-decoration: underline;
      }

      .company-cell {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .company-avatar {
        width: 32px;
        height: 32px;
        border-radius: var(--radius-md);
        background: linear-gradient(135deg, var(--primary), var(--accent));
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.8rem;
        flex-shrink: 0;
      }

      .location-text {
        color: var(--text-secondary);
        font-size: 0.85rem;
      }

      .salary-text {
        font-weight: 600;
        color: #16a34a;
      }

      .na-text {
        color: var(--text-tertiary);
      }

      .date-text {
        color: var(--text-secondary);
        font-size: 0.85rem;
      }

      .action-buttons {
        display: flex;
        gap: 0.5rem;
      }

      .action-btn {
        width: 32px;
        height: 32px;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: var(--transition);
        font-size: 0.85rem;
        text-decoration: none;
      }

      .view-btn:hover {
        border-color: var(--primary);
        background: var(--bg-secondary);
      }

      .delete-btn:hover {
        border-color: #ef4444;
        background: #fef2f2;
      }

      /* Modal */
      .modal-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        backdrop-filter: blur(4px);
      }

      .modal-card {
        background: white;
        border-radius: var(--radius-xl);
        padding: 2rem;
        max-width: 420px;
        width: 90%;
        text-align: center;
        box-shadow: var(--shadow-xl);
        animation: scaleIn 0.2s ease-out;
      }

      @keyframes scaleIn {
        from {
          transform: scale(0.95);
          opacity: 0;
        }
        to {
          transform: scale(1);
          opacity: 1;
        }
      }

      .modal-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
      }

      .modal-card h3 {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.5rem;
      }

      .modal-card p {
        color: var(--text-secondary);
        font-size: 0.9rem;
        line-height: 1.5;
        margin-bottom: 1.5rem;
      }

      .modal-actions {
        display: flex;
        gap: 0.75rem;
        justify-content: center;
      }

      .btn {
        padding: 0.6rem 1.5rem;
        border-radius: var(--radius-md);
        font-weight: 600;
        font-size: 0.9rem;
        cursor: pointer;
        transition: var(--transition);
        border: none;
      }

      .btn-secondary {
        background: var(--bg-secondary);
        color: var(--text-primary);
      }

      .btn-secondary:hover {
        background: var(--border);
      }

      .btn-danger {
        background: #ef4444;
        color: white;
      }

      .btn-danger:hover {
        background: #dc2626;
      }

      .loading-state,
      .empty-state {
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

      .empty-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
      }

      .empty-state h3 {
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.5rem;
      }

      .empty-state p {
        color: var(--text-secondary);
      }

      @media (max-width: 768px) {
        .table-card {
          overflow-x: auto;
        }
        table {
          min-width: 700px;
        }
        .page-header {
          flex-direction: column;
          gap: 1rem;
        }
      }
    `,
  ],
})
export class AdminJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  showDeleteModal = false;
  jobToDelete: Job | null = null;

  get activeCount(): number {
    return this.jobs.filter((j) => j.isActive).length;
  }

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.loading = true;
    this.adminService.getJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  deleteJob(job: Job) {
    this.jobToDelete = job;
    this.showDeleteModal = true;
  }

  confirmDelete() {
    if (!this.jobToDelete) return;
    this.adminService.deleteJob(this.jobToDelete.id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter((j) => j.id !== this.jobToDelete!.id);
        this.showDeleteModal = false;
        this.jobToDelete = null;
      },
      error: () => {
        this.showDeleteModal = false;
      },
    });
  }
}
