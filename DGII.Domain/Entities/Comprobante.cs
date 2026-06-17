namespace DGII.Domain.Entities;

public class Comprobante
{
    public int Id { get; set; }
    public string RncCedula { get; set; } = string.Empty;
    public string NCF { get; set; } = string.Empty;
    public decimal Monto { get; set; }
    public decimal ITBIS18 { get; set; }
}