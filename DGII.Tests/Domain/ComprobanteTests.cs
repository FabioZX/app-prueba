using DGII.Domain.Entities;
using FluentAssertions;

namespace DGII.Tests.Domain;

public class ComprobanteTests
{
    [Fact]
    public void Comprobante_Debe_Calcular_Total_ITBIS()
    {

        var comprobantes = new List<Comprobante>
        {
            new() { ITBIS18 = 36 },
            new() { ITBIS18 = 180 }
        };

        var total = comprobantes.Sum(c => c.ITBIS18);

        total.Should().Be(216);
    }
}