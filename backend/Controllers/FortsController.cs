using System.Data;
using Dapper;
using Forts.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace Forts.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FortsController(IDbConnection db) : ControllerBase
{
    // GET /api/forts?minLat=18&minLng=73.3&maxLat=19&maxLng=74
    [HttpGet]
    public async Task<ActionResult<IEnumerable<FortSummary>>> GetInBounds(
        [FromQuery] decimal minLat,
        [FromQuery] decimal minLng,
        [FromQuery] decimal maxLat,
        [FromQuery] decimal maxLng)
    {
        if (minLat >= maxLat || minLng >= maxLng)
            return BadRequest("Invalid bounds: min values must be less than max values.");

        const string sql = """
            SELECT Id, Name, FortType, Latitude, Longitude
            FROM Forts
            WHERE Latitude  BETWEEN @MinLat AND @MaxLat
              AND Longitude BETWEEN @MinLng AND @MaxLng
            """;

        var forts = await db.QueryAsync<FortSummary>(
            sql, new { minLat, minLng, maxLat, maxLng });

        return Ok(forts);
    }

    // GET /api/forts/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<Fort>> GetById(int id)
    {
        const string sql = "SELECT * FROM Forts WHERE Id = @Id";

        var fort = await db.QuerySingleOrDefaultAsync<Fort>(sql, new { Id = id });

        return fort is null ? NotFound() : Ok(fort);
    }
}