using DGII.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DGII.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContribuyentesController : ControllerBase
{
    private readonly IContribuyenteService _service;

    public ContribuyentesController(IContribuyenteService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var datos = await _service.ObtenerTodosAsync();

        return Ok(datos);
    }

    [HttpGet("{rnc}/comprobantes")]
    public async Task<IActionResult> GetComprobantes(string rnc)
    {
        var resultado = await _service.ObtenerComprobantesPorRncAsync(rnc);

        return Ok(resultado);
    }
}