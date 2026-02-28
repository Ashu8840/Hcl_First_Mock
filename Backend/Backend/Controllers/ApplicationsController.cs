using System.Security.Claims;
using Backend.DTOs;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ApplicationsController : ControllerBase
{
    private readonly IApplicationService _applicationService;

    public ApplicationsController(IApplicationService applicationService)
    {
        _applicationService = applicationService;
    }

    // POST api/applications  (Candidate applies)
    [Authorize(Roles = "Candidate")]
    [HttpPost]
    public async Task<IActionResult> Apply([FromBody] CreateApplicationDto dto)
    {
        try
        {
            var candidateId = GetUserId();
            var result = await _applicationService.ApplyAsync(candidateId, dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET api/applications  (Candidate's applications)
    [Authorize(Roles = "Candidate")]
    [HttpGet]
    public async Task<IActionResult> GetMyApplications()
    {
        var candidateId = GetUserId();
        var apps = await _applicationService.GetApplicationsByCandidate(candidateId);
        return Ok(apps);
    }

    // GET api/applications/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var app = await _applicationService.GetByIdAsync(id);
        if (app == null) return NotFound(new { message = "Application not found." });

        // Candidates can only view their own; Employers can view apps for their jobs
        var userId = GetUserId();
        var role = User.FindFirstValue(ClaimTypes.Role);
        if (role == "Candidate" && app.CandidateId != userId)
            return Forbid();

        return Ok(app);
    }

    // GET api/applications/job/5  (Employer views applicants for a job)
    [Authorize(Roles = "Employer")]
    [HttpGet("job/{jobId}")]
    public async Task<IActionResult> GetByJob(int jobId)
    {
        try
        {
            var employerId = GetUserId();
            var apps = await _applicationService.GetApplicationsByJob(jobId, employerId);
            return Ok(apps);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // PUT api/applications/5/status  (Employer updates status)
    [Authorize(Roles = "Employer")]
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateApplicationStatusDto dto)
    {
        try
        {
            var employerId = GetUserId();
            var result = await _applicationService.UpdateStatusAsync(id, employerId, dto);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    private int GetUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }
}
