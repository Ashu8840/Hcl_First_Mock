using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services;

public interface IApplicationService
{
    Task<ApplicationResponseDto> ApplyAsync(int candidateId, CreateApplicationDto dto);
    Task<List<ApplicationResponseDto>> GetApplicationsByCandidate(int candidateId);
    Task<List<ApplicationResponseDto>> GetApplicationsByJob(int jobId, int employerId);
    Task<ApplicationResponseDto> UpdateStatusAsync(int applicationId, int employerId, UpdateApplicationStatusDto dto);
    Task<ApplicationResponseDto?> GetByIdAsync(int id);
}

public class ApplicationService : IApplicationService
{
    private readonly JobportalContext _context;

    public ApplicationService(JobportalContext context)
    {
        _context = context;
    }

    public async Task<ApplicationResponseDto> ApplyAsync(int candidateId, CreateApplicationDto dto)
    {
        // Verify the job exists and is active
        var job = await _context.Jobs.FirstOrDefaultAsync(j => j.Id == dto.JobId && j.IsActive == true);
        if (job == null)
            throw new Exception("Job not found or is no longer active.");

        // Verify resume belongs to candidate
        var resume = await _context.Resumes.FirstOrDefaultAsync(r => r.Id == dto.ResumeId && r.CandidateId == candidateId);
        if (resume == null)
            throw new Exception("Resume not found or does not belong to you.");

        // Check if already applied
        if (await _context.Applications.AnyAsync(a => a.JobId == dto.JobId && a.CandidateId == candidateId))
            throw new Exception("You have already applied for this job.");

        var application = new Application
        {
            JobId = dto.JobId,
            CandidateId = candidateId,
            ResumeId = dto.ResumeId,
            Status = "Pending",
            AppliedAt = DateTime.UtcNow
        };

        _context.Applications.Add(application);
        await _context.SaveChangesAsync();

        // Reload with navigation properties
        await _context.Entry(application).Reference(a => a.Job).Query().Include(j => j.Employer).LoadAsync();
        await _context.Entry(application).Reference(a => a.Candidate).LoadAsync();
        await _context.Entry(application).Reference(a => a.Resume).LoadAsync();

        return MapToDto(application);
    }

    public async Task<List<ApplicationResponseDto>> GetApplicationsByCandidate(int candidateId)
    {
        return await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .Where(a => a.CandidateId == candidateId)
            .OrderByDescending(a => a.AppliedAt)
            .Select(a => MapToDto(a))
            .ToListAsync();
    }

    public async Task<List<ApplicationResponseDto>> GetApplicationsByJob(int jobId, int employerId)
    {
        // Verify job belongs to employer
        var job = await _context.Jobs.FirstOrDefaultAsync(j => j.Id == jobId && j.EmployerId == employerId);
        if (job == null)
            throw new Exception("Job not found or you do not own this job.");

        return await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .Where(a => a.JobId == jobId)
            .OrderByDescending(a => a.AppliedAt)
            .Select(a => MapToDto(a))
            .ToListAsync();
    }

    public async Task<ApplicationResponseDto> UpdateStatusAsync(int applicationId, int employerId, UpdateApplicationStatusDto dto)
    {
        var application = await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .FirstOrDefaultAsync(a => a.Id == applicationId);

        if (application == null)
            throw new Exception("Application not found.");

        // Verify the employer owns the job
        if (application.Job.EmployerId != employerId)
            throw new Exception("You do not have permission to update this application.");

        var validStatuses = new[] { "Pending", "Reviewed", "Shortlisted", "Rejected", "Accepted" };
        if (!validStatuses.Contains(dto.Status))
            throw new Exception($"Invalid status. Valid statuses: {string.Join(", ", validStatuses)}");

        application.Status = dto.Status;
        await _context.SaveChangesAsync();

        return MapToDto(application);
    }

    public async Task<ApplicationResponseDto?> GetByIdAsync(int id)
    {
        var application = await _context.Applications
            .Include(a => a.Job).ThenInclude(j => j.Employer)
            .Include(a => a.Candidate)
            .Include(a => a.Resume)
            .FirstOrDefaultAsync(a => a.Id == id);

        return application == null ? null : MapToDto(application);
    }

    private static ApplicationResponseDto MapToDto(Application a) => new()
    {
        Id = a.Id,
        JobId = a.JobId,
        JobTitle = a.Job?.Title ?? "",
        CandidateId = a.CandidateId,
        CandidateName = a.Candidate?.FullName ?? "",
        CandidateEmail = a.Candidate?.Email ?? "",
        EmployerName = a.Job?.Employer?.FullName ?? "",
        ResumeId = a.ResumeId,
        ResumeFilePath = a.Resume?.FilePath ?? "",
        Status = a.Status,
        AppliedAt = a.AppliedAt
    };
}
