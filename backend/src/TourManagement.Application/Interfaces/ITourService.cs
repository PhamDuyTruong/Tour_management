using TourManagement.Application.DTOs;

namespace TourManagement.Application.Interfaces;

public interface ITourService
{
    IEnumerable<TourDto> GetAll();
}
