import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { NavbarComponent } from "./components/navbar/navbar.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar />
    <main class="main-content">
      <router-outlet />
    </main>
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">💼</span>
          <span class="footer-name">JobPortal Pro</span>
        </div>
        <p class="footer-copy">
          &copy; 2026 JobPortal Pro. All rights reserved.
        </p>
      </div>
    </footer>
  `,
  styles: [
    `
      .main-content {
        min-height: calc(100vh - 72px);
        background: var(--bg-primary);
      }
      .site-footer {
        background: var(--gray-900);
        padding: 32px 24px;
      }
      .footer-inner {
        max-width: 1280px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .footer-brand {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .footer-logo {
        font-size: 1.5rem;
      }
      .footer-name {
        font-size: 1.1rem;
        font-weight: 700;
        color: #fff;
      }
      .footer-copy {
        font-size: 0.85rem;
        color: var(--gray-400);
      }
      @media (max-width: 640px) {
        .footer-inner {
          flex-direction: column;
          gap: 12px;
          text-align: center;
        }
      }
    `,
  ],
})
export class App {}
