import { Routes } from "@angular/router";
import { authGuard, guestGuard, roleGuard } from "./guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "login",
    canActivate: [guestGuard],
    loadComponent: () =>
      import("./pages/auth/login/login.component").then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: "register",
    canActivate: [guestGuard],
    loadComponent: () =>
      import("./pages/auth/register/register.component").then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: "jobs",
    loadComponent: () =>
      import("./pages/jobs/job-list/job-list.component").then(
        (m) => m.JobListComponent,
      ),
  },
  {
    path: "jobs/:id",
    loadComponent: () =>
      import("./pages/jobs/job-detail/job-detail.component").then(
        (m) => m.JobDetailComponent,
      ),
  },
  {
    path: "candidate",
    canActivate: [authGuard, roleGuard(["Candidate"])],
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./pages/candidate/dashboard/dashboard.component").then(
            (m) => m.CandidateDashboardComponent,
          ),
      },
      {
        path: "applications",
        loadComponent: () =>
          import("./pages/candidate/applications/applications.component").then(
            (m) => m.CandidateApplicationsComponent,
          ),
      },
      {
        path: "resumes",
        loadComponent: () =>
          import("./pages/candidate/resumes/resumes.component").then(
            (m) => m.CandidateResumesComponent,
          ),
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
  {
    path: "employer",
    canActivate: [authGuard, roleGuard(["Employer"])],
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./pages/employer/dashboard/dashboard.component").then(
            (m) => m.EmployerDashboardComponent,
          ),
      },
      {
        path: "my-jobs",
        loadComponent: () =>
          import("./pages/employer/my-jobs/my-jobs.component").then(
            (m) => m.EmployerMyJobsComponent,
          ),
      },
      {
        path: "post-job",
        loadComponent: () =>
          import("./pages/employer/post-job/post-job.component").then(
            (m) => m.EmployerPostJobComponent,
          ),
      },
      {
        path: "applicants",
        loadComponent: () =>
          import("./pages/employer/applicants/applicants.component").then(
            (m) => m.EmployerApplicantsComponent,
          ),
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
  {
    path: "admin",
    canActivate: [authGuard, roleGuard(["Admin"])],
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./pages/admin/dashboard/dashboard.component").then(
            (m) => m.AdminDashboardComponent,
          ),
      },
      {
        path: "users",
        loadComponent: () =>
          import("./pages/admin/users/users.component").then(
            (m) => m.AdminUsersComponent,
          ),
      },
      {
        path: "jobs",
        loadComponent: () =>
          import("./pages/admin/jobs/jobs.component").then(
            (m) => m.AdminJobsComponent,
          ),
      },
      {
        path: "applications",
        loadComponent: () =>
          import("./pages/admin/applications/applications.component").then(
            (m) => m.AdminApplicationsComponent,
          ),
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
  { path: "**", redirectTo: "" },
];
