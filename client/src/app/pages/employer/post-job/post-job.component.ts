import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-employer-post-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container-sm" style="max-width:720px">
        <a routerLink="/employer/my-jobs" class="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          Back to My Jobs
        </a>

        <div class="form-card">
          <div class="fc-header">
            <div class="fc-icon">{{ editId ? '✏️' : '📝' }}</div>
            <h1>{{ editId ? 'Edit Job' : 'Post a New Job' }}</h1>
            <p>{{ editId ? 'Update your job listing details' : 'Fill in the details to create a new job listing' }}</p>
          </div>

          @if (success) { <div class="alert alert-success">{{ success }}</div> }
          @if (error) { <div class="alert alert-error">{{ error }}</div> }

          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="title">Job Title *</label>
              <input id="title" type="text" class="form-control" formControlName="title" placeholder="e.g. Senior Software Engineer">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="location">Location</label>
                <input id="location" type="text" class="form-control" formControlName="location" placeholder="e.g. New York, NY">
              </div>
              <div class="form-group">
                <label for="salary">Annual Salary ($)</label>
                <input id="salary" type="number" class="form-control" formControlName="salary" placeholder="e.g. 120000">
              </div>
            </div>
            <div class="form-group">
              <label for="description">Description</label>
              <textarea id="description" class="form-control" formControlName="description" rows="6" placeholder="Describe the role, responsibilities, requirements..."></textarea>
            </div>
            @if (editId) {
              <div class="form-group">
                <label class="toggle-label">
                  <input type="checkbox" formControlName="isActive">
                  <span class="toggle-text">Active listing</span>
                </label>
              </div>
            }
            <div class="form-actions">
              <a routerLink="/employer/my-jobs" class="btn btn-secondary">Cancel</a>
              <button type="submit" class="btn btn-primary btn-lg" [disabled]="form.invalid || loading">
                @if (loading) { <span class="spinner-sm"></span> Saving... }
                @else { {{ editId ? 'Update Job' : 'Publish Job' }} }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .back-link {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 0.9rem; font-weight: 500; color: var(--gray-500);
      margin-bottom: 24px; transition: color var(--transition-fast);
    }
    .back-link:hover { color: var(--primary-600); }

    .form-card {
      background: var(--bg-card); border-radius: var(--radius-xl);
      padding: 44px; border: 1px solid var(--gray-100); box-shadow: var(--shadow-md);
    }
    .fc-header { text-align: center; margin-bottom: 36px; }
    .fc-icon { font-size: 2.5rem; margin-bottom: 12px; }
    .fc-header h1 { font-size: 1.6rem; font-weight: 800; margin-bottom: 6px; }
    .fc-header p { color: var(--gray-500); }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-actions {
      display: flex; gap: 12px; justify-content: flex-end; margin-top: 8px; padding-top: 24px;
      border-top: 1px solid var(--gray-100);
    }
    .toggle-label {
      display: flex; align-items: center; gap: 10px; cursor: pointer;
      font-size: 0.9rem; font-weight: 500; color: var(--gray-700);
    }
    .toggle-label input[type="checkbox"] {
      width: 18px; height: 18px; accent-color: var(--primary-600);
    }
    .spinner-sm {
      display: inline-block; width: 14px; height: 14px;
      border: 2px solid rgba(255,255,255,0.4); border-top-color: #fff;
      border-radius: 50%; animation: spin 0.6s linear infinite;
    }
    @media (max-width: 640px) {
      .form-card { padding: 28px; }
      .form-row { grid-template-columns: 1fr; }
    }
  `],
})
export class EmployerPostJobComponent implements OnInit {
  form: FormGroup;
  editId: number | null = null;
  loading = false;
  success = '';
  error = '';

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      location: [''],
      salary: [null],
      isActive: [true],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('edit');
    if (id) {
      this.editId = +id;
      this.jobService.getById(this.editId).subscribe({
        next: (job) => this.form.patchValue(job),
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.success = this.error = '';

    if (this.editId) {
      this.jobService.update(this.editId, this.form.value).subscribe({
        next: () => {
          this.success = 'Job updated successfully!';
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.message || 'Update failed.';
          this.loading = false;
        },
      });
    } else {
      this.jobService.create(this.form.value).subscribe({
        next: () => {
          this.router.navigate(['/employer/my-jobs']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to post job.';
          this.loading = false;
        },
      });
    }
  }
}
