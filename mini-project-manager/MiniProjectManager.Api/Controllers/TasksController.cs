using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniProjectManager.Api.Data;
using MiniProjectManager.Api.DTOs;

namespace MiniProjectManager.Api.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api")] 
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _db;
        public TasksController(AppDbContext db) { _db = db; }
        private Guid UserId => Guid.Parse(User.FindFirst("sub")!.Value);

        [HttpPost("projects/{projectId}/tasks")]
        public async Task<IActionResult> Create(Guid projectId, [FromBody] TaskCreateDto dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var project = await _db.Projects.FirstOrDefaultAsync(p => p.Id == projectId && p.OwnerId == UserId);
            if (project is null) return NotFound();
            var t = new MiniProjectManager.Api.Models.TaskItem { ProjectId = projectId, Title = dto.Title, DueDate = dto.DueDate };
            _db.Tasks.Add(t);
            await _db.SaveChangesAsync();
            return Ok(new TaskDto { Id = t.Id, Title = t.Title, DueDate = t.DueDate, IsCompleted = t.IsCompleted });
        }

        [HttpPut("tasks/{taskId}")]
        public async Task<IActionResult> Update(Guid taskId, [FromBody] TaskUpdateDto dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var t = await _db.Tasks.Include(x => x.Project).FirstOrDefaultAsync(x => x.Id == taskId && x.Project!.OwnerId == UserId);
            if (t is null) return NotFound();
            t.Title = dto.Title;
            t.DueDate = dto.DueDate;
            t.IsCompleted = dto.IsCompleted;
            await _db.SaveChangesAsync();
            return Ok(new TaskDto { Id = t.Id, Title = t.Title, DueDate = t.DueDate, IsCompleted = t.IsCompleted });
        }

        [HttpDelete("tasks/{taskId}")]
        public async Task<IActionResult> Delete(Guid taskId)
        {
            var t = await _db.Tasks.Include(x => x.Project).FirstOrDefaultAsync(x => x.Id == taskId && x.Project!.OwnerId == UserId);
            if (t is null) return NotFound();
            _db.Tasks.Remove(t);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
