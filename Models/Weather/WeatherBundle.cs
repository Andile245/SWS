namespace SmartWeatherSystem.Models.Weather;

public sealed class WeatherBundle
{
    public CurrentWeatherApiResponse Current { get; set; } = new();
    public ForecastApiResponse Forecast { get; set; } = new();
    public AirQualityApiResponse? AirQuality { get; set; }
    public GeoLocationInfo? Location { get; set; }
    public DateTimeOffset RetrievedAt { get; set; } = DateTimeOffset.UtcNow;
    public bool FromCache { get; set; }
    public bool IsDemoData { get; set; }
}
