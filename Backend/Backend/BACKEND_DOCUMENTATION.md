# Job Portal Backend — Complete Documentation

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Database Design](#4-database-design)
5. [Authentication & Authorization (JWT)](#5-authentication--authorization-jwt)
6. [API Endpoints Reference](#6-api-endpoints-reference)
7. [DTOs (Data Transfer Objects)](#7-dtos-data-transfer-objects)
8. [Services Layer](#8-services-layer)
9. [Controllers Layer](#9-controllers-layer)
10. [Role-Based Access Control](#10-role-based-access-control)
11. [Resume Upload Logic](#11-resume-upload-logic)
12. [Key Configuration Files](#12-key-configuration-files)
13. [NuGet Packages Used](#13-nuget-packages-used)
14. [CORS Configuration](#14-cors-configuration)
15. [Common Interview Questions & Answers](#15-common-interview-questions--answers)

---

## 1. Project Overview

A **Job Portal REST API** built with ASP.NET Core (.NET 10) that allows:

- **Admins** to manage the entire platform (users, jobs, applications)
- **Employers** to post and manage job listings, view applicants
- **Candidates** to search jobs, upload resumes, apply for jobs, and track application status

---

## 2. Tech Stack

| Layer             | Technology                 |
| ----------------- | -------------------------- |
| Framework         | ASP.NET Core 10 (Web API)  |
| ORM               | Entity Framework Core 10   |
| Database          | MySQL                      |
| Authentication    | JWT Bearer Tokens          |
| Password Hashing  | BCrypt.Net-Next            |
| API Documentation | Swagger / Swashbuckle 10.x |
| OpenAPI Spec      | Microsoft.OpenApi 2.4.1    |

---

## 3. Project Structure

```
Backend/
├── Controllers/
│   ├── AuthController.cs          # Register & Login
│   ├── JobsController.cs          # Job CRUD
│   ├── ApplicationsController.cs  # Apply, track, update status
│   ├── ResumesController.cs       # Upload, list, download, delete
│   └── AdminController.cs         # Admin panel endpoints
├── DTOs/
│   ├── AuthDTOs.cs                # RegisterDto, LoginDto, AuthResponseDto
│   ├── JobDTOs.cs                 # CreateJobDto, UpdateJobDto, JobResponseDto
│   ├── ApplicationDTOs.cs         # CreateApplicationDto, UpdateApplicationStatusDto, ApplicationResponseDto
│   ├── ResumeDTOs.cs              # ResumeResponseDto
│   └── AdminDTOs.cs               # UserResponseDto, DashboardDto
├── Models/                        # EF Core scaffolded models
│   ├── User.cs
│   ├── Job.cs
│   ├── Application.cs
│   ├── Resume.cs
│   ├── Role.cs
│   └── JobportalContext.cs
├── Services/
│   ├── AuthService.cs
│   ├── JobService.cs
│   ├── ApplicationService.cs
│   ├── ResumeService.cs
│   └── AdminService.cs
├── appsettings.json               # JWT config, DB connection string
└── Program.cs                     # DI, JWT middleware, Swagger, CORS
```

---

## 4. Database Design

### Tables & Relationships

#### `roles`

| Column   | Type        | Notes                                     |
| -------- | ----------- | ----------------------------------------- |
| Id       | INT (PK)    | Auto increment                            |
| RoleName | VARCHAR(50) | Unique — "Admin", "Employer", "Candidate" |

#### `users`

| Column       | Type                | Notes                      |
| ------------ | ------------------- | -------------------------- |
| Id           | INT (PK)            | Auto increment             |
| FullName     | VARCHAR(150)        |                            |
| Email        | VARCHAR(150)        | Unique                     |
| PasswordHash | VARCHAR(255)        | BCrypt hashed              |
| RoleId       | INT (FK → roles.Id) |                            |
| IsActive     | BOOL                | Default: 1                 |
| CreatedAt    | DATETIME            | Default: CURRENT_TIMESTAMP |

#### `jobs`

| Column      | Type                | Notes                      |
| ----------- | ------------------- | -------------------------- |
| Id          | INT (PK)            |                            |
| Title       | VARCHAR(150)        |                            |
| Description | TEXT                |                            |
| Location    | VARCHAR(100)        |                            |
| Salary      | DECIMAL(12)         |                            |
| EmployerId  | INT (FK → users.Id) | Only Employer role users   |
| IsActive    | BOOL                | Default: 1                 |
| CreatedAt   | DATETIME            | Default: CURRENT_TIMESTAMP |

#### `resumes`

| Column      | Type                | Notes                      |
| ----------- | ------------------- | -------------------------- |
| Id          | INT (PK)            |                            |
| CandidateId | INT (FK → users.Id) |                            |
| FilePath    | VARCHAR(255)        | Relative path on server    |
| UploadedAt  | DATETIME            | Default: CURRENT_TIMESTAMP |

#### `applications`

| Column      | Type                  | Notes                      |
| ----------- | --------------------- | -------------------------- |
| Id          | INT (PK)              |                            |
| JobId       | INT (FK → jobs.Id)    |                            |
| CandidateId | INT (FK → users.Id)   |                            |
| ResumeId    | INT (FK → resumes.Id) |                            |
| Status      | VARCHAR(50)           | Default: "Pending"         |
| AppliedAt   | DATETIME              | Default: CURRENT_TIMESTAMP |

> **Unique Constraint:** `(JobId, CandidateId)` — a candidate can only apply once per job.

### Entity Relationships

```
Role       ──< User
User       ──< Job         (as Employer)
User       ──< Application (as Candidate)
User       ──< Resume      (as Candidate)
Job        ──< Application
Resume     ──< Application
```

---

## 5. Authentication & Authorization (JWT)

### How JWT Works in This Project

1. User calls `POST /api/auth/register` or `POST /api/auth/login`
2. Server validates credentials, hashes/verifies password with **BCrypt**
3. Server generates a **JWT token** with claims:
   - `NameIdentifier` → User's `Id`
   - `Email` → User's email
   - `Name` → User's full name
   - `Role` → e.g., `"Admin"`, `"Employer"`, `"Candidate"`
4. Client stores the token and sends it in every request as:
   ```
   Authorization: Bearer <token>
   ```
5. ASP.NET Core JWT middleware validates the token on every request

### JWT Token Structure

```
Header:    { alg: "HS256", typ: "JWT" }
Payload:   { nameid: "1", email: "...", unique_name: "...", role: "Employer", exp: ... }
Signature: HMACSHA256(base64(header) + "." + base64(payload), secret)
```

### JWT Configuration (`appsettings.json`)

```json
"Jwt": {
  "Key":         "YourSuperSecretKeyThatIsAtLeast32CharactersLong!!",
  "Issuer":      "JobPortalAPI",
  "Audience":    "JobPortalClient",
  "ExpireHours": "24"
}
```

### JWT Setup in `Program.cs`

```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => {
        options.TokenValidationParameters = new TokenValidationParameters {
            ValidateIssuer           = true,
            ValidateAudience         = true,
            ValidateLifetime         = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer              = jwtSettings["Issuer"],
            ValidAudience            = jwtSettings["Audience"],
            IssuerSigningKey         = new SymmetricSecurityKey(key)
        };
    });
```

### Password Hashing

- **BCrypt** is used to hash passwords at registration:
  ```csharp
  BCrypt.Net.BCrypt.HashPassword(dto.Password)
  ```
- Verified at login:
  ```csharp
  BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash)
  ```
- BCrypt is **one-way** — you cannot reverse the hash. It also includes a built-in **salt**.

---

## 6. API Endpoints Reference

### Auth Endpoints (Public — No Token Required)

| Method | Endpoint             | Description                                    |
| ------ | -------------------- | ---------------------------------------------- |
| POST   | `/api/auth/register` | Register a new user (Admin/Employer/Candidate) |
| POST   | `/api/auth/login`    | Login and receive JWT token                    |

---

### Jobs Endpoints

| Method | Endpoint             | Auth Required | Role     |
| ------ | -------------------- | ------------- | -------- |
| GET    | `/api/jobs`          | No            | Public   |
| GET    | `/api/jobs/{id}`     | No            | Public   |
| GET    | `/api/jobs/employer` | Yes           | Employer |
| POST   | `/api/jobs`          | Yes           | Employer |
| PUT    | `/api/jobs/{id}`     | Yes           | Employer |
| DELETE | `/api/jobs/{id}`     | Yes           | Employer |

**Query Parameters for GET `/api/jobs`:**

- `search` — search by title or description keyword
- `location` — filter by location

---

### Applications Endpoints

| Method | Endpoint                        | Auth Required | Role               |
| ------ | ------------------------------- | ------------- | ------------------ |
| POST   | `/api/applications`             | Yes           | Candidate          |
| GET    | `/api/applications`             | Yes           | Candidate          |
| GET    | `/api/applications/{id}`        | Yes           | Candidate/Employer |
| GET    | `/api/applications/job/{jobId}` | Yes           | Employer           |
| PUT    | `/api/applications/{id}/status` | Yes           | Employer           |

**Application Status Values:** `Pending` → `Reviewed` → `Shortlisted` → `Rejected` / `Accepted`

---

### Resumes Endpoints

| Method | Endpoint                     | Auth Required | Role              |
| ------ | ---------------------------- | ------------- | ----------------- |
| POST   | `/api/resumes/upload`        | Yes           | Candidate         |
| GET    | `/api/resumes`               | Yes           | Candidate         |
| GET    | `/api/resumes/download/{id}` | Yes           | Any authenticated |
| DELETE | `/api/resumes/{id}`          | Yes           | Candidate         |

**Allowed file types:** `.pdf`, `.doc`, `.docx`

---

### Admin Endpoints

| Method | Endpoint                              | Auth Required | Role  |
| ------ | ------------------------------------- | ------------- | ----- |
| GET    | `/api/admin/dashboard`                | Yes           | Admin |
| GET    | `/api/admin/users`                    | Yes           | Admin |
| PUT    | `/api/admin/users/{id}/toggle`        | Yes           | Admin |
| GET    | `/api/admin/jobs`                     | Yes           | Admin |
| DELETE | `/api/admin/jobs/{id}`                | Yes           | Admin |
| GET    | `/api/admin/applications`             | Yes           | Admin |
| PUT    | `/api/admin/applications/{id}/status` | Yes           | Admin |

---

## 7. DTOs (Data Transfer Objects)

DTOs are used to **decouple the API contract from the internal database models**. They control exactly what data comes in (request) and goes out (response).

### Auth DTOs

```csharp
RegisterDto {
    FullName    // Required, max 150 chars
    Email       // Required, valid email
    Password    // Required, min 6 chars
    Role        // Required: "Admin" | "Employer" | "Candidate"
}

LoginDto {
    Email
    Password
}

AuthResponseDto {   // Returned on successful register/login
    UserId
    FullName
    Email
    Role
    Token           // JWT token string
}
```

### Job DTOs

```csharp
CreateJobDto {
    Title           // Required
    Description
    Location
    Salary
}

UpdateJobDto {      // All fields optional (partial update)
    Title, Description, Location, Salary, IsActive
}

JobResponseDto {
    Id, Title, Description, Location, Salary
    IsActive, CreatedAt
    EmployerId, EmployerName
    ApplicationCount    // Total applications for this job
}
```

### Application DTOs

```csharp
CreateApplicationDto {
    JobId       // Required
    ResumeId    // Required — must belong to the candidate
}

UpdateApplicationStatusDto {
    Status      // "Pending" | "Reviewed" | "Shortlisted" | "Rejected" | "Accepted"
}

ApplicationResponseDto {
    Id, JobId, JobTitle
    CandidateId, CandidateName, CandidateEmail
    ResumeId, ResumeFilePath
    Status, AppliedAt
}
```

### Admin DTOs

```csharp
DashboardDto {
    TotalUsers, TotalJobs, TotalApplications
    ActiveJobs, TotalEmployers, TotalCandidates
}

UserResponseDto {
    Id, FullName, Email, Role, IsActive, CreatedAt
}
```

---

## 8. Services Layer

The **Service Layer** contains all business logic. Controllers are thin — they just call services and return HTTP responses.

### `AuthService`

- **`RegisterAsync(dto)`** — validates email uniqueness, finds role, hashes password, saves user, generates JWT
- **`LoginAsync(dto)`** — finds user by email, verifies BCrypt hash, checks IsActive, generates JWT
- **`GenerateJwtToken(user, role)`** — private method, builds claims array, creates `JwtSecurityToken`, returns string

### `JobService`

- **`GetAllJobsAsync(search, location)`** — returns active jobs with optional search/filter
- **`GetJobByIdAsync(id)`** — single job detail
- **`GetJobsByEmployerAsync(employerId)`** — employer's own listings
- **`CreateJobAsync(employerId, dto)`** — creates job, sets EmployerId, returns DTO
- **`UpdateJobAsync(employerId, jobId, dto)`** — ownership check, partial update
- **`DeleteJobAsync(employerId, jobId)`** — ownership check, removes record

### `ApplicationService`

- **`ApplyAsync(candidateId, dto)`** — validates job is active, resume belongs to candidate, no duplicate application
- **`GetApplicationsByCandidate(candidateId)`** — candidate's application history
- **`GetApplicationsByJob(jobId, employerId)`** — employer views applicants (ownership verified)
- **`UpdateStatusAsync(applicationId, employerId, dto)`** — employer updates status (ownership verified)
- **`GetByIdAsync(id)`** — single application detail

### `ResumeService`

- **`UploadAsync(candidateId, file)`** — validates extension (.pdf/.doc/.docx), saves to `Uploads/Resumes/`, stores path in DB
- **`GetByCandidateAsync(candidateId)`** — candidate's resumes list
- **`DeleteAsync(candidateId, resumeId)`** — checks ownership, prevents delete if resume is used in application, deletes file + record
- **`GetResumeEntityAsync(resumeId)`** — used by download endpoint

### `AdminService`

- **`GetDashboardAsync()`** — aggregated counts via EF queries
- **`GetAllUsersAsync()`** — all users with roles
- **`ToggleUserActiveAsync(userId)`** — flips `IsActive` boolean
- **`GetAllJobsAdminAsync()`** — all jobs regardless of active status
- **`DeleteJobAdminAsync(jobId)`** — admin can delete any job
- **`GetAllApplicationsAsync()`** — all applications
- **`UpdateApplicationStatusAdminAsync(id, dto)`** — admin can update any application status

---

## 9. Controllers Layer

Each controller follows these conventions:

- `[ApiController]` — enables model validation, automatic 400 responses
- `[Route("api/[controller]")]` — convention-based routing
- `[Authorize]` / `[Authorize(Roles = "rolename")]` — JWT protection
- `try/catch` around service calls → `BadRequest` with message on exception

### Extracting User Identity from JWT

```csharp
private int GetUserId()
{
    return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
```

The `ClaimTypes.NameIdentifier` claim was set in the JWT with the user's `Id` during token generation.

---

## 10. Role-Based Access Control

Three roles are seeded in the `roles` table:

| Role          | Permissions                                                                          |
| ------------- | ------------------------------------------------------------------------------------ |
| **Admin**     | Full access — manage all users, jobs, applications                                   |
| **Employer**  | Create/edit/delete own jobs, view applicants for own jobs, update application status |
| **Candidate** | Upload resumes, apply for jobs, view own applications                                |

### How RBAC Works

- Role is stored as a **JWT claim**: `ClaimTypes.Role`
- `[Authorize(Roles = "Employer")]` attribute checks this claim
- If role doesn't match → **403 Forbidden**
- If no token → **401 Unauthorized**

### Security Rules Enforced in Services

- Employers can only edit/delete **their own** jobs (EmployerId check)
- Employers can only view applications for **their own** jobs
- Candidates can only apply with **their own** resumes (CandidateId check)
- Candidates cannot apply to the **same job twice** (unique constraint + service check)

---

## 11. Resume Upload Logic

```
POST /api/resumes/upload
Content-Type: multipart/form-data
Authorization: Bearer <token>
Body: file (IFormFile)
```

**Server-side flow:**

1. Validate file is not null/empty
2. Check extension is `.pdf`, `.doc`, or `.docx`
3. Create directory `{ContentRoot}/Uploads/Resumes/` if not exists
4. Generate unique filename: `{candidateId}_{guid}{extension}`
5. Write file to disk using `FileStream`
6. Save relative path `Uploads/Resumes/{filename}` to the `resumes` table
7. Return `ResumeResponseDto`

**Download:**

```
GET /api/resumes/download/{id}
```

Uses `PhysicalFile()` to stream the file from disk with `application/octet-stream` content type.

---

## 12. Key Configuration Files

### `appsettings.json`

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "server=localhost;port=3306;database=jobportal;user=root;password=***;"
  },
  "Jwt": {
    "Key": "YourSuperSecretKeyThatIsAtLeast32CharactersLong!!",
    "Issuer": "JobPortalAPI",
    "Audience": "JobPortalClient",
    "ExpireHours": "24"
  }
}
```

### `Program.cs` — Middleware Pipeline Order

```
1. UseHttpsRedirection
2. UseStaticFiles         ← for serving resume files
3. UseCors("AllowAngular") ← must be before auth
4. UseAuthentication       ← reads JWT token
5. UseAuthorization        ← enforces [Authorize] attributes
6. MapControllers
```

> **Important:** `UseAuthentication()` must come **before** `UseAuthorization()`.

---

## 13. NuGet Packages Used

| Package                                                  | Purpose                     |
| -------------------------------------------------------- | --------------------------- |
| `Microsoft.EntityFrameworkCore` (10.0.3)                 | ORM base                    |
| `Microsoft.EntityFrameworkCore.Tools`                    | Migrations / Scaffolding    |
| `MySql.EntityFrameworkCore` (10.0.1)                     | MySQL provider              |
| `Microsoft.AspNetCore.Authentication.JwtBearer` (10.0.3) | JWT middleware              |
| `System.IdentityModel.Tokens.Jwt` (8.x)                  | JWT token generation        |
| `BCrypt.Net-Next` (4.x)                                  | Password hashing            |
| `Swashbuckle.AspNetCore` (10.1.4)                        | Swagger UI                  |
| `Microsoft.OpenApi` (2.4.1)                              | OpenAPI document model      |
| `Microsoft.AspNetCore.OpenApi` (10.0.3)                  | ASP.NET OpenAPI integration |

---

## 14. CORS Configuration

```csharp
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAngular", policy => {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

- Allows requests from Angular dev server (`localhost:4200`)
- Add production URL when deploying

---

## 15. Common Interview Questions & Answers

---

### Q1: What is JWT and how does it work?

**A:** JWT (JSON Web Token) is a compact, self-contained token for securely transmitting information between parties. It has three parts:

- **Header** — algorithm (HS256) and type
- **Payload** — claims (user id, email, role, expiry)
- **Signature** — HMAC of header+payload using a secret key

The server issues a JWT on login. The client sends it in every request header (`Authorization: Bearer <token>`). The server validates the signature — no database lookup needed on every request.

---

### Q2: Why BCrypt for password hashing?

**A:** BCrypt is a **one-way adaptive hash function** designed for passwords. Key advantages:

- Includes built-in **salt** (prevents rainbow table attacks)
- **Slow by design** (configurable work factor) — makes brute force expensive
- Unlike MD5/SHA1, it's not reversible
- `BCrypt.Verify()` safely compares plain text to hash

---

### Q3: What is the difference between Authentication and Authorization?

**A:**

- **Authentication** — Who are you? (Verifying identity via JWT token)
- **Authorization** — What can you do? (Checking role claims via `[Authorize(Roles = "...")]`)

In ASP.NET Core, `UseAuthentication()` parses the token and populates `User.Identity`. `UseAuthorization()` then enforces access rules.

---

### Q4: Why use DTOs instead of returning Model/Entity objects directly?

**A:**

- **Security** — Prevent exposing sensitive fields like `PasswordHash`
- **Decoupling** — API contract is independent of DB schema changes
- **Validation** — DTOs carry `[Required]`, `[MaxLength]` etc. attributes
- **Flexibility** — Response DTOs can include computed fields like `ApplicationCount`

---

### Q5: What is the Service Layer pattern and why use it?

**A:** The service layer separates **business logic** from controller (HTTP) concerns and data access (EF). Benefits:

- **Testability** — Services can be unit tested without HTTP context
- **Reusability** — Same service method can be called from multiple controllers
- **Single Responsibility** — Controllers only handle HTTP; services handle logic

Registered with DI as `Scoped` (new instance per HTTP request).

---

### Q6: What is Dependency Injection and how is it used here?

**A:** DI is a design pattern where dependencies are provided externally instead of being created by the class. In ASP.NET Core:

```csharp
builder.Services.AddScoped<IAuthService, AuthService>();
```

The framework automatically injects `IAuthService` into `AuthController`'s constructor. Benefits: loose coupling, easy to swap implementations, better testability.

---

### Q7: What is the difference between Scoped, Transient, and Singleton lifetimes?

**A:**
| Lifetime | Created | Use Case |
|---|---|---|
| **Singleton** | Once per app | Config, caches, stateless services |
| **Scoped** | Once per HTTP request | DB context, services with DB access |
| **Transient** | Every time injected | Lightweight stateless utilities |

Services here use `Scoped` since they depend on `DbContext` which is also `Scoped`.

---

### Q8: How does Role-Based Authorization work in ASP.NET Core?

**A:**

1. On login, role is embedded in the JWT as a claim (`ClaimTypes.Role`)
2. JWT middleware reads the token and creates a `ClaimsPrincipal` (the `User` object)
3. `[Authorize(Roles = "Employer")]` checks `User.IsInRole("Employer")`
4. If the role doesn't match, the framework returns **403 Forbidden**
5. If no token is present, it returns **401 Unauthorized**

---

### Q9: How do you prevent a candidate from applying to the same job twice?

**A:** Two layers of protection:

1. **Database level** — Unique constraint on `(JobId, CandidateId)` in the `applications` table
2. **Service level** — Before inserting, check: `AnyAsync(a => a.JobId == dto.JobId && a.CandidateId == candidateId)` and throw a meaningful exception

---

### Q10: How is resume file upload handled securely?

**A:**

- **Extension validation** — Only `.pdf`, `.doc`, `.docx` allowed (whitelist approach)
- **Unique filename** — `{candidateId}_{Guid.NewGuid()}{ext}` prevents path traversal and overwrites
- **Directory creation** — `Directory.CreateDirectory()` ensures the path exists
- **Ownership check** — Only the candidate who uploaded can delete their resume
- **Usage check** — Cannot delete a resume used in an active application

---

### Q11: What is Entity Framework Core and how is scaffolding used here?

**A:** EF Core is an ORM (Object-Relational Mapper) that maps C# classes to database tables. **Database-first scaffolding** was used:

```bash
dotnet ef dbcontext scaffold "connection_string" MySql.EntityFrameworkCore -o Models
```

This auto-generated the `User`, `Job`, `Application`, `Resume`, `Role` model classes and `JobportalContext` with all relationships, constraints, and navigation properties configured.

---

### Q12: What is CORS and why is it needed?

**A:** CORS (Cross-Origin Resource Sharing) is a browser security mechanism that blocks requests from a different origin (domain/port). Since Angular runs on `localhost:4200` and the API on `localhost:5000/7000`, the browser blocks the request without CORS headers. The server adds:

```
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
```

The middleware pipeline order matters — CORS must be registered **before** authentication middleware.

---

### Q13: What are the HTTP status codes used in this API?

| Code             | Meaning                            | When Used                             |
| ---------------- | ---------------------------------- | ------------------------------------- |
| 200 OK           | Success                            | GET, PUT responses                    |
| 201 Created      | Resource created                   | POST (register, create job, apply)    |
| 400 Bad Request  | Validation or business logic error | Invalid input, duplicate email        |
| 401 Unauthorized | No/invalid token                   | Missing JWT                           |
| 403 Forbidden    | Valid token, wrong role            | Candidate accessing employer endpoint |
| 404 Not Found    | Resource doesn't exist             | Job/user not found                    |

---

### Q14: How does Swagger work and how is Bearer token added?

**A:** Swashbuckle auto-generates Swagger UI from controller metadata. Bearer auth is added via:

```csharp
c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme {
    Type = SecuritySchemeType.ApiKey,
    Name = "Authorization",
    In = ParameterLocation.Header,
    Scheme = "Bearer"
});
```

In Swagger UI, click **Authorize**, enter `Bearer <your_token>`, and all subsequent requests will include the header.

---

### Q15: What validations are applied on DTOs?

```
[Required]         → field must be present and non-null
[EmailAddress]     → must be a valid email format
[MaxLength(n)]     → string length limit
[MinLength(n)]     → minimum string length (e.g., password min 6)
```

With `[ApiController]`, if any validation fails, ASP.NET Core automatically returns a **400 Bad Request** with a validation error body — no manual check needed.

---

### Q16: Explain the overall request lifecycle in this API

```
1. Client sends HTTP request with JWT in Authorization header
2. ASP.NET Core routing matches URL to a Controller action
3. JWT Middleware validates the token → populates User (ClaimsPrincipal)
4. Authorization middleware checks [Authorize] attributes
5. Model Binding deserializes request body into DTO
6. [ApiController] runs Data Annotation validation
7. Controller action calls the appropriate Service method
8. Service executes business logic using EF Core (DbContext)
9. EF Core translates LINQ to SQL and queries MySQL
10. Service maps result to Response DTO
11. Controller returns IActionResult (Ok, BadRequest, etc.)
12. ASP.NET Core serializes the DTO to JSON and sends the response
```
