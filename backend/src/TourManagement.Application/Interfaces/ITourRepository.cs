using TourManagement.Domain;

namespace TourManagement.Application.Interfaces;

public interface ITourRepository
{
    IEnumerable<Tour> GetAll();
}
