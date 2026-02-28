import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../../services/resume.service';
import { AuthService } from '../../../services/auth.service';
import { Resume } from '../../../models/models';

@Component({
  selector: 'app-candidate-resumes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-header">
          <h1>My Resumes</h1>
          <p>Upload and manage your resume files</p>
        </div>

        @if (success) { <div class="alert alert-success">{{ success }}</div> }
        @if (error) { <div class="alert alert-error">{{ error }}</div> }

        <!-- Upload Zone -->
        <div class="upload-zone"
             [class.dragging]="dragging"
             (dragover)="onDragOver($event)"
             (dragleave)="dragging = false"
             (drop)="onDrop($event)"
             (click)="fileInput.click()">
          <input #fileInput type="file" accept=".pdf,.doc,.docx" (change)="onFileSelected($event)" hidden>
          <div class="uz-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <h3>Drop your resume here</h3>
          <p>or click to browse — PDF, DOC, DOCX accepted</p>
          @if (uploading) {
            <div class="upload-progress">
              <div class="spinner"></div>
              <span>Uploading...</span>
            </div>
          }
        </div>

        <!-- Resume List -->
        @if (loading) {
          <div class="loading-container"><div class="spinner"></div><span class="loading-text">Loading resumes...</span></div>
        } @else if (resumes.length === 0) {
          <div class="empty-state" style="padding: 40px 0;">
            <div class="empty-icon">📄</div>
            <h3>No resumes uploaded</h3>
            <p>Upload your resume above to start applying to jobs.</p>
          </div>
        } @else {
          <div class="resume-grid">
            @for (resume of resumes; track resume.id) {
              <div class="resume-card">
                <div class="rc-icon">📄</div>
                <div class="rc-info">
                  <h4>Resume #{{ resume.id }}</h4>
                  <span class="rc-path">{{ getFileName(resume.filePath) }}</span>
                  <span class="rc-date">Uploaded {{ resume.uploadedAt | date:'medium' }}</span>
                </div>
                <div class="rc-actions">
                  <button class="btn btn-ghost btn-sm" (click)="download(resume)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download
                  </button>
                  <button class="btn btn-ghost btn-sm" style="color:var(--danger-500)" (click)="deleteResume(resume.id)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    Delete
                  </button>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .upload-zone {
      border: 2px dashed var(--gray-300);
      border-radius: var(--radius-xl);
      padding: 48px;
      text-align: center;
      cursor: pointer;
      transition: all var(--transition-base);
      margin-bottom: 32px;
      background: var(--gray-50);
    }
    .upload-zone:hover {
      border-color: var(--primary-400);
      background: var(--primary-50);
    }
    .upload-zone.dragging {
      border-color: var(--primary-500);
      background: var(--primary-50);
      transform: scale(1.01);
    }
    .uz-icon {
      color: var(--gray-400);
      margin-bottom: 16px;
    }
    .upload-zone h3 { font-size: 1.1rem; font-weight: 700; color: var(--gray-700); margin-bottom: 6px; }
    .upload-zone p { font-size: 0.9rem; color: var(--gray-500); }
    .upload-progress { display: flex; align-items: center; gap: 10px; justify-content: center; margin-top: 16px; }
    .upload-progress span { font-size: 0.9rem; color: var(--primary-600); font-weight: 600; }

    .resume-grid { display: flex; flex-direction: column; gap: 12px; }
    .resume-card {
      display: flex;
      align-items: center;
      gap: 16px;
      background: var(--bg-card);
      border: 1px solid var(--gray-100);
      border-radius: var(--radius-lg);
      padding: 20px 24px;
      transition: all var(--transition-fast);
    }
    .resume-card:hover { box-shadow: var(--shadow-md); }
    .rc-icon { font-size: 2rem; }
    .rc-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .rc-info h4 { font-size: 0.95rem; font-weight: 700; color: var(--gray-800); }
    .rc-path { font-size: 0.82rem; color: var(--gray-500); word-break: break-all; }
    .rc-date { font-size: 0.78rem; color: var(--gray-400); }
    .rc-actions { display: flex; gap: 8px; flex-shrink: 0; }

    @media (max-width: 640px) {
      .resume-card { flex-direction: column; align-items: flex-start; }
      .rc-actions { width: 100%; }
    }
  `],
})
export class CandidateResumesComponent implements OnInit {
  resumes: Resume[] = [];
  loading = true;
  uploading = false;
  dragging = false;
  success = '';
  error = '';

  constructor(private resumeService: ResumeService, public auth: AuthService) {}

  ngOnInit(): void {
    this.loadResumes();
  }

  loadResumes(): void {
    this.resumeService.getMyResumes().subscribe({
      next: (data) => { this.resumes = data; this.loading = false; },
      error: () => (this.loading = false),
    });
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.dragging = true;
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragging = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.uploadFile(file);
  }

  onFileSelected(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.uploadFile(file);
  }

  uploadFile(file: File): void {
    this.uploading = true;
    this.success = this.error = '';
    this.resumeService.upload(file).subscribe({
      next: () => {
        this.success = 'Resume uploaded successfully!';
        this.uploading = false;
        this.loadResumes();
      },
      error: (err) => {
        this.error = err.error?.message || 'Upload failed.';
        this.uploading = false;
      },
    });
  }

  download(resume: Resume): void {
    this.resumeService.download(resume.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.getFileName(resume.filePath);
        a.click();
        window.URL.revokeObjectURL(url);
      },
    });
  }

  deleteResume(id: number): void {
    if (!confirm('Delete this resume?')) return;
    this.resumeService.delete(id).subscribe({
      next: () => {
        this.resumes = this.resumes.filter((r) => r.id !== id);
        this.success = 'Resume deleted.';
      },
      error: (err) => (this.error = err.error?.message || 'Delete failed.'),
    });
  }

  getFileName(path: string): string {
    return path.split('/').pop() || path.split('\\').pop() || path;
  }
}
