using Backend.DTOs;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{
    private readonly IAdminService _adminService;

    public AdminController(IAdminService adminService)
    {
        _adminService = adminService;
    }

    // GET api/admin/dashboard
    [HttpGet("dashboard")]
    public async Task<IActionResult> Dashboard()
    {
        var data = await _adminService.GetDashboardAsync();
        return Ok(data);
    }

    // GET api/admin/users
    [HttpGet("users")]
    public async Task<IActionResult> GetAllUsers()
    {
        var users = await _adminService.GetAllUsersAsync();
        return Ok(users);
    }

    // PUT api/admin/users/5/toggle
    [HttpPut("users/{id}/toggle")]
    public async Task<IActionResult> ToggleUserActive(int id)
    {
        try
        {
            var user = await _adminService.ToggleUserActiveAsync(id);
            return Ok(user);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET api/admin/jobs
    [HttpGet("jobs")]
    public async Task<IActionResult> GetAllJobs()
    {
        var jobs = await _adminService.GetAllJobsAdminAsync();
        return Ok(jobs);
    }

    // DELETE api/admin/jobs/5
    [HttpDelete("jobs/{id}")]
    public async Task<IActionResult> DeleteJob(int id)
    {
        try
        {
            await _adminService.DeleteJobAdminAsync(id);
            return Ok(new { message = "Job deleted successfully." });
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET api/admin/applications
    [HttpGet("applications")]
    public async Task<IActionResult> GetAllApplications()
    {
        var apps = await _adminService.GetAllApplicationsAsync();
        return Ok(apps);
    }

    // PUT api/admin/applications/5/status
    [HttpPut("applications/{id}/status")]
    public async Task<IActionResult> UpdateApplicationStatus(int id, [FromBody] UpdateApplicationStatusDto dto)
    {
        try
        {
            var result = await _adminService.UpdateApplicationStatusAdminAsync(id, dto);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
