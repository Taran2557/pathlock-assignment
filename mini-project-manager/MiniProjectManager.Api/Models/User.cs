using System.ComponentModel.DataAnnotations;

namespace MiniProjectManager.Api.Models
{
    public class User
    {
        public Guid Id { get; set; }
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string PasswordHash { get; set; } = string.Empty;
        [MaxLength(100)]
        public string? FullName { get; set; }
        public ICollection<Project> Projects { get; set; } = new List<Project>();
    }
}
