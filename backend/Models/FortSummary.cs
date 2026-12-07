namespace Forts.Api.Models;

public class FortSummary
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string FortType { get; set; } = "";
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
}