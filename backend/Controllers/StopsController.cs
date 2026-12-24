using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RotaYol.Api.Data;
using RotaYol.Api.DTOs;
using RotaYol.Api.Models;
using RotaYol.Api.Services;

namespace RotaYol.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StopsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly TripService _tripService;

    public StopsController(AppDbContext db, TripService tripService)
    {
        _db = db;
        _tripService = tripService;
    }

    [HttpGet]
    public async Task<ActionResult<List<StopDto>>> GetAll([FromQuery] int? tripId)
    {
        var query = _db.Stops.AsNoTracking().AsQueryable();
        if (tripId.HasValue)
            query = query.Where(s => s.TripId == tripId.Value);

        var stops = await query
            .OrderBy(s => s.TripId)
            .ThenBy(s => s.StopOrder)
            .Select(s => new StopDto
            {
                Id = s.Id,
                TripId = s.TripId,
                City = s.City,
                TerminalName = s.TerminalName,
                StopOrder = s.StopOrder,
                ArrivalTime = s.ArrivalTime,
                DepartureTime = s.DepartureTime,
                BreakMinutes = s.BreakMinutes
            })
            .ToListAsync();

        return Ok(stops);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<StopDto>> Create(CreateStopDto dto)
    {
        if (!await _db.Trips.AnyAsync(t => t.Id == dto.TripId))
            return BadRequest(new { message = "Belirtilen sefer bulunamadı." });

        var stop = new Stop
        {
            TripId = dto.TripId,
            City = dto.City.Trim(),
            TerminalName = dto.TerminalName.Trim(),
            StopOrder = dto.StopOrder,
            ArrivalTime = dto.ArrivalTime,
            DepartureTime = dto.DepartureTime,
            BreakMinutes = dto.BreakMinutes
        };

        _db.Stops.Add(stop);
        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return Ok(new StopDto
        {
            Id = stop.Id,
            TripId = stop.TripId,
            City = stop.City,
            TerminalName = stop.TerminalName,
            StopOrder = stop.StopOrder,
            ArrivalTime = stop.ArrivalTime,
            DepartureTime = stop.DepartureTime,
            BreakMinutes = stop.BreakMinutes
        });
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<StopDto>> Update(int id, UpdateStopDto dto)
    {
        var stop = await _db.Stops.FindAsync(id);
        if (stop == null)
            return NotFound(new { message = "Durak bulunamadı." });

        stop.TripId = dto.TripId;
        stop.City = dto.City.Trim();
        stop.TerminalName = dto.TerminalName.Trim();
        stop.StopOrder = dto.StopOrder;
        stop.ArrivalTime = dto.ArrivalTime;
        stop.DepartureTime = dto.DepartureTime;
        stop.BreakMinutes = dto.BreakMinutes;

        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return Ok(new StopDto
        {
            Id = stop.Id,
            TripId = stop.TripId,
            City = stop.City,
            TerminalName = stop.TerminalName,
            StopOrder = stop.StopOrder,
            ArrivalTime = stop.ArrivalTime,
            DepartureTime = stop.DepartureTime,
            BreakMinutes = stop.BreakMinutes
        });
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var stop = await _db.Stops.FindAsync(id);
        if (stop == null)
            return NotFound(new { message = "Durak bulunamadı." });

        _db.Stops.Remove(stop);
        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return NoContent();
    }
}
