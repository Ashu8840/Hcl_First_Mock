using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs;

// ─── Apply for Job ───
public class CreateApplicationDto
{
    [Required]
    public int JobId { get; set; }

    [Required]
    public int ResumeId { get; set; }
}

// ─── Update application status (Employer / Admin) ───
public class UpdateApplicationStatusDto
{
    [Required]
    public string Status { get; set; } = null!; // Pending, Reviewed, Shortlisted, Rejected, Accepted
}

// ─── Application Response ───
public class ApplicationResponseDto
{
    public int Id { get; set; }
    public int JobId { get; set; }
    public string JobTitle { get; set; } = null!;
    public int CandidateId { get; set; }
    public string CandidateName { get; set; } = null!;
    public string CandidateEmail { get; set; } = null!;
    public string EmployerName { get; set; } = null!;
    public int ResumeId { get; set; }
    public string ResumeFilePath { get; set; } = null!;
    public string? Status { get; set; }
    public DateTime? AppliedAt { get; set; }
}
