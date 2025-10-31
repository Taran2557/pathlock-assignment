using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniProjectManager.Api.Data;
using MiniProjectManager.Api.DTOs;

namespace MiniProjectManager.Api.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/projects")]
    public class ProjectsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ProjectsController(AppDbContext db) { _db = db; }
        private Guid UserId => Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirst("sub")!.Value);

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProjectDto>>> GetAll()
        {
            var list = await _db.Projects
                .AsNoTracking()
                .Where(p => p.OwnerId == UserId)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new ProjectDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    CreatedAt = p.CreatedAt,
                    Tasks = p.Tasks.Select(t => new TaskDto{ Id=t.Id, Title=t.Title, DueDate=t.DueDate, IsCompleted=t.IsCompleted}).ToList()
                }).ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProjectCreateDto dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var p = new MiniProjectManager.Api.Models.Project { Title = dto.Title, Description = dto.Description, OwnerId = UserId };
            _db.Projects.Add(p);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = p.Id }, new { p.Id });
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var p = await _db.Projects.Include(x => x.Tasks).FirstOrDefaultAsync(x => x.Id == id && x.OwnerId == UserId);
            if (p is null) return NotFound();
            var dto = new ProjectDto
            {
                Id = p.Id,
                Title = p.Title,
                Description = p.Description,
                CreatedAt = p.CreatedAt,
                Tasks = p.Tasks.Select(t => new TaskDto{ Id=t.Id, Title=t.Title, DueDate=t.DueDate, IsCompleted=t.IsCompleted}).ToList()
            };
            return Ok(dto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var p = await _db.Projects.FirstOrDefaultAsync(x => x.Id == id && x.OwnerId == UserId);
            if (p is null) return NotFound();
            _db.Projects.Remove(p);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
