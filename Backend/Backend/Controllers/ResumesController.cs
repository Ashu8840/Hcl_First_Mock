using System.Security.Claims;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ResumesController : ControllerBase
{
    private readonly IResumeService _resumeService;
    private readonly IWebHostEnvironment _env;

    public ResumesController(IResumeService resumeService, IWebHostEnvironment env)
    {
        _resumeService = resumeService;
        _env = env;
    }

    // POST api/resumes/upload
    [HttpPost("upload")]
    [Authorize(Roles = "Candidate")]
    public async Task<IActionResult> Upload(IFormFile file)
    {
        try
        {
            var candidateId = GetUserId();
            var result = await _resumeService.UploadAsync(candidateId, file);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET api/resumes
    [HttpGet]
    [Authorize(Roles = "Candidate")]
    public async Task<IActionResult> GetMyResumes()
    {
        var candidateId = GetUserId();
        var resumes = await _resumeService.GetByCandidateAsync(candidateId);
        return Ok(resumes);
    }

    // GET api/resumes/download/5
    [HttpGet("download/{id}")]
    public async Task<IActionResult> Download(int id)
    {
        var resume = await _resumeService.GetResumeEntityAsync(id);
        if (resume == null) return NotFound(new { message = "Resume not found." });

        var fullPath = Path.Combine(_env.ContentRootPath, resume.FilePath);
        if (!System.IO.File.Exists(fullPath))
            return NotFound(new { message = "File not found on server." });

        var contentType = "application/octet-stream";
        var fileName = Path.GetFileName(resume.FilePath);
        return PhysicalFile(fullPath, contentType, fileName);
    }

    // DELETE api/resumes/5
    [HttpDelete("{id}")]
    [Authorize(Roles = "Candidate")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            var candidateId = GetUserId();
            await _resumeService.DeleteAsync(candidateId, id);
            return Ok(new { message = "Resume deleted successfully." });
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
