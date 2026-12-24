namespace RotaYol.Api.Models;

public class Announcement
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = "Genel"; // "Genel", "Güzergah", "Kampanya", "Uyarı"
    public bool IsPinned { get; set; }
    public string CreatedBy { get; set; } = "Sistem";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
