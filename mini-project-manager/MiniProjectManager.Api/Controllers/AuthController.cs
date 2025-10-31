using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniProjectManager.Api.Data;
using MiniProjectManager.Api.DTOs;
using MiniProjectManager.Api.Models;
using MiniProjectManager.Api.Services;

namespace MiniProjectManager.Api.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _cfg;
        public AuthController(AppDbContext db, IConfiguration cfg) { _db = db; _cfg = cfg; }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var exists = await _db.Users.AnyAsync(u => u.Email == dto.Email);
            if (exists) return Conflict("Email already registered");
            var user = new User { Email = dto.Email, FullName = dto.FullName, PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password) };
            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            var token = TokenService.Create(user, _cfg);
            return Ok(new AuthResponse { Token = token, Email = user.Email });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
            if (user is null) return Unauthorized();
            if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash)) return Unauthorized();
            var token = TokenService.Create(user, _cfg);
            return Ok(new AuthResponse { Token = token, Email = user.Email });
        }
    }
}
