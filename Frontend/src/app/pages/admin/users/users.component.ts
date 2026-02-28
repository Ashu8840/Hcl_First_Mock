import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserDto } from '../../../models/models';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-top">
          <h1>All Users</h1>
          <p class="subtitle">{{ users.length }} registered user(s)</p>
        </div>
        <div class="loading-state" *ngIf="loading">Loading users...</div>
        <div class="table-wrapper" *ngIf="!loading">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let u of users; let i = index">
                <td>{{ i + 1 }}</td>
                <td>
                  <strong>{{ u.fullName }}</strong>
                </td>
                <td>{{ u.email }}</td>
                <td>
                  <span class="role-badge role-{{ u.role.toLowerCase() }}">{{ u.role }}</span>
                </td>
                <td>
                  <span class="badge" [class.active]="u.isActive" [class.inactive]="!u.isActive">{{
                    u.isActive ? 'Active' : 'Inactive'
                  }}</span>
                </td>
                <td>{{ u.createdAt | date: 'MMM d, y' }}</td>
                <td>
                  <button
                    (click)="toggleActive(u)"
                    class="btn-toggle"
                    [class.deactivate]="u.isActive"
                  >
                    {{ u.isActive ? 'Deactivate' : 'Activate' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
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
        max-width: 1280px;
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
      .loading-state {
        text-align: center;
        padding: 80px;
        color: #888;
      }
      .table-wrapper {
        background: #fff;
        border: 1px solid #e8e8e8;
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 700px;
      }
      thead {
        background: #1a1a2e;
      }
      th {
        padding: 14px 16px;
        text-align: left;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #e0e0e0;
      }
      td {
        padding: 13px 16px;
        font-size: 14px;
        color: #444;
        border-bottom: 1px solid #f5f5f5;
      }
      tr:last-child td {
        border-bottom: none;
      }
      tr:hover td {
        background: #fafafa;
      }
      .role-badge {
        display: inline-block;
        padding: 2px 9px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.3px;
      }
      .role-badge.role-admin {
        background: #1a1a2e;
        color: #e8c84a;
      }
      .role-badge.role-employer {
        background: #eaf4fd;
        color: #2471a3;
        border: 1px solid #aed6f1;
      }
      .role-badge.role-candidate {
        background: #f0fff4;
        color: #1e8449;
        border: 1px solid #a9dfbf;
      }
      .badge {
        display: inline-block;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
      }
      .badge.active {
        background: #f0fff4;
        color: #1e8449;
        border: 1px solid #a9dfbf;
      }
      .badge.inactive {
        background: #f5f5f5;
        color: #888;
        border: 1px solid #ddd;
      }
      .btn-toggle {
        border: none;
        padding: 6px 14px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-toggle:not(.deactivate) {
        background: #1e8449;
        color: #fff;
      }
      .btn-toggle.deactivate {
        background: #c0392b;
        color: #fff;
      }
    `,
  ],
})
export class AdminUsersComponent implements OnInit {
  users: UserDto[] = [];
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getUsers().subscribe({
      next: (u) => {
        this.users = u;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  toggleActive(user: UserDto): void {
    this.adminService
      .toggleUser(user.id)
      .subscribe({ next: () => (user.isActive = !user.isActive) });
  }
}
