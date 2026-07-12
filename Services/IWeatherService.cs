using SmartWeatherSystem.Models.Weather;

namespace SmartWeatherSystem.Services;

public interface IWeatherService
{
    Task<WeatherResult> GetWeatherAsync(string city, CancellationToken cancellationToken);
    Task<WeatherResult> GetWeatherByCoordinatesAsync(double latitude, double longitude, double? accuracyMeters, CancellationToken cancellationToken);
}
