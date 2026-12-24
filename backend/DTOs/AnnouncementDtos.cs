using System.ComponentModel.DataAnnotations;

namespace RotaYol.Api.DTOs;

public class AnnouncementDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public bool IsPinned { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public class CreateAnnouncementDto
{
    [Required(ErrorMessage = "Başlık zorunludur.")]
    [StringLength(120, MinimumLength = 4)]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "İçerik zorunludur.")]
    [StringLength(1000, MinimumLength = 10)]
    public string Content { get; set; } = string.Empty;

    [Required]
    public string Category { get; set; } = "Genel";

    public bool IsPinned { get; set; }
}

public class UpdateAnnouncementDto : CreateAnnouncementDto { }
