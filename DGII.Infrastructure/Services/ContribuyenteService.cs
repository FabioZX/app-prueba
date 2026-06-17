using DGII.Application.Interfaces;
using DGII.Domain.Entities;
using DGII.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace DGII.Infrastructure.Services;

public class ContribuyenteService : IContribuyenteService
{
    private readonly AppDbContext _context;

    public ContribuyenteService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Contribuyente>> ObtenerTodosAsync()
    {
        return await _context.Contribuyentes.ToListAsync();
    }

    public async Task<object> ObtenerComprobantesPorRncAsync(string rnc)
    {
        var comprobantes = await _context.Comprobantes
            .Where(c => c.RncCedula == rnc)
            .ToListAsync();

        var totalITBIS = comprobantes.Sum(c => c.ITBIS18);

        return new
        {
            RncCedula = rnc,
            TotalITBIS = totalITBIS,
            Comprobantes = comprobantes
        };
    }
}