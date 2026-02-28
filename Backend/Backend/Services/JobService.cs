using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services;

public interface IJobService
{
    Task<List<JobResponseDto>> GetAllJobsAsync(string? search, string? location);
    Task<JobResponseDto?> GetJobByIdAsync(int id);
    Task<List<JobResponseDto>> GetJobsByEmployerAsync(int employerId);
    Task<JobResponseDto> CreateJobAsync(int employerId, CreateJobDto dto);
    Task<JobResponseDto> UpdateJobAsync(int employerId, int jobId, UpdateJobDto dto);
    Task DeleteJobAsync(int employerId, int jobId);
}

public class JobService : IJobService
{
    private readonly JobportalContext _context;

    public JobService(JobportalContext context)
    {
        _context = context;
    }

    public async Task<List<JobResponseDto>> GetAllJobsAsync(string? search, string? location)
    {
        var query = _context.Jobs
            .Include(j => j.Employer)
            .Include(j => j.Applications)
            .Where(j => j.IsActive == true)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(j => j.Title.Contains(search) || (j.Description != null && j.Description.Contains(search)));

        if (!string.IsNullOrWhiteSpace(location))
            query = query.Where(j => j.Location != null && j.Location.Contains(location));

        return await query.OrderByDescending(j => j.CreatedAt)
            .Select(j => MapToDto(j))
            .ToListAsync();
    }

    public async Task<JobResponseDto?> GetJobByIdAsync(int id)
    {
        var job = await _context.Jobs
            .Include(j => j.Employer)
            .Include(j => j.Applications)
            .FirstOrDefaultAsync(j => j.Id == id);

        return job == null ? null : MapToDto(job);
    }

    public async Task<List<JobResponseDto>> GetJobsByEmployerAsync(int employerId)
    {
        return await _context.Jobs
            .Include(j => j.Employer)
            .Include(j => j.Applications)
            .Where(j => j.EmployerId == employerId)
            .OrderByDescending(j => j.CreatedAt)
            .Select(j => MapToDto(j))
            .ToListAsync();
    }

    public async Task<JobResponseDto> CreateJobAsync(int employerId, CreateJobDto dto)
    {
        var job = new Job
        {
            Title = dto.Title,
            Description = dto.Description,
            Location = dto.Location,
            Salary = dto.Salary,
            EmployerId = employerId,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        _context.Jobs.Add(job);
        await _context.SaveChangesAsync();

        // Reload with navigation properties
        await _context.Entry(job).Reference(j => j.Employer).LoadAsync();

        return MapToDto(job);
    }

    public async Task<JobResponseDto> UpdateJobAsync(int employerId, int jobId, UpdateJobDto dto)
    {
        var job = await _context.Jobs.Include(j => j.Employer).Include(j => j.Applications)
            .FirstOrDefaultAsync(j => j.Id == jobId && j.EmployerId == employerId);

        if (job == null)
            throw new Exception("Job not found or you do not own this job.");

        if (dto.Title != null) job.Title = dto.Title;
        if (dto.Description != null) job.Description = dto.Description;
        if (dto.Location != null) job.Location = dto.Location;
        if (dto.Salary.HasValue) job.Salary = dto.Salary;
        if (dto.IsActive.HasValue) job.IsActive = dto.IsActive;

        await _context.SaveChangesAsync();
        return MapToDto(job);
    }

    public async Task DeleteJobAsync(int employerId, int jobId)
    {
        var job = await _context.Jobs.FirstOrDefaultAsync(j => j.Id == jobId && j.EmployerId == employerId);
        if (job == null)
            throw new Exception("Job not found or you do not own this job.");

        _context.Jobs.Remove(job);
        await _context.SaveChangesAsync();
    }

    private static JobResponseDto MapToDto(Job j) => new()
    {
        Id = j.Id,
        Title = j.Title,
        Description = j.Description,
        Location = j.Location,
        Salary = j.Salary,
        IsActive = j.IsActive,
        CreatedAt = j.CreatedAt,
        EmployerId = j.EmployerId,
        EmployerName = j.Employer?.FullName ?? "",
        ApplicationCount = j.Applications?.Count ?? 0
    };
}
