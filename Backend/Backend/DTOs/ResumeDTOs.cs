namespace Backend.DTOs;

public class ResumeResponseDto
{
    public int Id { get; set; }
    public int CandidateId { get; set; }
    public string FilePath { get; set; } = null!;
    public DateTime? UploadedAt { get; set; }
}
