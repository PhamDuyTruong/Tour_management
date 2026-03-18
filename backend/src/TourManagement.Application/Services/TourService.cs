using TourManagement.Application.DTOs;
using TourManagement.Application.Interfaces;
using TourManagement.Domain;

namespace TourManagement.Application.Services;

public class TourService : ITourService
{
    private readonly ITourRepository _tourRepository;

    public TourService(ITourRepository tourRepository)
    {
        _tourRepository = tourRepository;
    }

    public IEnumerable<TourDto> GetAll()
    {
        var tours = _tourRepository.GetAll();
        return tours.Select(MapToDto);
    }

    private static TourDto MapToDto(Tour tour)
    {
        return new TourDto
        {
            Id = tour.Id,
            Name = tour.Name,
            Price = tour.Price,
            City = tour.City
        };
    }
}
