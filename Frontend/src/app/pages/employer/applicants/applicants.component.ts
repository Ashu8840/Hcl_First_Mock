import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Application, Job } from '../../../models/models';
import { ApplicationService } from '../../../services/application.service';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-employer-applicants',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <div>
            <h1>Applicants</h1>
            <p class="subtitle">{{ applications.length }} application(s) received</p>
          </div>
          <div class="job-select-wrap" *ngIf="jobs.length > 0">
            <label>Filter by Job</label>
            <select [(ngModel)]="selectedJobId" (change)="loadApplicants()">
              <option *ngFor="let j of jobs" [value]="j.id">{{ j.title }}</option>
            </select>
          </div>
        </div>
        <div class="loading-state" *ngIf="loading">Loading applicants...</div>
        <div class="empty-state" *ngIf="!loading && applications.length === 0">
          No applicants for this job yet.
        </div>
        <div class="table-wrapper" *ngIf="!loading && applications.length > 0">
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied On</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let app of applications">
                <td>
                  <strong>{{ app.candidateName }}</strong>
                </td>
                <td>{{ app.appliedAt | date: 'MMM d, y' }}</td>
                <td>
                  <span class="resume-id">Resume #{{ app.resumeId }}</span>
                </td>
                <td>
                  <span class="badge" [ngClass]="badgeClass(app.status)">{{ app.status }}</span>
                </td>
                <td>
                  <select
                    [(ngModel)]="app.status"
                    (change)="updateStatus(app)"
                    class="status-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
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
        flex-wrap: wrap;
        gap: 16px;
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
      .job-select-wrap {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 260px;
      }
      .job-select-wrap label {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #888;
      }
      select {
        padding: 10px 12px;
        border: 1px solid #ddd;
        font-size: 14px;
        background: #fff;
        outline: none;
        border-radius: 0;
        width: 100%;
      }
      select:focus {
        border-color: #1a1a2e;
      }
      .loading-state,
      .empty-state {
        text-align: center;
        padding: 80px;
        color: #888;
      }
      .table-wrapper {
        background: #fff;
        border: 1px solid #e8e8e8;
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 600px;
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
        padding: 13px 16px;
        font-size: 14px;
        color: #444;
        border-bottom: 1px solid #f5f5f5;
      }
      tr:last-child td {
        border-bottom: none;
      }
      .resume-id {
        font-size: 12px;
        color: #aaa;
      }
      .badge {
        display: inline-block;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
      }
      .badge.pending {
        background: #fef9e7;
        color: #b7770d;
        border: 1px solid #f0d060;
      }
      .badge.accepted {
        background: #f0fff4;
        color: #1e8449;
        border: 1px solid #a9dfbf;
      }
      .badge.rejected {
        background: #fff0f0;
        color: #c0392b;
        border: 1px solid #f5b7b1;
      }
      .badge.shortlisted {
        background: #eaf4fd;
        color: #2471a3;
        border: 1px solid #aed6f1;
      }
      .status-select {
        padding: 6px 10px;
        border: 1px solid #ddd;
        font-size: 13px;
        background: #fff;
        border-radius: 0;
        min-width: 130px;
      }
    `,
  ],
})
export class EmployerApplicantsComponent implements OnInit {
  jobs: Job[] = [];
  applications: Application[] = [];
  selectedJobId: number | null = null;
  loading = false;

  constructor(
    private appService: ApplicationService,
    private jobService: JobService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.jobService.getMyJobs().subscribe((jobs) => {
      this.jobs = jobs;
      const qJobId = this.route.snapshot.queryParams['jobId'];
      this.selectedJobId = qJobId ? Number(qJobId) : (jobs[0]?.id ?? null);
      if (this.selectedJobId) this.loadApplicants();
    });
  }

  loadApplicants(): void {
    if (!this.selectedJobId) return;
    this.loading = true;
    this.appService.getByJob(this.selectedJobId).subscribe({
      next: (apps) => {
        this.applications = apps;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  updateStatus(app: Application): void {
    this.appService.updateStatus(app.id, { status: app.status }).subscribe();
  }

  badgeClass(status: string): string {
    return status.toLowerCase();
  }
}
