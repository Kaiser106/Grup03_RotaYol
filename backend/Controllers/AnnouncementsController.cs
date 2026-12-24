using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using RotaYol.Api.Data;
using RotaYol.Api.DTOs;
using RotaYol.Api.Models;
using RotaYol.Api.Services;

namespace RotaYol.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnnouncementsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IMemoryCache _cache;

    public AnnouncementsController(AppDbContext db, IMemoryCache cache)
    {
        _db = db;
        _cache = cache;
    }

    [HttpGet]
    public async Task<ActionResult<List<AnnouncementDto>>> GetAll([FromQuery] string? category)
    {
        if (!_cache.TryGetValue(CacheKeys.AllAnnouncements, out List<AnnouncementDto>? list) || list == null)
        {
            list = await _db.Announcements
                .OrderByDescending(a => a.IsPinned)
                .ThenByDescending(a => a.CreatedAt)
                .AsNoTracking()
                .Select(a => new AnnouncementDto
                {
                    Id = a.Id,
                    Title = a.Title,
                    Content = a.Content,
                    Category = a.Category,
                    IsPinned = a.IsPinned,
                    CreatedBy = a.CreatedBy,
                    CreatedAt = a.CreatedAt
                })
                .ToListAsync();

            _cache.Set(CacheKeys.AllAnnouncements, list, TimeSpan.FromMinutes(2));
        }

        if (!string.IsNullOrWhiteSpace(category))
            list = list.Where(a => a.Category.Equals(category.Trim(), StringComparison.OrdinalIgnoreCase)).ToList();

        return Ok(list);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<AnnouncementDto>> Create(CreateAnnouncementDto dto)
    {
        var item = new Announcement
        {
            Title = dto.Title.Trim(),
            Content = dto.Content.Trim(),
            Category = dto.Category.Trim(),
            IsPinned = dto.IsPinned,
            CreatedBy = User.Identity?.Name ?? "Yönetici",
            CreatedAt = DateTime.UtcNow
        };

        _db.Announcements.Add(item);
        await _db.SaveChangesAsync();
        _cache.Remove(CacheKeys.AllAnnouncements);

        return Ok(new AnnouncementDto
        {
            Id = item.Id,
            Title = item.Title,
            Content = item.Content,
            Category = item.Category,
            IsPinned = item.IsPinned,
            CreatedBy = item.CreatedBy,
            CreatedAt = item.CreatedAt
        });
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<AnnouncementDto>> Update(int id, UpdateAnnouncementDto dto)
    {
        var item = await _db.Announcements.FindAsync(id);
        if (item == null)
            return NotFound(new { message = "Duyuru bulunamadı." });

        item.Title = dto.Title.Trim();
        item.Content = dto.Content.Trim();
        item.Category = dto.Category.Trim();
        item.IsPinned = dto.IsPinned;

        await _db.SaveChangesAsync();
        _cache.Remove(CacheKeys.AllAnnouncements);

        return Ok(new AnnouncementDto
        {
            Id = item.Id,
            Title = item.Title,
            Content = item.Content,
            Category = item.Category,
            IsPinned = item.IsPinned,
            CreatedBy = item.CreatedBy,
            CreatedAt = item.CreatedAt
        });
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Announcements.FindAsync(id);
        if (item == null)
            return NotFound(new { message = "Duyuru bulunamadı." });

        _db.Announcements.Remove(item);
        await _db.SaveChangesAsync();
        _cache.Remove(CacheKeys.AllAnnouncements);

        return NoContent();
    }
}
