import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Application } from '../../../models/models';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-admin-applications',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>All Applications</h1>
          <p class="subtitle">{{ applications.length }} application(s) on the platform</p>
        </div>
        <div class="loading-state" *ngIf="loading">Loading applications...</div>
        <div class="table-wrapper" *ngIf="!loading">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Candidate</th>
                <th>Job</th>
                <th>Employer</th>
                <th>Applied</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let app of applications; let i = index">
                <td>{{ i + 1 }}</td>
                <td>
                  <strong>{{ app.candidateName }}</strong>
                </td>
                <td>
                  <a [routerLink]="['/jobs', app.jobId]" class="link">{{ app.jobTitle }}</a>
                </td>
                <td>{{ app.employerName }}</td>
                <td>{{ app.appliedAt | date: 'MMM d, y' }}</td>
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
      .loading-state {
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
        min-width: 800px;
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
      tr:hover td {
        background: #fafafa;
      }
      .link {
        color: #1a1a2e;
        font-weight: 700;
        text-decoration: none;
      }
      .link:hover {
        text-decoration: underline;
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
export class AdminApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getApplications().subscribe({
      next: (a) => {
        this.applications = a;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  updateStatus(app: Application): void {
    this.adminService.updateApplicationStatus(app.id, { status: app.status }).subscribe();
  }

  badgeClass(status: string): string {
    return status.toLowerCase();
  }
}
