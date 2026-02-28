import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="hero">
      <div class="hero-inner">
        <div class="hero-badge">Trusted by 10,000+ companies</div>
        <h1>Find Your Next<br><span class="accent">Career Move</span></h1>
        <p class="hero-sub">Connect talented professionals with the world's best employers. Post jobs, apply with your resume, and track your application journey.</p>
        <div class="hero-cta">
          <a routerLink="/jobs" class="btn-primary">Browse Jobs</a>
          <a [routerLink]="auth.isLoggedIn ? '/register' : '/register'" class="btn-outline">Post a Job</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="stat-num">5,200+</span><span class="stat-label">Active Jobs</span></div>
          <div class="stat-sep"></div>
          <div class="stat"><span class="stat-num">3,800+</span><span class="stat-label">Companies</span></div>
          <div class="stat-sep"></div>
          <div class="stat"><span class="stat-num">120K+</span><span class="stat-label">Candidates</span></div>
        </div>
      </div>
    </div>

    <section class="how-it-works">
      <div class="container">
        <h2 class="section-title">How It Works</h2>
        <p class="section-sub">Simple steps to land your dream job or hire top talent</p>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-num">01</div>
            <h3>Create Account</h3>
            <p>Sign up as a Candidate or Employer to get started on your journey.</p>
          </div>
          <div class="step-card">
            <div class="step-num">02</div>
            <h3>Build Profile</h3>
            <p>Upload your resume or post your job listings with detailed descriptions.</p>
          </div>
          <div class="step-card">
            <div class="step-num">03</div>
            <h3>Apply & Connect</h3>
            <p>Apply to jobs or review applications and update candidate statuses.</p>
          </div>
          <div class="step-card">
            <div class="step-num">04</div>
            <h3>Track Progress</h3>
            <p>Monitor your application status from Pending to Accepted in real time.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="roles-section">
      <div class="container">
        <h2 class="section-title">Choose Your Role</h2>
        <div class="roles-grid">
          <div class="role-card">
            <div class="role-icon candidate-icon">C</div>
            <h3>Candidate</h3>
            <p>Search and apply for jobs, upload multiple resumes, and track every application status.</p>
            <a routerLink="/register" class="btn-role">Join as Candidate</a>
          </div>
          <div class="role-card role-featured">
            <div class="role-icon employer-icon">E</div>
            <h3>Employer</h3>
            <p>Post job listings, review applicant profiles and resumes, and manage hiring pipelines.</p>
            <a routerLink="/register" class="btn-role-dark">Join as Employer</a>
          </div>
          <div class="role-card">
            <div class="role-icon admin-icon">A</div>
            <h3>Administrator</h3>
            <p>Manage the entire platform — users, jobs, and applications from one control panel.</p>
            <a routerLink="/register" class="btn-role">Admin Access</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero { background: #1a1a2e; color: #fff; padding: 80px 24px; }
    .hero-inner { max-width: 700px; margin: 0 auto; text-align: center; }
    .hero-badge { display: inline-block; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #ccc; font-size: 12px; padding: 4px 14px; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 24px; }
    h1 { font-size: 56px; font-weight: 800; line-height: 1.1; margin: 0 0 20px; }
    .accent { color: #e8c84a; }
    .hero-sub { font-size: 18px; color: #aaa; margin-bottom: 36px; line-height: 1.7; }
    .hero-cta { display: flex; gap: 14px; justify-content: center; margin-bottom: 48px; }
    .btn-primary { background: #e8c84a; color: #1a1a2e; padding: 14px 32px; font-size: 15px; font-weight: 700; text-decoration: none; }
    .btn-primary:hover { background: #d4b53c; }
    .btn-outline { border: 2px solid #fff; color: #fff; padding: 12px 30px; font-size: 15px; font-weight: 700; text-decoration: none; }
    .btn-outline:hover { background: rgba(255,255,255,0.1); }
    .hero-stats { display: flex; align-items: center; justify-content: center; gap: 32px; }
    .stat { display: flex; flex-direction: column; align-items: center; }
    .stat-num { font-size: 28px; font-weight: 800; color: #e8c84a; }
    .stat-label { font-size: 12px; color: #999; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px; }
    .stat-sep { width: 1px; height: 40px; background: rgba(255,255,255,0.2); }
    .how-it-works { padding: 80px 24px; background: #fff; }
    .container { max-width: 1280px; margin: 0 auto; }
    .section-title { font-size: 34px; font-weight: 800; text-align: center; color: #1a1a2e; margin-bottom: 8px; }
    .section-sub { text-align: center; color: #888; margin-bottom: 48px; font-size: 16px; }
    .steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
    .step-card { background: #f8f9fa; border: 1px solid #e8e8e8; padding: 32px 24px; }
    .step-num { font-size: 40px; font-weight: 900; color: #e0e0e0; margin-bottom: 12px; line-height: 1; }
    .step-card h3 { font-size: 18px; font-weight: 700; color: #1a1a2e; margin: 0 0 8px; }
    .step-card p { color: #666; font-size: 14px; line-height: 1.6; margin: 0; }
    .roles-section { padding: 80px 24px; background: #f8f9fa; }
    .roles-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .role-card { background: #fff; border: 1px solid #e8e8e8; padding: 40px 32px; text-align: center; }
    .role-featured { border: 2px solid #1a1a2e; }
    .role-icon { width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 900; margin: 0 auto 20px; }
    .candidate-icon { background: #f0fff4; color: #1e8449; border: 2px solid #1e8449; }
    .employer-icon { background: #1a1a2e; color: #e8c84a; }
    .admin-icon { background: #fff0f0; color: #c0392b; border: 2px solid #c0392b; }
    .role-card h3 { font-size: 22px; font-weight: 700; color: #1a1a2e; margin: 0 0 12px; }
    .role-card p { color: #666; font-size: 14px; line-height: 1.7; margin: 0 0 24px; }
    .btn-role { border: 2px solid #1a1a2e; color: #1a1a2e; padding: 10px 24px; font-size: 14px; font-weight: 700; text-decoration: none; display: inline-block; }
    .btn-role:hover { background: #1a1a2e; color: #fff; }
    .btn-role-dark { background: #1a1a2e; color: #fff; padding: 10px 24px; font-size: 14px; font-weight: 700; text-decoration: none; display: inline-block; }
    .btn-role-dark:hover { background: #2c2c54; }
    @media (max-width: 900px) { .steps-grid, .roles-grid { grid-template-columns: 1fr 1fr; } h1 { font-size: 36px; } }
    @media (max-width: 600px) { .steps-grid, .roles-grid { grid-template-columns: 1fr; } }
  `]
})
export class HomeComponent {
  constructor(public auth: AuthService) {}
}
