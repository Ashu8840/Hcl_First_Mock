import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-employer-post-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="card">
          <h1>{{ editId ? 'Edit Job' : 'Post a New Job' }}</h1>
          <p class="subtitle">
            {{
              editId
                ? 'Update the details of your job posting'
                : 'Fill in the details to attract the right candidates'
            }}
          </p>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="form-group">
              <label>Job Title <span class="req">*</span></label>
              <input formControlName="title" placeholder="e.g. Senior Software Engineer" />
              <div class="error" *ngIf="isInvalid('title')">Title is required</div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Location</label>
                <input formControlName="location" placeholder="e.g. New York, NY or Remote" />
              </div>
              <div class="form-group">
                <label>Salary (Annual, ₹)</label>
                <input formControlName="salary" type="number" placeholder="e.g. 800000" />
              </div>
            </div>
            <div class="form-group">
              <label>Job Description <span class="req">*</span></label>
              <textarea
                formControlName="description"
                rows="8"
                placeholder="Describe roles, responsibilities, requirements..."
              ></textarea>
              <div class="error" *ngIf="isInvalid('description')">Description is required</div>
            </div>
            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" formControlName="isActive" />
                <span>Mark as Active (visible to candidates)</span>
              </label>
            </div>
            <div class="alert-error" *ngIf="errorMsg">{{ errorMsg }}</div>
            <div class="alert-success" *ngIf="success">
              {{ editId ? 'Job updated!' : 'Job posted successfully!' }}
            </div>
            <div class="form-actions">
              <button type="button" class="btn-cancel" (click)="goBack()">Cancel</button>
              <button type="submit" class="btn-submit" [disabled]="submitting">
                {{ submitting ? 'Saving...' : editId ? 'Update Job' : 'Post Job' }}
              </button>
            </div>
          </form>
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
        max-width: 760px;
        margin: 0 auto;
      }
      .card {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 40px;
      }
      h1 {
        font-size: 26px;
        font-weight: 800;
        color: #1a1a2e;
        margin: 0 0 8px;
      }
      .subtitle {
        color: #888;
        font-size: 15px;
        margin: 0 0 32px;
      }
      .form-group {
        margin-bottom: 22px;
      }
      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }
      label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.4px;
        color: #555;
        margin-bottom: 7px;
      }
      .req {
        color: #e74c3c;
      }
      input[type='text'],
      input[type='number'],
      input:not([type='checkbox']),
      textarea {
        width: 100%;
        padding: 11px 14px;
        border: 1px solid #ddd;
        font-size: 15px;
        outline: none;
        border-radius: 0;
        box-sizing: border-box;
        font-family: inherit;
        resize: vertical;
      }
      input:focus,
      textarea:focus {
        border-color: #1a1a2e;
      }
      .checkbox-group {
        margin-top: 4px;
      }
      .checkbox-label {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 600;
        color: #444;
        cursor: pointer;
        text-transform: none;
        letter-spacing: 0;
      }
      .checkbox-label input[type='checkbox'] {
        width: 16px;
        height: 16px;
        cursor: pointer;
      }
      .error {
        font-size: 12px;
        color: #e74c3c;
        margin-top: 5px;
      }
      .alert-error {
        background: #fff0f0;
        border: 1px solid #e74c3c;
        color: #c0392b;
        padding: 12px 16px;
        font-size: 14px;
        margin-bottom: 16px;
      }
      .alert-success {
        background: #f0fff4;
        border: 1px solid #1e8449;
        color: #1e8449;
        padding: 12px 16px;
        font-size: 14px;
        margin-bottom: 16px;
      }
      .form-actions {
        display: flex;
        gap: 12px;
        justify-content: flex-end;
        margin-top: 8px;
      }
      .btn-cancel {
        background: #fff;
        color: #666;
        border: 1px solid #ddd;
        padding: 12px 28px;
        font-size: 15px;
        cursor: pointer;
      }
      .btn-submit {
        background: #1a1a2e;
        color: #fff;
        border: none;
        padding: 12px 36px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-submit:hover:not(:disabled) {
        background: #2c2c54;
      }
      .btn-submit:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      @media (max-width: 600px) {
        .form-row {
          grid-template-columns: 1fr;
        }
        .card {
          padding: 24px;
        }
      }
    `,
  ],
})
export class EmployerPostJobComponent implements OnInit {
  form: FormGroup;
  submitting = false;
  success = false;
  errorMsg = '';
  editId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      location: [''],
      salary: [null],
      description: ['', Validators.required],
      isActive: [true],
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((p) => {
      if (p['edit']) {
        this.editId = Number(p['edit']);
        this.jobService.getById(this.editId).subscribe((job) => {
          this.form.patchValue({
            title: job.title,
            location: job.location,
            salary: job.salary,
            description: job.description,
            isActive: job.isActive,
          });
        });
      }
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitting = true;
    this.errorMsg = '';
    this.success = false;
    const payload = { ...this.form.value };
    if (!this.editId) {
      delete payload.isActive; // CreateJobDto doesn't have isActive
    }
    const obs = this.editId
      ? this.jobService.update(this.editId, payload)
      : this.jobService.create(payload);
    obs.subscribe({
      next: () => {
        this.submitting = false;
        this.success = true;
        setTimeout(() => this.router.navigate(['/employer/my-jobs']), 1200);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMsg = err.error?.message || 'Failed to save job.';
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/employer/my-jobs']);
  }
}
