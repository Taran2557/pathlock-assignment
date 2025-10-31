using System.ComponentModel.DataAnnotations;

namespace MiniProjectManager.Api.Models
{
    public class Project
    {
        public Guid Id { get; set; }
        public Guid OwnerId { get; set; }
        public User? Owner { get; set; }
        [Required, MaxLength(120)]
        public string Title { get; set; } = string.Empty;
        [MaxLength(500)]
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
    }
}
