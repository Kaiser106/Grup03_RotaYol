using Microsoft.AspNetCore.Mvc;
using RotaYol.Api.DTOs;

namespace RotaYol.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CalculatorController : ControllerBase
{
    [HttpPost("cost")]
    public ActionResult<CostCalculationResponseDto> Calculate(CostCalculationRequestDto dto)
    {
        decimal kmRate = dto.VehicleType switch
        {
            "Yüksek Hızlı Tren" => 1.75m,
            "Bölgesel Tren" => 1.25m,
            "Suit (1+1)" => 1.95m,
            _ => 1.40m
        };

        int avgSpeed = dto.VehicleType switch
        {
            "Yüksek Hızlı Tren" => 125,
            "Bölgesel Tren" => 65,
            _ => 78
        };

        double co2PerKm = dto.VehicleType switch
        {
            "Yüksek Hızlı Tren" => 0.014,
            "Bölgesel Tren" => 0.022,
            _ => 0.029
        };

        decimal discountRate = dto.PassengerType switch
        {
            "Ogrenci" => 0.20m,
            "Yasli" => 0.30m,
            "Cocuk" => 0.50m,
            _ => 0.0m
        };

        decimal baseUnit = Math.Round(dto.DistanceKm * kmRate, 2);
        decimal roundTripDiscount = dto.RoundTrip ? 0.10m : 0.0m;
        decimal legMultiplier = dto.RoundTrip ? 2m : 1m;

        decimal total = baseUnit * dto.PassengerCount * legMultiplier;
        total *= (1m - discountRate);
        total *= (1m - roundTripDiscount);

        int durationMinutes = (int)Math.Round((dto.DistanceKm / (double)avgSpeed) * 60);
        double totalCo2 = Math.Round(dto.DistanceKm * co2PerKm * dto.PassengerCount * (double)legMultiplier, 2);

        return Ok(new CostCalculationResponseDto
        {
            BaseUnitPrice = baseUnit,
            DiscountRate = discountRate,
            RoundTripDiscountRate = roundTripDiscount,
            TotalPrice = Math.Round(total, 2),
            EstimatedDurationMinutes = durationMinutes,
            EstimatedCo2Kg = totalCo2
        });
    }
}
