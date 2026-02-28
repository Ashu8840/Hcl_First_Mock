using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class Application
{
    public int Id { get; set; }

    public int JobId { get; set; }

    public int CandidateId { get; set; }

    public int ResumeId { get; set; }

    public string? Status { get; set; }

    public DateTime? AppliedAt { get; set; }

    public virtual User Candidate { get; set; } = null!;

    public virtual Job Job { get; set; } = null!;

    public virtual Resume Resume { get; set; } = null!;
}
