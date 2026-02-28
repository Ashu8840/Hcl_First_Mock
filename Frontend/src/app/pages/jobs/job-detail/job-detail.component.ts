import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Job, Resume } from '../../../models/models';
import { JobService } from '../../../services/job.service';
import { ApplicationService } from '../../../services/application.service';
import { ResumeService } from '../../../services/resume.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container page-body" *ngIf="job">
      <a routerLink="/jobs" class="back-link">← Back to Jobs</a>
      <div class="job-detail-layout">
        <div class="job-main">
          <div class="job-header-card">
            <div class="job-employer">{{ job.employerName }}</div>
            <h1>{{ job.title }}</h1>
            <div class="job-chips">
              <span *ngIf="job.location" class="chip">📍 {{ job.location }}</span>
              <span *ngIf="job.salary" class="chip">💰 {{ job.salary | number }} / yr</span>
              <span class="chip">{{ job.applicationCount }} applicants</span>
              <span class="chip chip-green" *ngIf="job.isActive">Actively Hiring</span>
            </div>
          </div>
          <div class="detail-section">
            <h3>Job Description</h3>
            <p class="job-desc-text">{{ job.description || 'No description provided.' }}</p>
          </div>
        </div>
        <div class="job-sidebar">
          <div class="apply-card" *ngIf="auth.role === 'Candidate'">
            <h3>Apply Now</h3>
            <p class="apply-sub">Choose a resume to submit with your application</p>
            <div class="form-group" *ngIf="resumes.length > 0">
              <label>Select Resume</label>
              <select [(ngModel)]="selectedResumeId">
                <option [ngValue]="0" disabled>-- Choose resume --</option>
                <option *ngFor="let r of resumes" [ngValue]="r.id">
                  Resume #{{ r.id }} — {{ r.uploadedAt | date: 'MMM d, y' }}
                </option>
              </select>
            </div>
            <p class="no-resume" *ngIf="resumes.length === 0">
              No resumes uploaded. <a routerLink="/candidate/resumes">Upload one →</a>
            </p>
            <div class="alert-success" *ngIf="applied">Application submitted successfully!</div>
            <div class="alert-error" *ngIf="applyError">{{ applyError }}</div>
            <button
              *ngIf="resumes.length > 0 && !applied"
              class="btn-apply"
              (click)="apply()"
              [disabled]="applying || selectedResumeId === 0"
            >
              {{ applying ? 'Submitting...' : 'Submit Application' }}
            </button>
          </div>
          <div class="login-prompt" *ngIf="!auth.isLoggedIn">
            <p>Sign in as a Candidate to apply</p>
            <a routerLink="/login" class="btn-login">Sign In</a>
          </div>
          <div class="info-card">
            <h4>Job Details</h4>
            <div class="info-row">
              <span>Posted</span><strong>{{ job.createdAt | date: 'MMM d, y' }}</strong>
            </div>
            <div class="info-row">
              <span>Status</span><strong>{{ job.isActive ? 'Active' : 'Closed' }}</strong>
            </div>
            <div class="info-row">
              <span>Applications</span><strong>{{ job.applicationCount }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="loading-state" *ngIf="loading">Loading job details...</div>
  `,
  styles: [
    `
      .container {
        max-width: 1280px;
        margin: 0 auto;
      }
      .page-body {
        padding: 32px 24px;
      }
      .back-link {
        color: #1a1a2e;
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;
        display: inline-block;
        margin-bottom: 24px;
      }
      .back-link:hover {
        text-decoration: underline;
      }
      .job-detail-layout {
        display: grid;
        grid-template-columns: 1fr 340px;
        gap: 24px;
        align-items: start;
      }
      .job-header-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 32px;
        margin-bottom: 16px;
      }
      .job-employer {
        font-size: 13px;
        font-weight: 700;
        color: #2471a3;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 8px;
      }
      h1 {
        font-size: 30px;
        font-weight: 800;
        color: #1a1a2e;
        margin: 0 0 16px;
      }
      .job-chips {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .chip {
        background: #f0f0f0;
        border: 1px solid #e0e0e0;
        padding: 4px 12px;
        font-size: 13px;
        color: #444;
      }
      .chip-green {
        background: #f0fff4;
        border-color: #1e8449;
        color: #1e8449;
      }
      .detail-section {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 32px;
      }
      .detail-section h3 {
        font-size: 18px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 16px;
      }
      .job-desc-text {
        color: #555;
        line-height: 1.8;
        font-size: 15px;
        white-space: pre-line;
      }
      .apply-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 28px;
        margin-bottom: 16px;
      }
      .apply-card h3 {
        font-size: 18px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .apply-sub {
        color: #888;
        font-size: 13px;
        margin: 0 0 20px;
      }
      .form-group {
        margin-bottom: 16px;
      }
      label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.4px;
        color: #555;
        margin-bottom: 6px;
      }
      select {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid #ddd;
        font-size: 14px;
        background: #fff;
        outline: none;
        border-radius: 0;
        box-sizing: border-box;
      }
      select:focus {
        border-color: #1a1a2e;
      }
      .no-resume {
        font-size: 13px;
        color: #888;
      }
      .no-resume a {
        color: #1a1a2e;
        font-weight: 700;
      }
      .alert-success {
        background: #f0fff4;
        border: 1px solid #1e8449;
        color: #1e8449;
        padding: 10px 14px;
        font-size: 13px;
        margin-bottom: 12px;
      }
      .alert-error {
        background: #fff0f0;
        border: 1px solid #e74c3c;
        color: #c0392b;
        padding: 10px 14px;
        font-size: 13px;
        margin-bottom: 12px;
      }
      .btn-apply {
        width: 100%;
        background: #1a1a2e;
        color: #fff;
        border: none;
        padding: 13px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-apply:hover:not(:disabled) {
        background: #2c2c54;
      }
      .btn-apply:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .login-prompt {
        background: #f8f9fa;
        border: 1px solid #e8e8e8;
        padding: 24px;
        text-align: center;
        margin-bottom: 16px;
      }
      .login-prompt p {
        color: #666;
        font-size: 14px;
        margin: 0 0 12px;
      }
      .btn-login {
        display: inline-block;
        background: #1a1a2e;
        color: #fff;
        padding: 10px 24px;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
      }
      .info-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 24px;
      }
      .info-card h4 {
        font-size: 14px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #888;
        margin: 0 0 16px;
      }
      .info-row {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #f5f5f5;
        font-size: 14px;
      }
      .info-row span {
        color: #888;
      }
      .info-row:last-child {
        border-bottom: none;
      }
      .loading-state {
        text-align: center;
        padding: 80px;
        color: #888;
      }
      @media (max-width: 900px) {
        .job-detail-layout {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class JobDetailComponent implements OnInit {
  job?: Job;
  resumes: Resume[] = [];
  selectedResumeId = 0;
  loading = true;
  applying = false;
  applied = false;
  applyError = '';

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private applicationService: ApplicationService,
    private resumeService: ResumeService,
    public auth: AuthService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.jobService.getById(id).subscribe({
      next: (j) => {
        this.job = j;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
    if (this.auth.role === 'Candidate') {
      this.resumeService.getMyResumes().subscribe({ next: (r) => (this.resumes = r) });
    }
  }

  apply(): void {
    this.applying = true;
    this.applyError = '';
    this.applicationService
      .apply({ jobId: this.job!.id, resumeId: this.selectedResumeId })
      .subscribe({
        next: () => {
          this.applied = true;
          this.applying = false;
        },
        error: (err) => {
          this.applyError = err.error?.message || 'Application failed.';
          this.applying = false;
        },
      });
  }
}
