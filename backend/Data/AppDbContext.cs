using Microsoft.EntityFrameworkCore;
using RotaYol.Api.Models;

namespace RotaYol.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Trip> Trips => Set<Trip>();
    public DbSet<Stop> Stops => Set<Stop>();
    public DbSet<Announcement> Announcements => Set<Announcement>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Trip>()
            .HasIndex(t => t.Code)
            .IsUnique();

        modelBuilder.Entity<Trip>()
            .Property(t => t.Price)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Stop>()
            .HasOne(s => s.Trip)
            .WithMany(t => t.Stops)
            .HasForeignKey(s => s.TripId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
