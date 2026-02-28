import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { JobService } from "../../services/job.service";
import { Job } from "../../models/models";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-gradient"></div>
        <div class="hero-pattern"></div>
      </div>
      <div class="hero-content container">
        <div class="hero-badge animate-fadeInUp">
          🚀 #1 Job Platform for Professionals
        </div>
        <h1 class="hero-title animate-fadeInUp">
          Find Your <span class="gradient-text">Dream Career</span><br />
          Start Today
        </h1>
        <p class="hero-subtitle animate-fadeInUp">
          Connect with top employers, discover amazing opportunities, and take
          the next step in your professional journey. Over 10,000+ active job
          listings.
        </p>
        <div class="hero-actions animate-fadeInUp">
          <a routerLink="/jobs" class="btn btn-lg btn-primary">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Explore Jobs
          </a>
          @if (!auth.isLoggedIn) {
            <a routerLink="/register" class="btn btn-lg btn-outline"
              >Create Account</a
            >
          }
        </div>
        <div class="hero-stats animate-fadeInUp">
          <div class="hero-stat">
            <span class="stat-num">10K+</span>
            <span class="stat-text">Active Jobs</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="stat-num">5K+</span>
            <span class="stat-text">Companies</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="stat-num">50K+</span>
            <span class="stat-text">Candidates</span>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section how-it-works">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Simple Process</span>
          <h2>How It Works</h2>
          <p>Get started in just three easy steps</p>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="step-icon">📝</div>
            <h3>Create Your Profile</h3>
            <p>
              Sign up as a candidate or employer and set up your professional
              profile in minutes.
            </p>
          </div>
          <div class="step-card">
            <div class="step-number">02</div>
            <div class="step-icon">🔍</div>
            <h3>Search & Discover</h3>
            <p>
              Browse through thousands of job listings or find the perfect
              candidates for your team.
            </p>
          </div>
          <div class="step-card">
            <div class="step-number">03</div>
            <div class="step-icon">🎯</div>
            <h3>Apply & Connect</h3>
            <p>
              Submit your applications, track progress, and land your dream job
              or perfect hire.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Jobs -->
    @if (featuredJobs.length > 0) {
      <section class="section featured-jobs">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Latest Opportunities</span>
            <h2>Featured Jobs</h2>
            <p>Discover the latest openings from top employers</p>
          </div>
          <div class="jobs-grid">
            @for (job of featuredJobs; track job.id) {
              <a [routerLink]="['/jobs', job.id]" class="featured-job-card">
                <div class="fjc-header">
                  <div class="fjc-company-avatar">
                    {{ job.employerName.charAt(0) }}
                  </div>
                  <div>
                    <h4 class="fjc-title">{{ job.title }}</h4>
                    <p class="fjc-company">{{ job.employerName }}</p>
                  </div>
                </div>
                <div class="fjc-meta">
                  @if (job.location) {
                    <span class="fjc-tag">📍 {{ job.location }}</span>
                  }
                  @if (job.salary) {
                    <span class="fjc-tag"
                      >💰
                      {{
                        job.salary | currency: "USD" : "symbol" : "1.0-0"
                      }}</span
                    >
                  }
                </div>
                <p class="fjc-desc">
                  {{ job.description?.substring(0, 100)
                  }}{{ (job.description?.length ?? 0) > 100 ? "..." : "" }}
                </p>
                <div class="fjc-footer">
                  <span class="fjc-applicants"
                    >{{ job.applicationCount }} applicants</span
                  >
                  <span class="fjc-arrow">→</span>
                </div>
              </a>
            }
          </div>
          <div class="section-cta">
            <a routerLink="/jobs" class="btn btn-outline btn-lg"
              >View All Jobs →</a
            >
          </div>
        </div>
      </section>
    }

    <!-- Roles Section -->
    <section class="section roles-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">For Everyone</span>
          <h2>Choose Your Path</h2>
          <p>
            Whether you're hiring or looking for work, we've got you covered
          </p>
        </div>
        <div class="roles-grid">
          <div class="role-card role-candidate">
            <div class="role-icon">👨‍💻</div>
            <h3>For Candidates</h3>
            <ul>
              <li>Upload your resume & portfolio</li>
              <li>Search and filter job listings</li>
              <li>Track application status in real-time</li>
              <li>Get matched with relevant positions</li>
            </ul>
            <a routerLink="/register" class="btn btn-primary">Start Applying</a>
          </div>
          <div class="role-card role-employer">
            <div class="role-icon">🏢</div>
            <h3>For Employers</h3>
            <ul>
              <li>Post unlimited job listings</li>
              <li>Review candidate applications</li>
              <li>Download resumes instantly</li>
              <li>Manage your hiring pipeline</li>
            </ul>
            <a routerLink="/register" class="btn btn-primary">Start Hiring</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      /* ── Hero ───────────────────────────────── */
      .hero {
        position: relative;
        padding: 100px 0 80px;
        overflow: hidden;
      }
      .hero-bg {
        position: absolute;
        inset: 0;
        z-index: 0;
      }
      .hero-gradient {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          135deg,
          #eef2ff 0%,
          #faf5ff 40%,
          #ecfdf5 100%
        );
      }
      .hero-pattern {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(
          circle at 1px 1px,
          var(--gray-300) 1px,
          transparent 0
        );
        background-size: 40px 40px;
        opacity: 0.3;
      }
      .hero-content {
        position: relative;
        z-index: 1;
        text-align: center;
        max-width: 800px;
      }
      .hero-badge {
        display: inline-block;
        padding: 6px 20px;
        background: rgba(255, 255, 255, 0.8);
        border: 1px solid var(--primary-100);
        border-radius: var(--radius-full);
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--primary-700);
        margin-bottom: 28px;
        backdrop-filter: blur(10px);
      }
      .hero-title {
        font-size: 3.5rem;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.03em;
        color: var(--gray-900);
        margin-bottom: 24px;
      }
      .gradient-text {
        background: linear-gradient(
          135deg,
          var(--primary-600),
          var(--accent-500)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .hero-subtitle {
        font-size: 1.2rem;
        color: var(--gray-500);
        max-width: 600px;
        margin: 0 auto 36px;
        line-height: 1.7;
      }
      .hero-actions {
        display: flex;
        gap: 16px;
        justify-content: center;
        margin-bottom: 56px;
        flex-wrap: wrap;
      }
      .hero-stats {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 32px;
      }
      .hero-stat {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .stat-num {
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--gray-900);
      }
      .stat-text {
        font-size: 0.85rem;
        color: var(--gray-500);
        font-weight: 500;
      }
      .hero-stat-divider {
        width: 1px;
        height: 40px;
        background: var(--gray-300);
      }

      /* ── Sections ───────────────────────────── */
      .section {
        padding: 80px 0;
      }
      .section-header {
        text-align: center;
        margin-bottom: 48px;
      }
      .section-tag {
        display: inline-block;
        padding: 4px 16px;
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--primary-600);
        background: var(--primary-50);
        border-radius: var(--radius-full);
        margin-bottom: 12px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .section-header h2 {
        font-size: 2.2rem;
        font-weight: 800;
        margin-bottom: 8px;
        letter-spacing: -0.02em;
      }
      .section-header p {
        font-size: 1.05rem;
        color: var(--gray-500);
      }
      .section-cta {
        text-align: center;
        margin-top: 40px;
      }

      /* ── Steps ──────────────────────────────── */
      .steps-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
      }
      .step-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 36px 28px;
        text-align: center;
        border: 1px solid var(--gray-100);
        position: relative;
        transition: all var(--transition-base);
      }
      .step-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-xl);
        border-color: var(--primary-100);
      }
      .step-number {
        position: absolute;
        top: 16px;
        right: 20px;
        font-size: 2.5rem;
        font-weight: 900;
        color: var(--gray-100);
        line-height: 1;
      }
      .step-icon {
        font-size: 2.5rem;
        margin-bottom: 20px;
      }
      .step-card h3 {
        font-size: 1.15rem;
        font-weight: 700;
        margin-bottom: 10px;
      }
      .step-card p {
        font-size: 0.9rem;
        color: var(--gray-500);
      }

      /* ── Featured Jobs ─────────────────────── */
      .featured-jobs {
        background: var(--gray-50);
      }
      .jobs-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
      }
      .featured-job-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        padding: 28px;
        border: 1px solid var(--gray-100);
        text-decoration: none;
        transition: all var(--transition-base);
        display: flex;
        flex-direction: column;
      }
      .featured-job-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-xl);
        border-color: var(--primary-200);
      }
      .fjc-header {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 16px;
      }
      .fjc-company-avatar {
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
        font-size: 1.2rem;
        flex-shrink: 0;
      }
      .fjc-title {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--gray-900);
        margin-bottom: 2px;
      }
      .fjc-company {
        font-size: 0.85rem;
        color: var(--gray-500);
      }
      .fjc-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 12px;
      }
      .fjc-tag {
        font-size: 0.8rem;
        color: var(--gray-600);
        background: var(--gray-50);
        padding: 4px 10px;
        border-radius: var(--radius-full);
        border: 1px solid var(--gray-200);
      }
      .fjc-desc {
        font-size: 0.88rem;
        color: var(--gray-500);
        line-height: 1.6;
        flex: 1;
        margin-bottom: 16px;
      }
      .fjc-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 14px;
        border-top: 1px solid var(--gray-100);
      }
      .fjc-applicants {
        font-size: 0.8rem;
        color: var(--gray-400);
        font-weight: 500;
      }
      .fjc-arrow {
        font-size: 1.2rem;
        color: var(--primary-500);
        font-weight: 600;
        transition: transform var(--transition-fast);
      }
      .featured-job-card:hover .fjc-arrow {
        transform: translateX(4px);
      }

      /* ── Roles ─────────────────────────────── */
      .roles-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 28px;
        max-width: 900px;
        margin: 0 auto;
      }
      .role-card {
        background: var(--bg-card);
        border-radius: var(--radius-xl);
        padding: 40px 36px;
        border: 1px solid var(--gray-100);
        transition: all var(--transition-base);
      }
      .role-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-xl);
      }
      .role-icon {
        font-size: 2.8rem;
        margin-bottom: 20px;
      }
      .role-card h3 {
        font-size: 1.35rem;
        font-weight: 800;
        margin-bottom: 20px;
      }
      .role-card ul {
        list-style: none;
        padding: 0;
        margin-bottom: 28px;
      }
      .role-card li {
        padding: 8px 0;
        font-size: 0.92rem;
        color: var(--gray-600);
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .role-card li::before {
        content: "✓";
        color: var(--success-500);
        font-weight: 700;
        font-size: 0.9rem;
      }

      /* ── Responsive ────────────────────────── */
      @media (max-width: 768px) {
        .hero {
          padding: 60px 0;
        }
        .hero-title {
          font-size: 2.2rem;
        }
        .hero-subtitle {
          font-size: 1rem;
        }
        .hero-stats {
          gap: 20px;
        }
        .stat-num {
          font-size: 1.3rem;
        }
        .steps-grid,
        .jobs-grid {
          grid-template-columns: 1fr;
        }
        .roles-grid {
          grid-template-columns: 1fr;
        }
        .section {
          padding: 56px 0;
        }
      }
    `,
  ],
})
export class HomeComponent implements OnInit {
  featuredJobs: Job[] = [];

  constructor(
    public auth: AuthService,
    private jobService: JobService,
  ) {}

  ngOnInit(): void {
    this.jobService.getAll().subscribe({
      next: (jobs) => (this.featuredJobs = jobs.slice(0, 6)),
      error: () => (this.featuredJobs = []),
    });
  }
}
