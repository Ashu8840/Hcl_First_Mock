using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services;

public interface IResumeService
{
    Task<ResumeResponseDto> UploadAsync(int candidateId, IFormFile file);
    Task<List<ResumeResponseDto>> GetByCandidateAsync(int candidateId);
    Task DeleteAsync(int candidateId, int resumeId);
    Task<Resume?> GetResumeEntityAsync(int resumeId);
}

public class ResumeService : IResumeService
{
    private readonly JobportalContext _context;
    private readonly IWebHostEnvironment _env;

    public ResumeService(JobportalContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    public async Task<ResumeResponseDto> UploadAsync(int candidateId, IFormFile file)
    {
        if (file == null || file.Length == 0)
            throw new Exception("No file uploaded.");

        var allowedExtensions = new[] { ".pdf", ".doc", ".docx" };
        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!allowedExtensions.Contains(ext))
            throw new Exception("Only PDF, DOC, and DOCX files are allowed.");

        // Create uploads directory
        var uploadsDir = Path.Combine(_env.ContentRootPath, "Uploads", "Resumes");
        Directory.CreateDirectory(uploadsDir);

        var fileName = $"{candidateId}_{Guid.NewGuid()}{ext}";
        var filePath = Path.Combine(uploadsDir, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        var resume = new Resume
        {
            CandidateId = candidateId,
            FilePath = $"Uploads/Resumes/{fileName}",
            UploadedAt = DateTime.UtcNow
        };

        _context.Resumes.Add(resume);
        await _context.SaveChangesAsync();

        return new ResumeResponseDto
        {
            Id = resume.Id,
            CandidateId = resume.CandidateId,
            FilePath = resume.FilePath,
            UploadedAt = resume.UploadedAt
        };
    }

    public async Task<List<ResumeResponseDto>> GetByCandidateAsync(int candidateId)
    {
        return await _context.Resumes
            .Where(r => r.CandidateId == candidateId)
            .OrderByDescending(r => r.UploadedAt)
            .Select(r => new ResumeResponseDto
            {
                Id = r.Id,
                CandidateId = r.CandidateId,
                FilePath = r.FilePath,
                UploadedAt = r.UploadedAt
            })
            .ToListAsync();
    }

    public async Task DeleteAsync(int candidateId, int resumeId)
    {
        var resume = await _context.Resumes.FirstOrDefaultAsync(r => r.Id == resumeId && r.CandidateId == candidateId);
        if (resume == null)
            throw new Exception("Resume not found or does not belong to you.");

        // Check if resume is used in any application
        if (await _context.Applications.AnyAsync(a => a.ResumeId == resumeId))
            throw new Exception("Cannot delete resume that is used in an application.");

        // Delete physical file
        var fullPath = Path.Combine(_env.ContentRootPath, resume.FilePath);
        if (File.Exists(fullPath))
            File.Delete(fullPath);

        _context.Resumes.Remove(resume);
        await _context.SaveChangesAsync();
    }

    public async Task<Resume?> GetResumeEntityAsync(int resumeId)
    {
        return await _context.Resumes.FirstOrDefaultAsync(r => r.Id == resumeId);
    }
}
