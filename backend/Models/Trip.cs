namespace RotaYol.Api.Models;

public class Trip
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Origin { get; set; } = string.Empty;
    public string Destination { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string VehicleType { get; set; } = "Otobüs (2+1)";
    public DateTime DepartureTime { get; set; }
    public DateTime ArrivalTime { get; set; }
    public int DistanceKm { get; set; }
    public decimal Price { get; set; }
    public int TotalSeats { get; set; } = 36;
    public int AvailableSeats { get; set; } = 36;
    public bool IsActive { get; set; } = true;
    public ICollection<Stop> Stops { get; set; } = new List<Stop>();
}
