namespace RotaYol.Api.Models;

public class Stop
{
    public int Id { get; set; }
    public int TripId { get; set; }
    public Trip? Trip { get; set; }
    public string City { get; set; } = string.Empty;
    public string TerminalName { get; set; } = string.Empty;
    public int StopOrder { get; set; }
    public string ArrivalTime { get; set; } = string.Empty; // HH:mm
    public string DepartureTime { get; set; } = string.Empty; // HH:mm
    public int BreakMinutes { get; set; }
}
