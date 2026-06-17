using DGII.Domain.Entities;

namespace DGII.Application.Interfaces;

public interface IContribuyenteService
{
    Task<List<Contribuyente>> ObtenerTodosAsync();

    Task<object> ObtenerComprobantesPorRncAsync(string rnc);
}