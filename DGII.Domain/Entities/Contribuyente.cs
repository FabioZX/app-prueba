namespace DGII.Domain.Entities;

public class Contribuyente
{
    public int Id { get; set; }
    public string RncCedula { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Estatus { get; set; } = string.Empty;
}