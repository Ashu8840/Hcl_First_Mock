import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Job } from '../../../models/models';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-employer-my-jobs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <div>
            <h1>My Job Postings</h1>
            <p class="subtitle">{{ jobs.length }} job(s) posted</p>
          </div>
          <a routerLink="/employer/post-job" class="btn-primary">+ Post New Job</a>
        </div>
        <div class="loading-state" *ngIf="loading">Loading jobs...</div>
        <div class="empty-state" *ngIf="!loading && jobs.length === 0">
          <p>You haven't posted any jobs yet.</p>
          <a routerLink="/employer/post-job" class="btn-primary">Post Your First Job</a>
        </div>
        <div class="table-wrapper" *ngIf="!loading && jobs.length > 0">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Applicants</th>
                <th>Posted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let job of jobs">
                <td>
                  <strong>{{ job.title }}</strong>
                </td>
                <td>{{ job.location || '—' }}</td>
                <td>{{ job.salary ? (job.salary | number) : '—' }}</td>
                <td>
                  <span
                    class="badge"
                    [class.active]="job.isActive"
                    [class.inactive]="!job.isActive"
                    >{{ job.isActive ? 'Active' : 'Closed' }}</span
                  >
                </td>
                <td>{{ job.applicationCount }}</td>
                <td>{{ job.createdAt | date: 'MMM d, y' }}</td>
                <td class="actions">
                  <a
                    [routerLink]="['/employer/post-job']"
                    [queryParams]="{ edit: job.id }"
                    class="btn-edit"
                    >Edit</a
                  >
                  <button
                    (click)="delete(job.id)"
                    class="btn-delete"
                    [disabled]="deletingId === job.id"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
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
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 28px;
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
      .btn-primary {
        background: #1a1a2e;
        color: #fff;
        padding: 11px 24px;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
      }
      .btn-primary:hover {
        background: #2c2c54;
      }
      .loading-state,
      .empty-state {
        text-align: center;
        padding: 80px;
        color: #888;
      }
      .empty-state p {
        margin-bottom: 16px;
      }
      .table-wrapper {
        background: #fff;
        border: 1px solid #e8e8e8;
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 700px;
      }
      thead {
        background: #1a1a2e;
      }
      th {
        padding: 14px 16px;
        text-align: left;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #e0e0e0;
      }
      td {
        padding: 14px 16px;
        font-size: 14px;
        color: #444;
        border-bottom: 1px solid #f5f5f5;
      }
      tr:last-child td {
        border-bottom: none;
      }
      .badge {
        display: inline-block;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
      }
      .badge.active {
        background: #f0fff4;
        color: #1e8449;
        border: 1px solid #a9dfbf;
      }
      .badge.inactive {
        background: #f5f5f5;
        color: #888;
        border: 1px solid #ddd;
      }
      .actions {
        display: flex;
        gap: 8px;
      }
      .btn-edit {
        background: #1a1a2e;
        color: #fff;
        padding: 6px 14px;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
      }
      .btn-delete {
        background: #fff;
        color: #c0392b;
        border: 1px solid #e74c3c;
        padding: 6px 14px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-delete:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    `,
  ],
})
export class EmployerMyJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  deletingId: number | null = null;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.jobService.getMyJobs().subscribe({
      next: (j) => {
        this.jobs = j;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  delete(id: number): void {
    if (!confirm('Delete this job posting?')) return;
    this.deletingId = id;
    this.jobService.delete(id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter((j) => j.id !== id);
        this.deletingId = null;
      },
      error: () => (this.deletingId = null),
    });
  }
}
