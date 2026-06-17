using DGII.Domain.Entities;
using FluentAssertions;

namespace DGII.Tests.Domain;

public class ContribuyenteTests
{
    [Fact]
    public void Contribuyente_Debe_Crear_Propiedades_Correctamente()
    {
        var contribuyente = new Contribuyente
        {
            RncCedula = "98754321012",
            Nombre = "JUAN PEREZ",
            Tipo = "PERSONA FISICA",
            Estatus = "ACTIVO"
        };

        contribuyente.RncCedula.Should().Be("98754321012");
        contribuyente.Nombre.Should().Be("JUAN PEREZ");
        contribuyente.Tipo.Should().Be("PERSONA FISICA");
        contribuyente.Estatus.Should().Be("ACTIVO");
    }
}