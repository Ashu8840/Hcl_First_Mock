import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ApplicationService } from '../../../services/application.service';
import { ResumeService } from '../../../services/resume.service';

@Component({
  selector: 'app-candidate-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>Welcome back</h1>
          <p class="subtitle">Here's what's happening with your job search</p>
        </div>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-num">{{ appCount }}</div>
            <div class="stat-label">Applications Sent</div>
          </div>
          <div class="stat-card">
            <div class="stat-num">{{ resumeCount }}</div>
            <div class="stat-label">Resumes Uploaded</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-num">{{ pendingCount }}</div>
            <div class="stat-label">Pending Reviews</div>
          </div>
          <div class="stat-card success">
            <div class="stat-num">{{ acceptedCount }}</div>
            <div class="stat-label">Accepted</div>
          </div>
        </div>
        <div class="action-grid">
          <a routerLink="/jobs" class="action-card">
            <div class="action-icon">🔍</div>
            <h3>Browse Jobs</h3>
            <p>Discover new opportunities that match your profile</p>
          </a>
          <a routerLink="/candidate/applications" class="action-card">
            <div class="action-icon">📄</div>
            <h3>My Applications</h3>
            <p>Track your application statuses in real time</p>
          </a>
          <a routerLink="/candidate/resumes" class="action-card">
            <div class="action-icon">📎</div>
            <h3>Manage Resumes</h3>
            <p>Upload, view or remove your resume files</p>
          </a>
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
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
        margin-bottom: 32px;
      }
      .stat-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 24px;
      }
      .stat-card.accent {
        border-top: 3px solid #e8c84a;
      }
      .stat-card.success {
        border-top: 3px solid #1e8449;
      }
      .stat-num {
        font-size: 36px;
        font-weight: 800;
        color: #1a1a2e;
      }
      .stat-label {
        font-size: 13px;
        color: #888;
        margin-top: 4px;
      }
      .action-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
      }
      .action-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 28px;
        text-decoration: none;
        display: block;
        transition: border-color 0.15s;
      }
      .action-card:hover {
        border-color: #1a1a2e;
      }
      .action-icon {
        font-size: 28px;
        margin-bottom: 12px;
      }
      .action-card h3 {
        font-size: 17px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .action-card p {
        font-size: 13px;
        color: #888;
        margin: 0;
        line-height: 1.5;
      }
      @media (max-width: 900px) {
        .stats-grid {
          grid-template-columns: 1fr 1fr;
        }
        .action-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CandidateDashboardComponent implements OnInit {
  appCount = 0;
  pendingCount = 0;
  acceptedCount = 0;
  resumeCount = 0;

  constructor(
    public auth: AuthService,
    private appService: ApplicationService,
    private resumeService: ResumeService,
  ) {}

  ngOnInit(): void {
    this.appService.getMyApplications().subscribe((apps) => {
      this.appCount = apps.length;
      this.pendingCount = apps.filter((a) => a.status === 'Pending').length;
      this.acceptedCount = apps.filter((a) => a.status === 'Accepted').length;
    });
    this.resumeService.getMyResumes().subscribe((r) => (this.resumeCount = r.length));
  }
}
