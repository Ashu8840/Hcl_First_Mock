using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class Resume
{
    public int Id { get; set; }

    public int CandidateId { get; set; }

    public string FilePath { get; set; } = null!;

    public DateTime? UploadedAt { get; set; }

    public virtual ICollection<Application> Applications { get; set; } = new List<Application>();

    public virtual User Candidate { get; set; } = null!;
}
