using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using RotaYol.Api.Data;
using RotaYol.Api.DTOs;
using RotaYol.Api.Models;

namespace RotaYol.Api.Services;

public class TripService
{
    private readonly AppDbContext _db;
    private readonly IMemoryCache _cache;
    private readonly ILogger<TripService> _logger;

    public TripService(AppDbContext db, IMemoryCache cache, ILogger<TripService> logger)
    {
        _db = db;
        _cache = cache;
        _logger = logger;
    }

    public async Task<List<TripDto>> GetAllCachedAsync()
    {
        if (_cache.TryGetValue(CacheKeys.AllTrips, out List<TripDto>? cached) && cached != null)
        {
            _logger.LogInformation("Sefer listesi önbellekten (cache) döndürüldü.");
            return cached;
        }

        var trips = await _db.Trips
            .Include(t => t.Stops.OrderBy(s => s.StopOrder))
            .OrderBy(t => t.DepartureTime)
            .AsNoTracking()
            .ToListAsync();

        var result = trips.Select(MapToDto).ToList();

        _cache.Set(CacheKeys.AllTrips, result, new MemoryCacheEntryOptions
        {
            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(2),
            SlidingExpiration = TimeSpan.FromSeconds(45)
        });

        _logger.LogInformation("Sefer listesi veritabanından çekildi ve önbelleğe alındı ({Count} kayıt).", result.Count);
        return result;
    }

    public void InvalidateCache()
    {
        _cache.Remove(CacheKeys.AllTrips);
        _logger.LogInformation("Sefer önbelleği temizlendi.");
    }

    public static TripDto MapToDto(Trip t) => new()
    {
        Id = t.Id,
        Code = t.Code,
        Origin = t.Origin,
        Destination = t.Destination,
        Company = t.Company,
        VehicleType = t.VehicleType,
        DepartureTime = t.DepartureTime,
        ArrivalTime = t.ArrivalTime,
        DistanceKm = t.DistanceKm,
        DurationMinutes = (int)Math.Max(0, (t.ArrivalTime - t.DepartureTime).TotalMinutes),
        Price = t.Price,
        TotalSeats = t.TotalSeats,
        AvailableSeats = t.AvailableSeats,
        IsActive = t.IsActive,
        Stops = t.Stops.OrderBy(s => s.StopOrder).Select(s => new StopDto
        {
            Id = s.Id,
            TripId = s.TripId,
            City = s.City,
            TerminalName = s.TerminalName,
            StopOrder = s.StopOrder,
            ArrivalTime = s.ArrivalTime,
            DepartureTime = s.DepartureTime,
            BreakMinutes = s.BreakMinutes
        }).ToList()
    };
}
