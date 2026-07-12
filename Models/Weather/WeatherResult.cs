namespace SmartWeatherSystem.Models.Weather;

public sealed class WeatherResult
{
    private WeatherResult()
    {
    }

    public WeatherBundle? Data { get; private init; }
    public string? ErrorMessage { get; private init; }

    public bool IsSuccess => Data is not null;

    public static WeatherResult Success(WeatherBundle data) => new() { Data = data };

    public static WeatherResult Failure(string message) => new() { ErrorMessage = message };
}
