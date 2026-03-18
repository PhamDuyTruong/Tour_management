using System.Collections.Concurrent;
using TourManagement.Application.Interfaces;
using TourManagement.Domain;

namespace TourManagement.Infrastructure.Repositories;

public class InMemoryTourRepository : ITourRepository
{
    private static readonly ConcurrentBag<Tour> Tours = new();

    static InMemoryTourRepository()
    {
        var baseTime = DateTime.UtcNow;
        var seed = new[]
        {
            new Tour { Id = 1, Name = "Hạ Long Bay Tour", Price = 1500000, City = "Quảng Ninh", CreatedAt = baseTime.AddDays(-2) },
            new Tour { Id = 2, Name = "Phố Cổ Hội An", Price = 800000, City = "Quảng Nam", CreatedAt = baseTime.AddDays(-1) },
            new Tour { Id = 3, Name = "Sapa Trekking", Price = 1200000, City = "Lào Cai", CreatedAt = baseTime },
            new Tour { Id = 4, Name = "Nha Trang Beach", Price = 950000, City = "Khánh Hòa", CreatedAt = baseTime.AddHours(-5) },
            new Tour { Id = 5, Name = "Cần Thơ Mekong", Price = 700000, City = "Cần Thơ", CreatedAt = baseTime.AddHours(-1) }
        };
        foreach (var t in seed)
            Tours.Add(t);
    }

    public IEnumerable<Tour> GetAll()
    {
        return Tours.OrderByDescending(t => t.CreatedAt);
    }
}
