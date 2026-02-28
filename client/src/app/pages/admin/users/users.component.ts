import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AdminService } from "../../../services/admin.service";
import { UserDto } from "../../../models/models";

@Component({
  selector: "app-admin-users",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>User Management</h1>
          <p class="subtitle">Manage all registered users on the platform</p>
        </div>
        <div class="header-stats" *ngIf="users.length">
          <span class="header-badge">{{ users.length }} users</span>
        </div>
      </div>

      <!-- Filters -->
      <div class="filter-bar">
        <button
          class="filter-pill"
          [class.active]="activeFilter === 'all'"
          (click)="filterUsers('all')"
        >
          All <span class="pill-count">{{ users.length }}</span>
        </button>
        <button
          class="filter-pill"
          [class.active]="activeFilter === 'Admin'"
          (click)="filterUsers('Admin')"
        >
          Admins <span class="pill-count">{{ countByRole("Admin") }}</span>
        </button>
        <button
          class="filter-pill"
          [class.active]="activeFilter === 'Employer'"
          (click)="filterUsers('Employer')"
        >
          Employers
          <span class="pill-count">{{ countByRole("Employer") }}</span>
        </button>
        <button
          class="filter-pill"
          [class.active]="activeFilter === 'Candidate'"
          (click)="filterUsers('Candidate')"
        >
          Candidates
          <span class="pill-count">{{ countByRole("Candidate") }}</span>
        </button>
      </div>

      <!-- Users Table -->
      <div class="table-card" *ngIf="!loading && filteredUsers.length > 0">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of filteredUsers" class="user-row">
              <td>
                <div class="user-cell">
                  <div
                    class="user-avatar"
                    [style.background]="getAvatarColor(user.role)"
                  >
                    {{ getInitials(user.fullName) }}
                  </div>
                  <span class="user-name">{{ user.fullName }}</span>
                </div>
              </td>
              <td>
                <span class="email-text">{{ user.email }}</span>
              </td>
              <td>
                <span
                  class="badge"
                  [ngClass]="'badge-' + user.role.toLowerCase()"
                  >{{ user.role }}</span
                >
              </td>
              <td>
                <span class="status-dot" [class.active]="user.isActive"></span>
                {{ user.isActive ? "Active" : "Inactive" }}
              </td>
              <td>
                <button
                  class="toggle-btn"
                  [class.deactivate]="user.isActive"
                  [class.activate]="!user.isActive"
                  (click)="toggleUser(user)"
                  [disabled]="user.role === 'Admin'"
                  [title]="
                    user.role === 'Admin'
                      ? 'Cannot toggle admin accounts'
                      : user.isActive
                        ? 'Deactivate user'
                        : 'Activate user'
                  "
                >
                  {{ user.isActive ? "🚫 Deactivate" : "✅ Activate" }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Loading -->
      <div class="loading-state" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading users...</p>
      </div>

      <!-- Empty -->
      <div class="empty-state" *ngIf="!loading && filteredUsers.length === 0">
        <div class="empty-icon">👥</div>
        <h3>No users found</h3>
        <p>No users match the current filter</p>
      </div>
    </div>
  `,
  styles: [
    `
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-primary);
      }

      .subtitle {
        color: var(--text-secondary);
        margin-top: 0.25rem;
      }

      .header-badge {
        background: var(--bg-secondary);
        color: var(--text-secondary);
        padding: 0.5rem 1rem;
        border-radius: var(--radius-full);
        font-size: 0.85rem;
        font-weight: 600;
      }

      .filter-bar {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
      }

      .filter-pill {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: var(--radius-full);
        border: 1px solid var(--border);
        background: white;
        color: var(--text-secondary);
        font-size: 0.85rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition);
      }

      .filter-pill:hover {
        border-color: var(--primary);
        color: var(--primary);
      }

      .filter-pill.active {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
      }

      .pill-count {
        background: rgba(0, 0, 0, 0.1);
        padding: 0.1rem 0.5rem;
        border-radius: var(--radius-full);
        font-size: 0.75rem;
      }

      .filter-pill.active .pill-count {
        background: rgba(255, 255, 255, 0.2);
      }

      .table-card {
        background: white;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
        border: 1px solid var(--border);
        overflow: hidden;
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th {
        text-align: left;
        padding: 1rem 1.25rem;
        background: var(--bg-secondary);
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-secondary);
        border-bottom: 1px solid var(--border);
      }

      td {
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--border-light);
        font-size: 0.9rem;
        color: var(--text-primary);
      }

      .user-row {
        transition: var(--transition);
      }

      .user-row:hover {
        background: var(--bg-secondary);
      }

      .user-row:last-child td {
        border-bottom: none;
      }

      .user-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .user-avatar {
        width: 38px;
        height: 38px;
        border-radius: var(--radius-full);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 0.8rem;
        flex-shrink: 0;
      }

      .user-name {
        font-weight: 600;
      }

      .email-text {
        color: var(--text-secondary);
        font-size: 0.85rem;
      }

      .status-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ef4444;
        margin-right: 0.5rem;
      }

      .status-dot.active {
        background: #22c55e;
      }

      .toggle-btn {
        padding: 0.4rem 0.875rem;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
        font-size: 0.8rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition);
        background: white;
      }

      .toggle-btn.deactivate {
        color: #ef4444;
        border-color: #fecaca;
      }

      .toggle-btn.deactivate:hover {
        background: #fef2f2;
      }

      .toggle-btn.activate {
        color: #22c55e;
        border-color: #bbf7d0;
      }

      .toggle-btn.activate:hover {
        background: #f0fdf4;
      }

      .toggle-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .loading-state,
      .empty-state {
        text-align: center;
        padding: 4rem 2rem;
      }

      .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--border);
        border-top-color: var(--primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        margin: 0 auto 1rem;
      }

      .empty-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
      }

      .empty-state h3 {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.5rem;
      }

      .empty-state p {
        color: var(--text-secondary);
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (max-width: 768px) {
        .table-card {
          overflow-x: auto;
        }

        table {
          min-width: 600px;
        }

        .page-header {
          flex-direction: column;
          gap: 1rem;
        }
      }
    `,
  ],
})
export class AdminUsersComponent implements OnInit {
  users: UserDto[] = [];
  filteredUsers: UserDto[] = [];
  activeFilter = "all";
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.adminService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  filterUsers(role: string) {
    this.activeFilter = role;
    this.applyFilter();
  }

  applyFilter() {
    if (this.activeFilter === "all") {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter(
        (u) => u.role === this.activeFilter,
      );
    }
  }

  countByRole(role: string): number {
    return this.users.filter((u) => u.role === role).length;
  }

  toggleUser(user: UserDto) {
    if (user.role === "Admin") return;
    this.adminService.toggleUser(user.id).subscribe({
      next: () => {
        user.isActive = !user.isActive;
      },
    });
  }

  getInitials(name: string): string {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  }

  getAvatarColor(role: string): string {
    const colors: Record<string, string> = {
      Admin: "linear-gradient(135deg, #1e1b4b, #4338ca)",
      Employer: "linear-gradient(135deg, #065f46, #059669)",
      Candidate: "linear-gradient(135deg, #7c2d12, #ea580c)",
    };
    return colors[role] || "linear-gradient(135deg, #6366f1, #8b5cf6)";
  }
}
