using System.ComponentModel.DataAnnotations;

namespace RotaYol.Api.DTOs;

public class CostCalculationRequestDto
{
    [Range(10, 3000)]
    public int DistanceKm { get; set; }

    [Range(1, 20)]
    public int PassengerCount { get; set; } = 1;

    public string PassengerType { get; set; } = "Tam"; // Tam, Ogrenci, Yasli, Cocuk

    public bool RoundTrip { get; set; }

    public string VehicleType { get; set; } = "Otobüs (2+1)";
}

public class CostCalculationResponseDto
{
    public decimal BaseUnitPrice { get; set; }
    public decimal DiscountRate { get; set; }
    public decimal RoundTripDiscountRate { get; set; }
    public decimal TotalPrice { get; set; }
    public int EstimatedDurationMinutes { get; set; }
    public double EstimatedCo2Kg { get; set; }
}
