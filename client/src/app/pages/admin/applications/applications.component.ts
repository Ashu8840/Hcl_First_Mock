import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { AdminService } from "../../../services/admin.service";
import { Application } from "../../../models/models";

@Component({
  selector: "app-admin-applications",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Application Management</h1>
          <p class="subtitle">Review and manage all job applications</p>
        </div>
        <div class="header-stats" *ngIf="applications.length">
          <span class="header-badge">{{ applications.length }} total</span>
        </div>
      </div>

      <!-- Status Filter -->
      <div class="filter-bar">
        <button
          class="filter-pill"
          [class.active]="statusFilter === 'all'"
          (click)="filterByStatus('all')"
        >
          All <span class="pill-count">{{ applications.length }}</span>
        </button>
        <button
          class="filter-pill pending"
          [class.active]="statusFilter === 'Pending'"
          (click)="filterByStatus('Pending')"
        >
          Pending <span class="pill-count">{{ countByStatus("Pending") }}</span>
        </button>
        <button
          class="filter-pill reviewed"
          [class.active]="statusFilter === 'Reviewed'"
          (click)="filterByStatus('Reviewed')"
        >
          Reviewed
          <span class="pill-count">{{ countByStatus("Reviewed") }}</span>
        </button>
        <button
          class="filter-pill shortlisted"
          [class.active]="statusFilter === 'Shortlisted'"
          (click)="filterByStatus('Shortlisted')"
        >
          Shortlisted
          <span class="pill-count">{{ countByStatus("Shortlisted") }}</span>
        </button>
        <button
          class="filter-pill accepted"
          [class.active]="statusFilter === 'Accepted'"
          (click)="filterByStatus('Accepted')"
        >
          Accepted
          <span class="pill-count">{{ countByStatus("Accepted") }}</span>
        </button>
        <button
          class="filter-pill rejected"
          [class.active]="statusFilter === 'Rejected'"
          (click)="filterByStatus('Rejected')"
        >
          Rejected
          <span class="pill-count">{{ countByStatus("Rejected") }}</span>
        </button>
      </div>

      <!-- Applications Table -->
      <div class="table-card" *ngIf="!loading && filteredApps.length > 0">
        <table>
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Job Title</th>
              <th>Company</th>
              <th>Applied On</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let app of filteredApps" class="app-row">
              <td>
                <div class="applicant-cell">
                  <div class="applicant-avatar">
                    {{ getInitials(app.candidateName || "U") }}
                  </div>
                  <span class="applicant-name">{{
                    app.candidateName || "Unknown"
                  }}</span>
                </div>
              </td>
              <td>
                <span class="job-title">{{ app.jobTitle || "N/A" }}</span>
              </td>
              <td>
                <span class="company-name">{{
                  app.employerName || "N/A"
                }}</span>
              </td>
              <td>
                <span class="date-text">{{
                  app.appliedAt | date: "mediumDate"
                }}</span>
              </td>
              <td>
                <span
                  class="badge"
                  [ngClass]="'badge-' + app.status.toLowerCase()"
                  >{{ app.status }}</span
                >
              </td>
              <td>
                <select
                  class="status-select"
                  [ngModel]="app.status"
                  (ngModelChange)="updateStatus(app, $event)"
                >
                  <option value="Pending">Pending</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Loading -->
      <div class="loading-state" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading applications...</p>
      </div>

      <!-- Empty -->
      <div class="empty-state" *ngIf="!loading && filteredApps.length === 0">
        <div class="empty-icon">📋</div>
        <h3>No applications found</h3>
        <p>No applications match the current filter</p>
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

      .filter-bar {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
      }

      .filter-pill {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: var(--radius-full);
        border: 1px solid var(--border);
        background: white;
        color: var(--text-secondary);
        font-size: 0.85rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition);
      }

      .filter-pill:hover {
        border-color: var(--primary);
        color: var(--primary);
      }

      .filter-pill.active {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
      }

      .filter-pill.pending.active {
        background: #f59e0b;
        border-color: #f59e0b;
      }
      .filter-pill.reviewed.active {
        background: #3b82f6;
        border-color: #3b82f6;
      }
      .filter-pill.shortlisted.active {
        background: #8b5cf6;
        border-color: #8b5cf6;
      }
      .filter-pill.accepted.active {
        background: #22c55e;
        border-color: #22c55e;
      }
      .filter-pill.rejected.active {
        background: #ef4444;
        border-color: #ef4444;
      }

      .pill-count {
        background: rgba(0, 0, 0, 0.1);
        padding: 0.1rem 0.5rem;
        border-radius: var(--radius-full);
        font-size: 0.75rem;
      }

      .filter-pill.active .pill-count {
        background: rgba(255, 255, 255, 0.25);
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

      .app-row {
        transition: var(--transition);
      }

      .app-row:hover {
        background: var(--bg-secondary);
      }

      .app-row:last-child td {
        border-bottom: none;
      }

      .applicant-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .applicant-avatar {
        width: 36px;
        height: 36px;
        border-radius: var(--radius-full);
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.75rem;
        flex-shrink: 0;
      }

      .applicant-name {
        font-weight: 600;
      }

      .job-title {
        font-weight: 500;
        color: var(--text-primary);
      }

      .company-name {
        color: var(--text-secondary);
      }

      .date-text {
        color: var(--text-secondary);
        font-size: 0.85rem;
      }

      .status-select {
        padding: 0.4rem 0.75rem;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
        background: white;
        font-size: 0.85rem;
        color: var(--text-primary);
        cursor: pointer;
        transition: var(--transition);
        outline: none;
      }

      .status-select:focus {
        border-color: var(--primary);
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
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

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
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
export class AdminApplicationsComponent implements OnInit {
  applications: Application[] = [];
  filteredApps: Application[] = [];
  statusFilter = "all";
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.loading = true;
    this.adminService.getApplications().subscribe({
      next: (data) => {
        this.applications = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  filterByStatus(status: string) {
    this.statusFilter = status;
    this.applyFilter();
  }

  applyFilter() {
    if (this.statusFilter === "all") {
      this.filteredApps = [...this.applications];
    } else {
      this.filteredApps = this.applications.filter(
        (a) => a.status === this.statusFilter,
      );
    }
  }

  countByStatus(status: string): number {
    return this.applications.filter((a) => a.status === status).length;
  }

  updateStatus(app: Application, newStatus: string) {
    this.adminService
      .updateApplicationStatus(app.id, { status: newStatus })
      .subscribe({
        next: () => {
          app.status = newStatus;
          this.applyFilter();
        },
      });
  }

  getInitials(name: string): string {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  }
}
