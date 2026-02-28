using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services;

public interface IAdminService
{
    Task<DashboardDto> GetDashboardAsync();
    Task<List<UserResponseDto>> GetAllUsersAsync();
    Task<UserResponseDto> ToggleUserActiveAsync(int userId);
    Task<List<JobResponseDto>> GetAllJobsAdminAsync();
    Task DeleteJobAdminAsync(int jobId);
    Task<List<ApplicationResponseDto>> GetAllApplicationsAsync();
    Task<ApplicationResponseDto> UpdateApplicationStatusAdminAsync(int applicationId, UpdateApplicationStatusDto dto);
}

public class AdminService : IAdminService
{
    private readonly JobportalContext _context;

    public AdminService(JobportalContext context)
    {
        _context = context;
    }

    public async Task<DashboardDto> GetDashboardAsync()
    {
        return new DashboardDto
        {
            TotalUsers = await _context.Users.CountAsync(),
            TotalJobs = await _context.Jobs.CountAsync(),
            TotalApplications = await _context.Applications.CountAsync(),
            ActiveJobs = await _context.Jobs.CountAsync(j => j.IsActive == true),
            TotalEmployers = await _context.Users.CountAsync(u => u.Role.RoleName == "Employer"),
            TotalCandidates = await _context.Users.CountAsync(u => u.Role.RoleName == "Candidate")
        };
    }

    public async Task<List<UserResponseDto>> GetAllUsersAsync()
    {
        return await _context.Users
            .Include(u => u.Role)
            .OrderByDescending(u => u.CreatedAt)
            .Select(u => new UserResponseDto
            {
                Id = u.Id,
                FullName = u.FullName,
                Email = u.Email,
                Role = u.Role.RoleName,
                IsActive = u.IsActive,
                CreatedAt = u.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<UserResponseDto> ToggleUserActiveAsync(int userId)
    {
        var user = await _context.Users.Include(u => u.Role).FirstOrDefaultAsync(u => u.Id == userId);
        if (user == null)
            throw new Exception("User not found.");

        user.IsActive = !(user.IsActive ?? true);
        await _context.SaveChangesAsync();

        return new UserResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            Role = user.Role.RoleName,
            IsActive = user.IsActive,
            CreatedAt = user.CreatedAt
        };
    }

    public async Task<List<JobResponseDto>> GetAllJobsAdminAsync()
    {
        return await _context.Jobs
            .Include(j => j.Employer)
            .Include(j => j.Applications)
            .OrderByDescending(j => j.CreatedAt)
            .Select(j => new JobResponseDto
            {
                Id = j.Id,
                Title = j.Title,
                Description = j.Description,
                Location = j.Location,
                Salary = j.Salary,
                IsActive = j.IsActive,
                CreatedAt = j.CreatedAt,
                EmployerId = j.EmployerId,
                EmployerName = j.Employer.FullName,
                ApplicationCount = j.Applications.Count
            })
            .ToListAsync();
    }

    public async Task DeleteJobAdminAsync(int jobId)
    {
        var job = await _context.Jobs.FirstOrDefaultAsync(j => j.Id == jobId);
        if (job == null)
            throw new Exception("Job not found.");

        _context.Jobs.Remove(job);
        await _context.SaveChangesAsync();
    }

    public async Task<List<ApplicationResponseDto>> GetAllApplicationsAsync()
    {
        return await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .OrderByDescending(a => a.AppliedAt)
            .Select(a => new ApplicationResponseDto
            {
                Id = a.Id,
                JobId = a.JobId,
                JobTitle = a.Job.Title,
                CandidateId = a.CandidateId,
                CandidateName = a.Candidate.FullName,
                CandidateEmail = a.Candidate.Email,
                EmployerName = a.Job.Employer.FullName,
                ResumeId = a.ResumeId,
                ResumeFilePath = a.Resume.FilePath,
                Status = a.Status,
                AppliedAt = a.AppliedAt
            })
            .ToListAsync();
    }

    public async Task<ApplicationResponseDto> UpdateApplicationStatusAdminAsync(int applicationId, UpdateApplicationStatusDto dto)
    {
        var application = await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .FirstOrDefaultAsync(a => a.Id == applicationId);

        if (application == null)
            throw new Exception("Application not found.");

        var validStatuses = new[] { "Pending", "Reviewed", "Shortlisted", "Rejected", "Accepted" };
        if (!validStatuses.Contains(dto.Status))
            throw new Exception($"Invalid status. Valid statuses: {string.Join(", ", validStatuses)}");

        application.Status = dto.Status;
        await _context.SaveChangesAsync();

        return new ApplicationResponseDto
        {
            Id = application.Id,
            JobId = application.JobId,
            JobTitle = application.Job.Title,
            CandidateId = application.CandidateId,
            CandidateName = application.Candidate.FullName,
            CandidateEmail = application.Candidate.Email,
            EmployerName = application.Job.Employer.FullName,
            ResumeId = application.ResumeId,
            ResumeFilePath = application.Resume.FilePath,
            Status = application.Status,
            AppliedAt = application.AppliedAt
        };
    }
}
