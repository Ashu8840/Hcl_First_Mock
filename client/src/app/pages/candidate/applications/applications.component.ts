import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { ApplicationService } from "../../../services/application.service";
import { Application } from "../../../models/models";

@Component({
  selector: "app-candidate-applications",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-header">
          <h1>My Applications</h1>
          <p>Track the status of your job applications</p>
        </div>

        @if (loading) {
          <div class="loading-container">
            <div class="spinner"></div>
            <span class="loading-text">Loading applications...</span>
          </div>
        } @else if (applications.length === 0) {
          <div class="empty-state">
            <div class="empty-icon">📋</div>
            <h3>No applications yet</h3>
            <p>Start applying to jobs and track your progress here.</p>
            <a
              routerLink="/jobs"
              class="btn btn-primary"
              style="margin-top: 16px;"
              >Browse Jobs</a
            >
          </div>
        } @else {
          <!-- Status Filter Pills -->
          <div class="filter-pills">
            <button
              class="pill"
              [class.active]="filter === 'all'"
              (click)="filter = 'all'"
            >
              All ({{ applications.length }})
            </button>
            <button
              class="pill"
              [class.active]="filter === 'Pending'"
              (click)="filter = 'Pending'"
            >
              Pending ({{ countByStatus("Pending") }})
            </button>
            <button
              class="pill"
              [class.active]="filter === 'Reviewed'"
              (click)="filter = 'Reviewed'"
            >
              Reviewed ({{ countByStatus("Reviewed") }})
            </button>
            <button
              class="pill"
              [class.active]="filter === 'Shortlisted'"
              (click)="filter = 'Shortlisted'"
            >
              Shortlisted ({{ countByStatus("Shortlisted") }})
            </button>
            <button
              class="pill"
              [class.active]="filter === 'Accepted'"
              (click)="filter = 'Accepted'"
            >
              Accepted ({{ countByStatus("Accepted") }})
            </button>
            <button
              class="pill"
              [class.active]="filter === 'Rejected'"
              (click)="filter = 'Rejected'"
            >
              Rejected ({{ countByStatus("Rejected") }})
            </button>
          </div>

          <div class="apps-list">
            @for (app of filtered; track app.id) {
              <div class="app-card">
                <div class="ac-left">
                  <div class="ac-avatar">{{ app.employerName.charAt(0) }}</div>
                  <div class="ac-info">
                    <h4>{{ app.jobTitle }}</h4>
                    <span class="ac-company">{{ app.employerName }}</span>
                    <span class="ac-date"
                      >Applied {{ app.appliedAt | date: "mediumDate" }}</span
                    >
                  </div>
                </div>
                <div class="ac-right">
                  <span
                    class="badge"
                    [ngClass]="'badge-' + app.status.toLowerCase()"
                    >{{ app.status }}</span
                  >
                  <a
                    [routerLink]="['/jobs', app.jobId]"
                    class="btn btn-ghost btn-sm"
                    >View Job →</a
                  >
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
      .filter-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 24px;
      }
      .pill {
        padding: 8px 18px;
        font-family: var(--font-sans);
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--gray-600);
        background: var(--bg-card);
        border: 1px solid var(--gray-200);
        border-radius: var(--radius-full);
        cursor: pointer;
        transition: all var(--transition-fast);
      }
      .pill:hover {
        border-color: var(--primary-300);
        color: var(--primary-600);
      }
      .pill.active {
        background: var(--primary-600);
        color: #fff;
        border-color: var(--primary-600);
      }

      .apps-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .app-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--bg-card);
        border: 1px solid var(--gray-100);
        border-radius: var(--radius-lg);
        padding: 20px 24px;
        transition: all var(--transition-fast);
      }
      .app-card:hover {
        box-shadow: var(--shadow-md);
        border-color: var(--gray-200);
      }
      .ac-left {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .ac-avatar {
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
        font-size: 1.1rem;
        flex-shrink: 0;
      }
      .ac-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .ac-info h4 {
        font-size: 0.95rem;
        font-weight: 700;
        color: var(--gray-900);
      }
      .ac-company {
        font-size: 0.85rem;
        color: var(--gray-600);
      }
      .ac-date {
        font-size: 0.78rem;
        color: var(--gray-400);
        margin-top: 2px;
      }
      .ac-right {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      @media (max-width: 640px) {
        .app-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
        }
        .ac-right {
          width: 100%;
          justify-content: space-between;
        }
      }
    `,
  ],
})
export class CandidateApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = true;
  filter = "all";

  constructor(private appService: ApplicationService) {}

  ngOnInit(): void {
    this.appService.getMyApplications().subscribe({
      next: (data) => {
        this.applications = data;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  get filtered(): Application[] {
    if (this.filter === "all") return this.applications;
    return this.applications.filter((a) => a.status === this.filter);
  }

  countByStatus(status: string): number {
    return this.applications.filter((a) => a.status === status).length;
  }
}
