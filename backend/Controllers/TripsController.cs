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
public class TripsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly TripService _tripService;

    public TripsController(AppDbContext db, TripService tripService)
    {
        _db = db;
        _tripService = tripService;
    }

    [HttpGet]
    public async Task<ActionResult<List<TripDto>>> GetTrips(
        [FromQuery] string? origin,
        [FromQuery] string? destination,
        [FromQuery] string? vehicleType,
        [FromQuery] decimal? maxPrice,
        [FromQuery] string? sortBy = "departure")
    {
        var trips = await _tripService.GetAllCachedAsync();

        var filtered = trips.AsEnumerable();
        if (!string.IsNullOrWhiteSpace(origin))
            filtered = filtered.Where(t => t.Origin.Contains(origin.Trim(), StringComparison.OrdinalIgnoreCase));

        if (!string.IsNullOrWhiteSpace(destination))
            filtered = filtered.Where(t => t.Destination.Contains(destination.Trim(), StringComparison.OrdinalIgnoreCase));

        if (!string.IsNullOrWhiteSpace(vehicleType))
            filtered = filtered.Where(t => t.VehicleType.Contains(vehicleType.Trim(), StringComparison.OrdinalIgnoreCase));

        if (maxPrice.HasValue)
            filtered = filtered.Where(t => t.Price <= maxPrice.Value);

        filtered = sortBy?.ToLowerInvariant() switch
        {
            "price_asc" => filtered.OrderBy(t => t.Price),
            "price_desc" => filtered.OrderByDescending(t => t.Price),
            "duration" => filtered.OrderBy(t => t.DurationMinutes),
            _ => filtered.OrderBy(t => t.DepartureTime)
        };

        return Ok(filtered.ToList());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<TripDto>> GetById(int id)
    {
        var trip = await _db.Trips
            .Include(t => t.Stops.OrderBy(s => s.StopOrder))
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.Id == id);

        if (trip == null)
            return NotFound(new { message = "Sefer bulunamadı." });

        return Ok(TripService.MapToDto(trip));
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<TripDto>> Create(CreateTripDto dto)
    {
        if (dto.ArrivalTime <= dto.DepartureTime)
            return BadRequest(new { message = "Varış zamanı kalkış zamanından sonra olmalıdır." });

        if (dto.AvailableSeats > dto.TotalSeats)
            return BadRequest(new { message = "Boş koltuk sayısı toplam koltuk sayısını aşamaz." });

        if (await _db.Trips.AnyAsync(t => t.Code == dto.Code.Trim().ToUpperInvariant()))
            return Conflict(new { message = "Bu sefer kodu zaten kullanılıyor." });

        var trip = new Trip
        {
            Code = dto.Code.Trim().ToUpperInvariant(),
            Origin = dto.Origin.Trim(),
            Destination = dto.Destination.Trim(),
            Company = dto.Company.Trim(),
            VehicleType = dto.VehicleType.Trim(),
            DepartureTime = dto.DepartureTime,
            ArrivalTime = dto.ArrivalTime,
            DistanceKm = dto.DistanceKm,
            Price = dto.Price,
            TotalSeats = dto.TotalSeats,
            AvailableSeats = dto.AvailableSeats,
            IsActive = dto.IsActive
        };

        _db.Trips.Add(trip);
        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return CreatedAtAction(nameof(GetById), new { id = trip.Id }, TripService.MapToDto(trip));
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<TripDto>> Update(int id, UpdateTripDto dto)
    {
        var trip = await _db.Trips.Include(t => t.Stops).FirstOrDefaultAsync(t => t.Id == id);
        if (trip == null)
            return NotFound(new { message = "Sefer bulunamadı." });

        if (dto.ArrivalTime <= dto.DepartureTime)
            return BadRequest(new { message = "Varış zamanı kalkış zamanından sonra olmalıdır." });

        if (dto.AvailableSeats > dto.TotalSeats)
            return BadRequest(new { message = "Boş koltuk sayısı toplam koltuk sayısını aşamaz." });

        trip.Code = dto.Code.Trim().ToUpperInvariant();
        trip.Origin = dto.Origin.Trim();
        trip.Destination = dto.Destination.Trim();
        trip.Company = dto.Company.Trim();
        trip.VehicleType = dto.VehicleType.Trim();
        trip.DepartureTime = dto.DepartureTime;
        trip.ArrivalTime = dto.ArrivalTime;
        trip.DistanceKm = dto.DistanceKm;
        trip.Price = dto.Price;
        trip.TotalSeats = dto.TotalSeats;
        trip.AvailableSeats = dto.AvailableSeats;
        trip.IsActive = dto.IsActive;

        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return Ok(TripService.MapToDto(trip));
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var trip = await _db.Trips.FindAsync(id);
        if (trip == null)
            return NotFound(new { message = "Sefer bulunamadı." });

        _db.Trips.Remove(trip);
        await _db.SaveChangesAsync();
        _tripService.InvalidateCache();

        return NoContent();
    }
}
