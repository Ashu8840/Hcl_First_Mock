import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Application } from '../../../models/models';
import { ApplicationService } from '../../../services/application.service';

@Component({
  selector: 'app-candidate-applications',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>My Applications</h1>
          <p class="subtitle">{{ applications.length }} application(s) submitted</p>
        </div>
        <div class="loading-state" *ngIf="loading">Loading applications...</div>
        <div class="empty-state" *ngIf="!loading && applications.length === 0">
          <p>You haven't applied to any jobs yet.</p>
          <a routerLink="/jobs" class="btn-browse">Browse Jobs</a>
        </div>
        <div class="table-wrapper" *ngIf="!loading && applications.length > 0">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Employer</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Resume</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let app of applications">
                <td>
                  <a [routerLink]="['/jobs', app.jobId]" class="job-link">{{ app.jobTitle }}</a>
                </td>
                <td>{{ app.employerName }}</td>
                <td>{{ app.appliedAt | date: 'MMM d, y' }}</td>
                <td>
                  <span class="badge" [ngClass]="badgeClass(app.status)">{{ app.status }}</span>
                </td>
                <td>
                  <span class="resume-id">Resume #{{ app.resumeId }}</span>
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
      .loading-state,
      .empty-state {
        text-align: center;
        padding: 80px;
        color: #888;
      }
      .empty-state p {
        margin-bottom: 16px;
      }
      .btn-browse {
        background: #1a1a2e;
        color: #fff;
        padding: 11px 28px;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
      }
      .table-wrapper {
        background: #fff;
        border: 1px solid #e8e8e8;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      thead {
        background: #1a1a2e;
      }
      th {
        padding: 14px 18px;
        text-align: left;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #e0e0e0;
      }
      td {
        padding: 14px 18px;
        font-size: 14px;
        color: #444;
        border-bottom: 1px solid #f5f5f5;
      }
      tr:last-child td {
        border-bottom: none;
      }
      tr:hover td {
        background: #fafafa;
      }
      .job-link {
        color: #1a1a2e;
        font-weight: 700;
        text-decoration: none;
      }
      .job-link:hover {
        text-decoration: underline;
      }
      .badge {
        display: inline-block;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.3px;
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
      .resume-id {
        font-size: 12px;
        color: #aaa;
      }
    `,
  ],
})
export class CandidateApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = true;

  constructor(private appService: ApplicationService) {}

  ngOnInit(): void {
    this.appService.getMyApplications().subscribe({
      next: (d) => {
        this.applications = d;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  badgeClass(status: string): string {
    return status.toLowerCase();
  }
}
