import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Job } from '../../../models/models';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Browse Jobs</h1>
        <p>{{ totalJobs }} open positions available</p>
        <div class="search-bar">
          <input
            [(ngModel)]="search"
            placeholder="Search by title or keyword..."
            (keyup.enter)="load()"
          />
          <input [(ngModel)]="location" placeholder="Location..." (keyup.enter)="load()" />
          <button (click)="load()" class="btn-search">Search</button>
          <button (click)="clear()" class="btn-clear" *ngIf="search || location">Clear</button>
        </div>
      </div>
    </div>
    <div class="container page-body">
      <div class="loading-state" *ngIf="loading">Loading jobs...</div>
      <div class="empty-state" *ngIf="!loading && jobs.length === 0">No jobs found.</div>
      <div class="jobs-grid" *ngIf="!loading && jobs.length > 0">
        <div class="job-card" *ngFor="let job of jobs">
          <div class="job-card-top">
            <span class="company-badge">{{ job.employerName }}</span>
            <span class="job-apps">{{ job.applicationCount }} applied</span>
          </div>
          <h3>{{ job.title }}</h3>
          <div class="job-meta">
            <span *ngIf="job.location">📍 {{ job.location }}</span>
            <span *ngIf="job.salary">💰 {{ job.salary | number }} / yr</span>
          </div>
          <p class="job-desc">
            {{ job.description || 'No description provided.' | slice: 0 : 120 }}...
          </p>
          <div class="job-card-footer">
            <span class="job-date">{{ job.createdAt | date: 'MMM d, y' }}</span>
            <a [routerLink]="['/jobs', job.id]" class="btn-view">View Details →</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page-header {
        background: #1a1a2e;
        color: #fff;
        padding: 48px 24px;
      }
      .container {
        max-width: 1280px;
        margin: 0 auto;
      }
      .page-header h1 {
        font-size: 36px;
        font-weight: 800;
        margin: 0 0 8px;
      }
      .page-header p {
        color: #aaa;
        margin: 0 0 24px;
      }
      .search-bar {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .search-bar input {
        padding: 11px 16px;
        font-size: 15px;
        border: 1px solid #555;
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        flex: 1;
        min-width: 200px;
        outline: none;
        border-radius: 0;
      }
      .search-bar input::placeholder {
        color: #888;
      }
      .search-bar input:focus {
        border-color: #e8c84a;
      }
      .btn-search {
        background: #e8c84a;
        color: #1a1a2e;
        border: none;
        padding: 11px 28px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-search:hover {
        background: #d4b53c;
      }
      .btn-clear {
        background: transparent;
        color: #aaa;
        border: 1px solid #555;
        padding: 11px 20px;
        cursor: pointer;
        font-size: 14px;
      }
      .page-body {
        padding: 40px 24px;
      }
      .loading-state,
      .empty-state {
        text-align: center;
        padding: 80px;
        color: #888;
        font-size: 16px;
      }
      .jobs-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
      .job-card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 24px;
        transition: border-color 0.15s;
      }
      .job-card:hover {
        border-color: #1a1a2e;
      }
      .job-card-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      .company-badge {
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        color: #2471a3;
        letter-spacing: 0.5px;
      }
      .job-apps {
        font-size: 11px;
        color: #aaa;
      }
      .job-card h3 {
        font-size: 18px;
        font-weight: 700;
        color: #1a1a2e;
        margin: 0 0 10px;
      }
      .job-meta {
        display: flex;
        gap: 16px;
        font-size: 13px;
        color: #666;
        margin-bottom: 12px;
      }
      .job-desc {
        font-size: 13px;
        color: #888;
        line-height: 1.6;
        margin: 0 0 16px;
      }
      .job-card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid #f0f0f0;
        padding-top: 14px;
      }
      .job-date {
        font-size: 12px;
        color: #bbb;
      }
      .btn-view {
        font-size: 13px;
        font-weight: 700;
        color: #1a1a2e;
        text-decoration: none;
      }
      .btn-view:hover {
        text-decoration: underline;
      }
      @media (max-width: 900px) {
        .jobs-grid {
          grid-template-columns: 1fr 1fr;
        }
      }
      @media (max-width: 600px) {
        .jobs-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class JobListComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  search = '';
  location = '';

  get totalJobs(): number {
    return this.jobs.length;
  }

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.jobService.getAll(this.search || undefined, this.location || undefined).subscribe({
      next: (data) => {
        this.jobs = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  clear(): void {
    this.search = '';
    this.location = '';
    this.load();
  }
}
