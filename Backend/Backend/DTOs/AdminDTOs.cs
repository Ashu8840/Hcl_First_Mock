namespace Backend.DTOs;

public class UserResponseDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = null!;
    public string Email { get; set; } = null!;
    public string Role { get; set; } = null!;
    public bool? IsActive { get; set; }
    public DateTime? CreatedAt { get; set; }
}

public class DashboardDto
{
    public int TotalUsers { get; set; }
    public int TotalJobs { get; set; }
    public int TotalApplications { get; set; }
    public int ActiveJobs { get; set; }
    public int TotalEmployers { get; set; }
    public int TotalCandidates { get; set; }
}
