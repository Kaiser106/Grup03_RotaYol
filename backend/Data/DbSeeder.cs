using Microsoft.AspNetCore.Identity;
using RotaYol.Api.Models;

namespace RotaYol.Api.Data;

public static class DbSeeder
{
    public static void Seed(AppDbContext db)
    {
        var hasher = new PasswordHasher<User>();

        if (!db.Users.Any())
        {
            var admin = new User
            {
                FullName = "Muhammet Öztürk (Yönetici)",
                Email = "admin@rotayol.tr",
                Role = "Admin"
            };
            admin.PasswordHash = hasher.HashPassword(admin, "Admin123!");

            var user = new User
            {
                FullName = "Örnek Yolcu",
                Email = "yolcu@rotayol.tr",
                Role = "User"
            };
            user.PasswordHash = hasher.HashPassword(user, "Yolcu123!");

            db.Users.AddRange(admin, user);
            db.SaveChanges();
        }

        if (!db.Trips.Any())
        {
            var baseDay = DateTime.Today.AddDays(1);
            var trips = new List<Trip>
            {
                new()
                {
                    Code = "RY-0106",
                    Origin = "Adana",
                    Destination = "Ankara",
                    Company = "Akdeniz Ekspres",
                    VehicleType = "Otobüs (2+1)",
                    DepartureTime = baseDay.AddHours(8).AddMinutes(30),
                    ArrivalTime = baseDay.AddHours(15),
                    DistanceKm = 490,
                    Price = 680,
                    TotalSeats = 36,
                    AvailableSeats = 14,
                    Stops = new List<Stop>
                    {
                        new() { City = "Adana", TerminalName = "Adana Şehirlerarası Otogarı", StopOrder = 1, ArrivalTime = "08:15", DepartureTime = "08:30", BreakMinutes = 0 },
                        new() { City = "Niğde", TerminalName = "Niğde Dinlenme Tesisleri", StopOrder = 2, ArrivalTime = "10:45", DepartureTime = "11:15", BreakMinutes = 30 },
                        new() { City = "Aksaray", TerminalName = "Aksaray Otogarı", StopOrder = 3, ArrivalTime = "12:15", DepartureTime = "12:25", BreakMinutes = 10 },
                        new() { City = "Ankara", TerminalName = "AŞTİ", StopOrder = 4, ArrivalTime = "15:00", DepartureTime = "15:00", BreakMinutes = 0 }
                    }
                },
                new()
                {
                    Code = "RY-0134",
                    Origin = "Adana",
                    Destination = "İstanbul",
                    Company = "Toros Turizm",
                    VehicleType = "Suit (1+1)",
                    DepartureTime = baseDay.AddHours(20),
                    ArrivalTime = baseDay.AddDays(1).AddHours(9).AddMinutes(15),
                    DistanceKm = 940,
                    Price = 1250,
                    TotalSeats = 26,
                    AvailableSeats = 7,
                    Stops = new List<Stop>
                    {
                        new() { City = "Adana", TerminalName = "Adana Otogarı", StopOrder = 1, ArrivalTime = "19:45", DepartureTime = "20:00", BreakMinutes = 0 },
                        new() { City = "Aksaray", TerminalName = "Aksaray Park Tesisleri", StopOrder = 2, ArrivalTime = "23:10", DepartureTime = "23:40", BreakMinutes = 30 },
                        new() { City = "Bolu", TerminalName = "Bolu Dağı Tesisleri", StopOrder = 3, ArrivalTime = "05:20", DepartureTime = "05:50", BreakMinutes = 30 },
                        new() { City = "İstanbul", TerminalName = "Esenler Otogarı", StopOrder = 4, ArrivalTime = "09:15", DepartureTime = "09:15", BreakMinutes = 0 }
                    }
                },
                new()
                {
                    Code = "RY-0634",
                    Origin = "Ankara",
                    Destination = "İstanbul",
                    Company = "Anadolu YHT",
                    VehicleType = "Yüksek Hızlı Tren",
                    DepartureTime = baseDay.AddHours(9),
                    ArrivalTime = baseDay.AddHours(13).AddMinutes(25),
                    DistanceKm = 450,
                    Price = 790,
                    TotalSeats = 60,
                    AvailableSeats = 22,
                    Stops = new List<Stop>
                    {
                        new() { City = "Ankara", TerminalName = "Ankara Garı", StopOrder = 1, ArrivalTime = "08:45", DepartureTime = "09:00", BreakMinutes = 0 },
                        new() { City = "Eskişehir", TerminalName = "Eskişehir Garı", StopOrder = 2, ArrivalTime = "10:25", DepartureTime = "10:30", BreakMinutes = 5 },
                        new() { City = "İstanbul", TerminalName = "Söğütlüçeşme Garı", StopOrder = 3, ArrivalTime = "13:25", DepartureTime = "13:25", BreakMinutes = 0 }
                    }
                },
                new()
                {
                    Code = "RY-3435",
                    Origin = "İstanbul",
                    Destination = "İzmir",
                    Company = "Ege Hattı",
                    VehicleType = "Otobüs (2+1)",
                    DepartureTime = baseDay.AddHours(10).AddMinutes(15),
                    ArrivalTime = baseDay.AddHours(17).AddMinutes(30),
                    DistanceKm = 480,
                    Price = 740,
                    TotalSeats = 36,
                    AvailableSeats = 19,
                    Stops = new List<Stop>
                    {
                        new() { City = "İstanbul", TerminalName = "Alibeyköy Cep Otogarı", StopOrder = 1, ArrivalTime = "10:00", DepartureTime = "10:15", BreakMinutes = 0 },
                        new() { City = "Bursa", TerminalName = "Bursa Terminali", StopOrder = 2, ArrivalTime = "12:15", DepartureTime = "12:40", BreakMinutes = 25 },
                        new() { City = "Manisa", TerminalName = "Manisa Otogarı", StopOrder = 3, ArrivalTime = "16:30", DepartureTime = "16:40", BreakMinutes = 10 },
                        new() { City = "İzmir", TerminalName = "İzmir Otogarı", StopOrder = 4, ArrivalTime = "17:30", DepartureTime = "17:30", BreakMinutes = 0 }
                    }
                },
                new()
                {
                    Code = "RY-0133",
                    Origin = "Adana",
                    Destination = "Mersin",
                    Company = "Çukurova Ray",
                    VehicleType = "Bölgesel Tren",
                    DepartureTime = baseDay.AddHours(7).AddMinutes(45),
                    ArrivalTime = baseDay.AddHours(8).AddMinutes(55),
                    DistanceKm = 70,
                    Price = 110,
                    TotalSeats = 72,
                    AvailableSeats = 41,
                    Stops = new List<Stop>
                    {
                        new() { City = "Adana", TerminalName = "Adana Garı", StopOrder = 1, ArrivalTime = "07:40", DepartureTime = "07:45", BreakMinutes = 0 },
                        new() { City = "Tarsus", TerminalName = "Tarsus İstasyonu", StopOrder = 2, ArrivalTime = "08:20", DepartureTime = "08:23", BreakMinutes = 3 },
                        new() { City = "Mersin", TerminalName = "Mersin Garı", StopOrder = 3, ArrivalTime = "08:55", DepartureTime = "08:55", BreakMinutes = 0 }
                    }
                },
                new()
                {
                    Code = "RY-3507",
                    Origin = "İzmir",
                    Destination = "Antalya",
                    Company = "Güney Rota",
                    VehicleType = "Otobüs (2+1)",
                    DepartureTime = baseDay.AddHours(13),
                    ArrivalTime = baseDay.AddHours(19).AddMinutes(45),
                    DistanceKm = 460,
                    Price = 690,
                    TotalSeats = 36,
                    AvailableSeats = 12,
                    Stops = new List<Stop>
                    {
                        new() { City = "İzmir", TerminalName = "İzmir Otogarı", StopOrder = 1, ArrivalTime = "12:45", DepartureTime = "13:00", BreakMinutes = 0 },
                        new() { City = "Denizli", TerminalName = "Denizli Otogarı", StopOrder = 2, ArrivalTime = "16:00", DepartureTime = "16:25", BreakMinutes = 25 },
                        new() { City = "Antalya", TerminalName = "Antalya Otogarı", StopOrder = 3, ArrivalTime = "19:45", DepartureTime = "19:45", BreakMinutes = 0 }
                    }
                }
            };

            db.Trips.AddRange(trips);
            db.SaveChanges();
        }

        if (!db.Announcements.Any())
        {
            db.Announcements.AddRange(
                new Announcement
                {
                    Title = "Kış Seferi Saat Güncellemesi",
                    Content = "Toros geçidi ve İç Anadolu güzergahlarında hava koşulları nedeniyle 20:00 sonrası kalkışlarda 15–30 dakika tedbir amaçlı esneme uygulanabilmektedir.",
                    Category = "Uyarı",
                    IsPinned = true,
                    CreatedBy = "Operasyon Merkezi",
                    CreatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new Announcement
                {
                    Title = "Öğrencilere Özel %20 Gidiş-Dönüş İndirimi",
                    Content = "Geçerli öğrenci kartı ile yapılan şehirlerarası bilet alımlarında %20 indirim ve gidiş-dönüş paketlerinde ek %10 avantaj sunulmaktadır.",
                    Category = "Kampanya",
                    IsPinned = true,
                    CreatedBy = "RotaYol Kampanya",
                    CreatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new Announcement
                {
                    Title = "Adana–Mersin Ek Sabah Seferi Eklendi",
                    Content = "Yoğun talep üzerine hafta içi 07:45 kalkışlı yeni bölgesel tren seferi devreye alınmıştır. Ara durak Tarsus olarak güncellenmiştir.",
                    Category = "Güzergah",
                    IsPinned = false,
                    CreatedBy = "Planlama Ekibi",
                    CreatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new Announcement
                {
                    Title = "Planlı Sistem Bakımı Bilgilendirmesi",
                    Content = "Pazar günü 03:00–04:00 saatleri arasında API altyapısında performans iyileştirme çalışması yapılacaktır.",
                    Category = "Genel",
                    IsPinned = false,
                    CreatedBy = "Teknik Ekip",
                    CreatedAt = DateTime.UtcNow.AddDays(-4)
                }
            );
            db.SaveChanges();
        }
    }
}
