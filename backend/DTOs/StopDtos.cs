using System.ComponentModel.DataAnnotations;

namespace RotaYol.Api.DTOs;

public class StopDto
{
    public int Id { get; set; }
    public int TripId { get; set; }
    public string City { get; set; } = string.Empty;
    public string TerminalName { get; set; } = string.Empty;
    public int StopOrder { get; set; }
    public string ArrivalTime { get; set; } = string.Empty;
    public string DepartureTime { get; set; } = string.Empty;
    public int BreakMinutes { get; set; }
}

public class CreateStopDto
{
    [Required]
    public int TripId { get; set; }

    [Required(ErrorMessage = "Şehir adı zorunludur.")]
    [StringLength(60)]
    public string City { get; set; } = string.Empty;

    [Required(ErrorMessage = "Terminal/durak adı zorunludur.")]
    [StringLength(100)]
    public string TerminalName { get; set; } = string.Empty;

    [Range(1, 30)]
    public int StopOrder { get; set; }

    [Required]
    [RegularExpression(@"^\d{2}:\d{2}$", ErrorMessage = "Saat formatı SS:dd olmalıdır.")]
    public string ArrivalTime { get; set; } = "00:00";

    [Required]
    [RegularExpression(@"^\d{2}:\d{2}$", ErrorMessage = "Saat formatı SS:dd olmalıdır.")]
    public string DepartureTime { get; set; } = "00:00";

    [Range(0, 120)]
    public int BreakMinutes { get; set; }
}

public class UpdateStopDto : CreateStopDto { }
