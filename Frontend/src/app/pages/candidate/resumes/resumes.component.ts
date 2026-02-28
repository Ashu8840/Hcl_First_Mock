import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Resume } from '../../../models/models';
import { ResumeService } from '../../../services/resume.service';

@Component({
  selector: 'app-candidate-resumes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>My Resumes</h1>
          <p class="subtitle">Upload and manage your resume files</p>
        </div>
        <div class="upload-zone" (dragover)="$event.preventDefault()" (drop)="onDrop($event)">
          <input
            type="file"
            id="fileInput"
            accept=".pdf,.doc,.docx"
            (change)="onFileChange($event)"
            hidden
          />
          <label for="fileInput" class="upload-label">
            <div class="upload-icon">📎</div>
            <div class="upload-text">Click to upload or drag & drop</div>
            <div class="upload-hint">Supports: PDF, DOC, DOCX</div>
          </label>
          <div class="upload-progress" *ngIf="uploading">Uploading...</div>
          <div class="alert-success" *ngIf="uploadSuccess">Resume uploaded successfully!</div>
          <div class="alert-error" *ngIf="uploadError">{{ uploadError }}</div>
        </div>
        <div class="loading-state" *ngIf="loading">Loading resumes...</div>
        <div class="empty-state" *ngIf="!loading && resumes.length === 0">
          No resumes uploaded yet.
        </div>
        <div class="resumes-list" *ngIf="!loading && resumes.length > 0">
          <div class="resume-item" *ngFor="let r of resumes">
            <div class="resume-info">
              <div class="resume-icon">📄</div>
              <div>
                <div class="resume-name">{{ getFileName(r.filePath) }}</div>
                <div class="resume-meta">
                  Uploaded {{ r.uploadedAt | date: 'MMM d, y, h:mm a' }}
                </div>
              </div>
            </div>
            <div class="resume-actions">
              <button (click)="downloadResume(r.id, r.filePath)" class="btn-download">
                Download
              </button>
              <button
                (click)="deleteResume(r.id)"
                class="btn-delete"
                [disabled]="deletingId === r.id"
              >
                Delete
              </button>
            </div>
          </div>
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
        max-width: 860px;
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
      .upload-zone {
        background: #fff;
        border: 2px dashed #ddd;
        padding: 40px;
        text-align: center;
        margin-bottom: 28px;
        transition: border-color 0.15s;
      }
      .upload-zone:hover {
        border-color: #1a1a2e;
      }
      .upload-label {
        cursor: pointer;
        display: block;
      }
      .upload-icon {
        font-size: 36px;
        margin-bottom: 12px;
      }
      .upload-text {
        font-size: 16px;
        font-weight: 700;
        color: #1a1a2e;
        margin-bottom: 6px;
      }
      .upload-hint {
        font-size: 13px;
        color: #aaa;
      }
      .upload-progress {
        margin-top: 16px;
        font-size: 14px;
        color: #888;
      }
      .alert-success {
        margin-top: 12px;
        background: #f0fff4;
        border: 1px solid #1e8449;
        color: #1e8449;
        padding: 10px 14px;
        font-size: 13px;
      }
      .alert-error {
        margin-top: 12px;
        background: #fff0f0;
        border: 1px solid #e74c3c;
        color: #c0392b;
        padding: 10px 14px;
        font-size: 13px;
      }
      .loading-state,
      .empty-state {
        text-align: center;
        padding: 60px;
        color: #888;
      }
      .resumes-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .resume-item {
        background: #fff;
        border: 1px solid #e8e8e8;
        padding: 20px 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .resume-info {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .resume-icon {
        font-size: 28px;
      }
      .resume-name {
        font-size: 15px;
        font-weight: 700;
        color: #1a1a2e;
      }
      .resume-meta {
        font-size: 12px;
        color: #aaa;
        margin-top: 3px;
      }
      .resume-actions {
        display: flex;
        gap: 10px;
      }
      .btn-download {
        background: #1a1a2e;
        color: #fff;
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 700;
        border: none;
        cursor: pointer;
      }
      .btn-download:hover {
        background: #2c2c54;
      }
      .btn-delete {
        background: #fff;
        color: #c0392b;
        border: 1px solid #e74c3c;
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-delete:hover:not(:disabled) {
        background: #fff0f0;
      }
      .btn-delete:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    `,
  ],
})
export class CandidateResumesComponent implements OnInit {
  resumes: Resume[] = [];
  loading = true;
  uploading = false;
  uploadSuccess = false;
  uploadError = '';
  deletingId: number | null = null;

  constructor(public resumeService: ResumeService) {}

  ngOnInit(): void {
    this.loadResumes();
  }

  loadResumes(): void {
    this.loading = true;
    this.resumeService.getMyResumes().subscribe({
      next: (r) => {
        this.resumes = r;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  onFileChange(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.uploadFile(file);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file) this.uploadFile(file);
  }

  uploadFile(file: File): void {
    this.uploading = true;
    this.uploadSuccess = false;
    this.uploadError = '';
    this.resumeService.upload(file).subscribe({
      next: () => {
        this.uploading = false;
        this.uploadSuccess = true;
        this.loadResumes();
        setTimeout(() => (this.uploadSuccess = false), 3000);
      },
      error: (err) => {
        this.uploading = false;
        this.uploadError = err.error?.message || 'Upload failed.';
      },
    });
  }

  deleteResume(id: number): void {
    this.deletingId = id;
    this.resumeService.delete(id).subscribe({
      next: () => {
        this.resumes = this.resumes.filter((r) => r.id !== id);
        this.deletingId = null;
      },
      error: (err) => {
        alert(err.error?.message || 'Delete failed.');
        this.deletingId = null;
      },
    });
  }

  downloadResume(id: number, filePath: string): void {
    this.resumeService.download(id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.getFileName(filePath);
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => alert('Download failed.'),
    });
  }

  getFileName(filePath: string): string {
    return filePath?.split('/').pop()?.split('\\').pop() || filePath;
  }
}
