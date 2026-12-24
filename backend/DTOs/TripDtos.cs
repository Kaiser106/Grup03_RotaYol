using System.ComponentModel.DataAnnotations;

namespace RotaYol.Api.DTOs;

public class TripDto
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Origin { get; set; } = string.Empty;
    public string Destination { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string VehicleType { get; set; } = string.Empty;
    public DateTime DepartureTime { get; set; }
    public DateTime ArrivalTime { get; set; }
    public int DistanceKm { get; set; }
    public int DurationMinutes { get; set; }
    public decimal Price { get; set; }
    public int TotalSeats { get; set; }
    public int AvailableSeats { get; set; }
    public bool IsActive { get; set; }
    public List<StopDto> Stops { get; set; } = new();
}

public class CreateTripDto
{
    [Required(ErrorMessage = "Sefer kodu zorunludur.")]
    [StringLength(20)]
    public string Code { get; set; } = string.Empty;

    [Required(ErrorMessage = "Kalkış şehri zorunludur.")]
    [StringLength(60)]
    public string Origin { get; set; } = string.Empty;

    [Required(ErrorMessage = "Varış şehri zorunludur.")]
    [StringLength(60)]
    public string Destination { get; set; } = string.Empty;

    [Required(ErrorMessage = "Firma adı zorunludur.")]
    [StringLength(80)]
    public string Company { get; set; } = string.Empty;

    [StringLength(50)]
    public string VehicleType { get; set; } = "Otobüs (2+1)";

    [Required]
    public DateTime DepartureTime { get; set; }

    [Required]
    public DateTime ArrivalTime { get; set; }

    [Range(10, 3000, ErrorMessage = "Mesafe 10-3000 km arasında olmalıdır.")]
    public int DistanceKm { get; set; }

    [Range(1, 20000, ErrorMessage = "Fiyat 1-20.000 TL arasında olmalıdır.")]
    public decimal Price { get; set; }

    [Range(10, 80, ErrorMessage = "Toplam koltuk 10-80 arasında olmalıdır.")]
    public int TotalSeats { get; set; } = 36;

    [Range(0, 80, ErrorMessage = "Boş koltuk 0-80 arasında olmalıdır.")]
    public int AvailableSeats { get; set; } = 36;

    public bool IsActive { get; set; } = true;
}

public class UpdateTripDto : CreateTripDto { }
