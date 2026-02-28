using System.Security.Claims;
using Backend.DTOs;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JobsController : ControllerBase
{
    private readonly IJobService _jobService;

    public JobsController(IJobService jobService)
    {
        _jobService = jobService;
    }

    // GET api/jobs?search=developer&location=NYC
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search, [FromQuery] string? location)
    {
        var jobs = await _jobService.GetAllJobsAsync(search, location);
        return Ok(jobs);
    }

    // GET api/jobs/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var job = await _jobService.GetJobByIdAsync(id);
        if (job == null) return NotFound(new { message = "Job not found." });
        return Ok(job);
    }

    // GET api/jobs/employer  (Employer's own listings)
    [Authorize(Roles = "Employer")]
    [HttpGet("employer")]
    public async Task<IActionResult> GetMyJobs()
    {
        var employerId = GetUserId();
        var jobs = await _jobService.GetJobsByEmployerAsync(employerId);
        return Ok(jobs);
    }

    // POST api/jobs
    [Authorize(Roles = "Employer")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateJobDto dto)
    {
        try
        {
            var employerId = GetUserId();
            var job = await _jobService.CreateJobAsync(employerId, dto);
            return CreatedAtAction(nameof(GetById), new { id = job.Id }, job);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // PUT api/jobs/5
    [Authorize(Roles = "Employer")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateJobDto dto)
    {
        try
        {
            var employerId = GetUserId();
            var job = await _jobService.UpdateJobAsync(employerId, id, dto);
            return Ok(job);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // DELETE api/jobs/5
    [Authorize(Roles = "Employer")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            var employerId = GetUserId();
            await _jobService.DeleteJobAsync(employerId, id);
            return Ok(new { message = "Job deleted successfully." });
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
