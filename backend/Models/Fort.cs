namespace Forts.Api.Models;

public class Fort
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string District { get; set; } = "";
    public string FortType { get; set; } = "";
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
    public int? ElevationM { get; set; }
    public string? Difficulty { get; set; }
    public string? BuiltBy { get; set; }
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
}