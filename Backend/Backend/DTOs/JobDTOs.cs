using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs;

// ─── Create / Update Job ───
public class CreateJobDto
{
    [Required, MaxLength(150)]
    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    [MaxLength(100)]
    public string? Location { get; set; }

    public decimal? Salary { get; set; }
}

public class UpdateJobDto
{
    [MaxLength(150)]
    public string? Title { get; set; }

    public string? Description { get; set; }

    [MaxLength(100)]
    public string? Location { get; set; }

    public decimal? Salary { get; set; }

    public bool? IsActive { get; set; }
}

// ─── Job Response ───
public class JobResponseDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public string? Location { get; set; }
    public decimal? Salary { get; set; }
    public bool? IsActive { get; set; }
    public DateTime? CreatedAt { get; set; }
    public int EmployerId { get; set; }
    public string EmployerName { get; set; } = null!;
    public int ApplicationCount { get; set; }
}
